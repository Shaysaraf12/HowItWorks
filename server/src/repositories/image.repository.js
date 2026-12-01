import { Image } from '../models/image.model.js';

export async function create(image) {
  const { _id } = await Image.create(image);
  return String(_id);
}

// Not lean: Mongoose converts the stored binary back to a Buffer.
export function findById(id) {
  return Image.findById(id);
}

export function countByIds(ids) {
  return Image.countDocuments({ _id: { $in: ids } });
}

export function removeUnused(usedIds, createdBefore) {
  return Image.deleteMany({ _id: { $nin: usedIds }, createdAt: { $lt: createdBefore } });
}
