import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import * as userRepository from '../repositories/user.repository.js';
import { AppError } from '../utils/AppError.js';
import { isDuplicateKeyError } from '../utils/isDuplicateKeyError.js';
import { SESSION_DAYS } from '../utils/sessionCookie.js';
import { toPublicUser } from './user.service.js';

const HASH_ROUNDS = 12;
// Compared against when the email is unknown, so both failures take equally long.
const DUMMY_HASH = bcrypt.hashSync('no such user', HASH_ROUNDS);

function createSession(user) {
  const token = jwt.sign({}, env.jwtSecret, {
    subject: String(user._id),
    expiresIn: `${SESSION_DAYS}d`,
  });
  return { user: toPublicUser(user), token };
}

export async function register({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, HASH_ROUNDS);
  try {
    return createSession(await userRepository.create({ name, email, passwordHash }));
  } catch (error) {
    if (isDuplicateKeyError(error)) throw new AppError(409, 'כתובת המייל כבר רשומה באתר. נסו להתחבר.');
    throw error;
  }
}

export async function login({ email, password }) {
  const user = await userRepository.findByEmail(email);
  const matches = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !matches) throw new AppError(401, 'המייל או הסיסמה אינם נכונים');
  return createSession(user);
}

export async function getUserByToken(token) {
  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    return null; // Expired or forged.
  }
  return userRepository.findById(payload.sub);
}
