import * as guideRepository from '../repositories/guide.repository.js';
import * as userRepository from '../repositories/user.repository.js';
import { AppError } from '../utils/AppError.js';

// Never expose the password hash.
export function toPublicUser({ name, email, role, completedGuides }) {
  return { name, email, role, completedGuides };
}

export async function listUsers() {
  const users = await userRepository.findAll();
  return users.map(({ name, email, role, completedGuides, createdAt }) => ({
    name,
    email,
    role,
    createdAt,
    completedCount: completedGuides.length,
  }));
}

export async function completeGuide(userId, slug) {
  if (!(await guideRepository.findBySlug(slug))) throw new AppError(404, 'המדריך לא נמצא');
  return toPublicUser(await userRepository.addCompletedGuide(userId, slug));
}
