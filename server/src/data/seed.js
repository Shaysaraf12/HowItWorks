import { readFile } from 'node:fs/promises';
import { Category } from '../models/category.model.js';
import { Guide } from '../models/guide.model.js';
import * as imageRepository from '../repositories/image.repository.js';
import { readJson } from '../utils/readJson.js';

const IMAGES_DIR = new URL('./images/', import.meta.url);

// In guides.json a step's image is { file, alt }. Stores each file once and
// returns a function that turns it into the { id, alt } kept in the database.
function createImageStore() {
  const ids = new Map();

  return async function store({ file, alt }) {
    if (!ids.has(file)) {
      const data = await readFile(new URL(file, IMAGES_DIR));
      ids.set(file, await imageRepository.create({ data, contentType: 'image/webp' }));
    }
    return { id: ids.get(file), alt };
  };
}

async function seedCategories() {
  let added = 0;
  for (const category of await readJson('categories.json')) {
    if (await Category.exists({ id: category.id })) continue;
    await Category.create(category);
    added += 1;
  }
  return added;
}

async function seedGuides() {
  const storeImage = createImageStore();
  let added = 0;
  for (const guide of await readJson('guides.json')) {
    if (await Guide.exists({ slug: guide.slug })) continue;
    const steps = [];
    for (const step of guide.steps) {
      steps.push(step.image ? { ...step, image: await storeImage(step.image) } : step);
    }
    await Guide.create({ ...guide, steps });
    added += 1;
  }
  return added;
}

// Adds missing items only, so it never overwrites edits made in the admin area.
export async function seedDatabase() {
  return { categories: await seedCategories(), guides: await seedGuides() };
}

// Gives existing guides the starter images: only for steps that have no image
// and whose title is unchanged. Nothing else in the guide is touched.
export async function addStarterImages() {
  const storeImage = createImageStore();
  let added = 0;
  for (const starter of await readJson('guides.json')) {
    const guide = await Guide.findOne({ slug: starter.slug });
    if (!guide) continue;
    for (const step of guide.steps) {
      const match = starter.steps.find(({ title }) => title === step.title);
      if (step.image || !match?.image) continue;
      step.image = await storeImage(match.image);
      added += 1;
    }
    await guide.save();
  }
  return added;
}
