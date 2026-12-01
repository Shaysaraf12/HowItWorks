import './setup.js';
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import sharp from 'sharp';
import { createApp } from '../src/app.js';
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { addStarterImages, seedDatabase } from '../src/data/seed.js';
import { Guide } from '../src/models/guide.model.js';
import { Image } from '../src/models/image.model.js';
import * as userRepository from '../src/repositories/user.repository.js';

let mongo;
let server;
let baseUrl;
let userCookie;
let adminCookie;

const NEW_GUIDE = {
  slug: 'test-guide',
  category: 'email',
  icon: 'mail',
  title: 'מדריך בדיקה',
  summary: 'תיאור',
  minutes: 5,
  keywords: [],
  needs: [],
  steps: [{ title: 'שלב', text: 'הסבר' }],
};

async function call(method, path, { body, cookie } = {}) {
  const response = await fetch(baseUrl + path, {
    method,
    headers: {
      ...(body !== undefined && { 'Content-Type': 'application/json' }),
      ...(cookie && { Cookie: cookie }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return {
    status: response.status,
    body: await response.json(),
    setCookie: response.headers.get('set-cookie'),
  };
}

const get = (path, options) => call('GET', path, options);

async function registerUser(email) {
  const { setCookie } = await call('POST', '/auth/register', {
    body: { name: 'בודק', email, password: 'password123' },
  });
  return setCookie.split(';')[0];
}

before(async () => {
  mongo = await MongoMemoryServer.create();
  await connectDatabase(mongo.getUri());
  await seedDatabase();
  await new Promise((resolve) => {
    server = createApp().listen(0, resolve);
  });
  baseUrl = `http://localhost:${server.address().port}/api`;

  userCookie = await registerUser('user@example.com');
  adminCookie = await registerUser('admin@example.com');
  await userRepository.setRole('admin@example.com', 'admin');
});

after(async () => {
  server?.close();
  await disconnectDatabase();
  await mongo?.stop();
});

test('seeding twice adds nothing', async () => {
  assert.deepEqual(await seedDatabase(), { categories: 0, guides: 0 });
});

test('every starter image is stored', async () => {
  const ids = await Guide.distinct('steps.image.id');
  assert.ok(ids.length > 20);
  assert.equal(await Image.countDocuments({ _id: { $in: ids } }), ids.length);
});

test('starter images fill only empty, unrenamed steps', async () => {
  const guide = await Guide.findOne({ slug: 'send-email' });
  guide.steps[0].image = undefined;
  guide.steps[0].text = 'טקסט שנערך';
  guide.steps[1].image = undefined;
  guide.steps[1].title = 'כותרת שנערכה';
  guide.steps[2].image.alt = 'תמונה שהוחלפה';
  await guide.save();

  assert.equal(await addStarterImages(), 1);
  const { steps } = (await get('/guides/send-email')).body.data;
  assert.ok(steps[0].image.id);
  assert.equal(steps[0].text, 'טקסט שנערך');
  assert.equal(steps[1].image, undefined);
  assert.equal(steps[2].image.alt, 'תמונה שהוחלפה');
});

test('lists guides as summaries without steps or database fields', async () => {
  const { status, body } = await get('/guides');
  assert.equal(status, 200);
  assert.equal(body.data.length, 6);
  assert.ok(body.data.every((g) => g.stepCount > 0 && !('steps' in g) && !('_id' in g)));
});

test('filters guides by category', async () => {
  const { body } = await get('/guides?category=printing');
  assert.deepEqual(body.data.map((g) => g.slug), ['print-document']);
});

test('finds guides by alternative spelling', async () => {
  const { body } = await get(`/guides?search=${encodeURIComponent('ווצאפ')}`);
  assert.deepEqual(body.data.map((g) => g.slug), ['whatsapp-on-computer']);
});

test('rejects repeated search parameters', async () => {
  assert.equal((await get('/guides?search=a&search=b')).status, 400);
});

test('returns a full guide', async () => {
  const { status, body } = await get('/guides/send-email');
  assert.equal(status, 200);
  assert.equal(body.data.steps.length, 5);
});

test('returns 404 for unknown guides and routes, 400 for a malformed URL', async () => {
  assert.equal((await get('/guides/nope')).status, 404);
  assert.equal((await get('/nope')).status, 404);
  assert.equal((await get('/guides/%E0%A4%A')).status, 400);
});

test('category counts cover every guide', async () => {
  const categories = (await get('/categories')).body.data;
  const guides = (await get('/guides')).body.data;
  assert.equal(categories.reduce((sum, c) => sum + c.guideCount, 0), guides.length);
});

test('registration sets a protected cookie and hides the password', async () => {
  const { status, body, setCookie } = await call('POST', '/auth/register', {
    body: { name: 'דנה', email: ' Dana@Example.com ', password: 'password123', role: 'admin' },
  });
  assert.equal(status, 201);
  assert.deepEqual(body.data, {
    name: 'דנה',
    email: 'dana@example.com',
    role: 'user',
    completedGuides: [],
  });
  assert.match(setCookie, /HttpOnly/);
  assert.match(setCookie, /SameSite=Strict/);
});

test('registration rejects duplicates and weak passwords', async () => {
  const user = { name: 'x', email: 'user@example.com', password: 'password123' };
  assert.equal((await call('POST', '/auth/register', { body: user })).status, 409);
  const weak = { name: 'x', email: 'weak@example.com', password: 'short' };
  assert.equal((await call('POST', '/auth/register', { body: weak })).status, 400);
});

test('login accepts the right password only', async () => {
  const login = (body) => call('POST', '/auth/login', { body });
  assert.equal((await login({ email: 'user@example.com', password: 'password123' })).status, 200);

  const wrong = await login({ email: 'user@example.com', password: 'wrong-password' });
  const unknown = await login({ email: 'nobody@example.com', password: 'password123' });
  assert.equal(wrong.status, 401);
  assert.deepEqual(wrong.body, unknown.body);

  assert.equal((await login({ email: { $gt: '' }, password: { $gt: '' } })).status, 400);
  assert.equal((await login(undefined)).status, 400);
});

test('identifies the current user and ignores forged sessions', async () => {
  assert.equal((await get('/auth/me', { cookie: userCookie })).body.data.email, 'user@example.com');
  assert.equal((await get('/auth/me')).body.data, null);
  assert.equal((await get('/auth/me', { cookie: 'session=forged' })).body.data, null);
});

test('only admins can change guides', async () => {
  for (const [method, path] of [
    ['POST', '/guides'],
    ['PUT', '/guides/send-email'],
    ['DELETE', '/guides/send-email'],
  ]) {
    const body = method === 'DELETE' ? undefined : NEW_GUIDE;
    assert.equal((await call(method, path, { body })).status, 401);
    assert.equal((await call(method, path, { body, cookie: userCookie })).status, 403);
  }
  assert.equal((await get('/guides/send-email')).status, 200);
});

test('only admins can list users, without passwords', async () => {
  assert.equal((await get('/users')).status, 401);
  assert.equal((await get('/users', { cookie: userCookie })).status, 403);

  const { status, body } = await get('/users', { cookie: adminCookie });
  assert.equal(status, 200);
  const admin = body.data.find(({ email }) => email === 'admin@example.com');
  assert.deepEqual(Object.keys(admin).sort(), ['completedCount', 'createdAt', 'email', 'name', 'role']);
  assert.equal(admin.role, 'admin');
});

test('rejects invalid guides', async () => {
  const create = (changes) =>
    call('POST', '/guides', { body: { ...NEW_GUIDE, ...changes }, cookie: adminCookie });
  assert.equal((await create({ slug: 'עברית' })).status, 400);
  assert.equal((await create({ category: 'nope' })).status, 400);
  assert.equal((await create({ steps: [] })).status, 400);
  assert.equal((await create({ slug: 'send-email' })).status, 409);
});

test('admin creates, edits and deletes a guide, and progress follows', async () => {
  const created = await call('POST', '/guides', { body: NEW_GUIDE, cookie: adminCookie });
  assert.equal(created.status, 201);

  const edited = await call('PUT', '/guides/test-guide', {
    body: { ...NEW_GUIDE, slug: 'other-slug', title: 'כותרת חדשה' },
    cookie: adminCookie,
  });
  assert.equal(edited.body.data.title, 'כותרת חדשה');
  assert.equal(edited.body.data.slug, 'test-guide');

  const path = '/users/me/completed/test-guide';
  assert.equal((await call('PUT', path)).status, 401);
  await call('PUT', path, { cookie: userCookie });
  const progress = await call('PUT', path, { cookie: userCookie });
  assert.deepEqual(progress.body.data.completedGuides, ['test-guide']);

  assert.equal((await call('DELETE', '/guides/test-guide', { cookie: adminCookie })).status, 200);
  assert.equal((await call('DELETE', '/guides/test-guide', { cookie: adminCookie })).status, 404);
  assert.deepEqual((await get('/auth/me', { cookie: userCookie })).body.data.completedGuides, []);
});

async function upload(content, cookie) {
  const form = new FormData();
  form.append('image', new Blob([content]), 'image.png');
  const response = await fetch(`${baseUrl}/images`, {
    method: 'POST',
    body: form,
    headers: cookie ? { Cookie: cookie } : {},
  });
  return { status: response.status, body: await response.json() };
}

const createPng = (width = 20, height = 10) =>
  sharp({ create: { width, height, channels: 3, background: 'teal' } }).png().toBuffer();

test('only admins can upload images', async () => {
  const png = await createPng();
  assert.equal((await upload(png)).status, 401);
  assert.equal((await upload(png, userCookie)).status, 403);
});

test('uploaded images are resized and served as webp', async () => {
  const { status, body } = await upload(await createPng(3000, 1500), adminCookie);
  assert.equal(status, 201);

  const response = await fetch(`${baseUrl}/images/${body.data.id}`);
  assert.equal(response.headers.get('content-type'), 'image/webp');
  const { width, height } = await sharp(Buffer.from(await response.arrayBuffer())).metadata();
  assert.deepEqual([width, height], [1400, 700]);
});

test('rejects files that are not photos, are too large or are missing', async () => {
  assert.equal((await upload('<script>alert(1)</script>', adminCookie)).status, 400);
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>';
  assert.equal((await upload(svg, adminCookie)).status, 400);
  assert.equal((await upload(Buffer.alloc(9 * 1024 * 1024), adminCookie)).status, 400);
  assert.equal((await call('POST', '/images', { body: {}, cookie: adminCookie })).status, 400);
  assert.equal((await get('/images/nope')).status, 404);
  assert.equal((await get(`/images/${'a'.repeat(24)}`)).status, 404);
});

test('guides keep their images, and old unused images are removed', async () => {
  const [used, unused, fresh] = await Promise.all(
    [1, 2, 3].map(async () => (await upload(await createPng(), adminCookie)).body.data.id),
  );
  const withImage = (image) => ({ ...NEW_GUIDE, steps: [{ ...NEW_GUIDE.steps[0], image }] });
  const create = (image) =>
    call('POST', '/guides', { body: withImage(image), cookie: adminCookie });

  assert.equal((await create({ id: used, alt: '' })).status, 400);
  assert.equal((await create({ id: 'a'.repeat(24), alt: 'x' })).status, 400);
  const created = await create({ id: used, alt: 'מסך הבית' });
  assert.deepEqual(created.body.data.steps[0].image, { id: used, alt: 'מסך הבית' });

  const longAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);
  await Image.collection.updateMany(
    { _id: { $in: [used, unused].map((id) => new mongoose.Types.ObjectId(id)) } },
    { $set: { createdAt: longAgo } },
  );
  const status = async (id) => (await fetch(`${baseUrl}/images/${id}`)).status;

  await call('PUT', '/guides/test-guide', {
    body: withImage({ id: used, alt: 'מסך' }),
    cookie: adminCookie,
  });
  assert.deepEqual([await status(used), await status(unused), await status(fresh)], [200, 404, 200]);

  await call('DELETE', '/guides/test-guide', { cookie: adminCookie });
  assert.equal(await status(used), 404);
});

test('limits repeated failed logins', async () => {
  let status;
  for (let i = 0; i < 25 && status !== 429; i += 1) {
    const body = { email: 'not-an-email', password: 'x' };
    ({ status } = await call('POST', '/auth/login', { body }));
  }
  assert.equal(status, 429);
});
