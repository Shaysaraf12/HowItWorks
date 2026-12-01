// Data access only: services never touch the database models directly.
import { Guide } from '../models/guide.model.js';

const PUBLIC_FIELDS = '-_id -__v -createdAt -updatedAt';

export function findAll() {
  return Guide.find().select(PUBLIC_FIELDS).sort('_id').lean();
}

export function findBySlug(slug) {
  return Guide.findOne({ slug }).select(PUBLIC_FIELDS).lean();
}

export async function create(guide) {
  await Guide.create(guide);
  return findBySlug(guide.slug);
}

export function update(slug, changes) {
  return Guide.findOneAndUpdate({ slug }, changes, { returnDocument: 'after', runValidators: true })
    .select(PUBLIC_FIELDS)
    .lean();
}

export function findUsedImageIds() {
  return Guide.distinct('steps.image.id');
}

export async function remove(slug) {
  const { deletedCount } = await Guide.deleteOne({ slug });
  return deletedCount > 0;
}
