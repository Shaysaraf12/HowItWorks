import * as categoryRepository from '../repositories/category.repository.js';
import * as guideRepository from '../repositories/guide.repository.js';
import * as userRepository from '../repositories/user.repository.js';
import { AppError } from '../utils/AppError.js';
import { isDuplicateKeyError } from '../utils/isDuplicateKeyError.js';
import { assertImagesExist, removeUnusedImages } from './image.service.js';

// List views don't need the full step content.
function toSummary({ steps, ...guide }) {
  return { ...guide, stepCount: steps.length };
}

function matchesSearch(guide, search) {
  const text = [guide.title, guide.summary, ...guide.keywords].join(' ').toLowerCase();
  return search
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

async function assertCategoryExists(id) {
  if (!(await categoryRepository.exists(id))) throw new AppError(400, 'הנושא שנבחר אינו קיים');
}

async function assertReferencesExist({ category, steps }) {
  await assertCategoryExists(category);
  await assertImagesExist(steps.filter((step) => step.image).map((step) => step.image.id));
}

function assertFound(value) {
  if (!value) throw new AppError(404, 'המדריך לא נמצא');
  return value;
}

export async function listGuides({ category, search } = {}) {
  const guides = await guideRepository.findAll();
  return guides
    .filter((guide) => !category || guide.category === category)
    .filter((guide) => !search || matchesSearch(guide, search))
    .map(toSummary);
}

export async function getGuideBySlug(slug) {
  return assertFound(await guideRepository.findBySlug(slug));
}

export async function createGuide(guide) {
  await assertReferencesExist(guide);
  try {
    return await guideRepository.create(guide);
  } catch (error) {
    if (isDuplicateKeyError(error)) throw new AppError(409, 'כבר קיים מדריך עם הכתובת הזו');
    throw error;
  }
}

export async function updateGuide(slug, changes) {
  await assertReferencesExist(changes);
  const guide = assertFound(await guideRepository.update(slug, changes));
  await removeUnusedImages();
  return guide;
}

export async function deleteGuide(slug) {
  assertFound(await guideRepository.remove(slug));
  // A future guide that reuses the slug must not look already completed.
  await userRepository.removeCompletedGuideFromAll(slug);
  await removeUnusedImages();
}
