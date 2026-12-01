import sharp from 'sharp';
import * as guideRepository from '../repositories/guide.repository.js';
import * as imageRepository from '../repositories/image.repository.js';
import { AppError } from '../utils/AppError.js';
import { isObjectId } from '../utils/isObjectId.js';

const MAX_SIZE = 1400;
const UNUSED_AFTER_MS = 24 * 60 * 60 * 1000;
const FORMATS = ['jpeg', 'png', 'webp'];

// Re-encoding proves the file is an image and drops metadata such as location.
async function toWebp(file) {
  try {
    const image = sharp(file);
    const { format } = await image.metadata();
    if (!FORMATS.includes(format)) throw new Error(`Unsupported format: ${format}`);
    return await image
      .rotate() // Apply the camera's orientation before it is dropped.
      .resize(MAX_SIZE, MAX_SIZE, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();
  } catch {
    throw new AppError(400, 'הקובץ אינו תמונה תקינה. אפשר להעלות JPG, PNG או WebP.');
  }
}

// Removes images that no guide uses. New ones are spared: their guide may
// still be open in the editor.
export async function removeUnusedImages() {
  const usedIds = await guideRepository.findUsedImageIds();
  await imageRepository.removeUnused(usedIds, new Date(Date.now() - UNUSED_AFTER_MS));
}

export async function saveImage(file) {
  if (!file) throw new AppError(400, 'יש לבחור תמונה');
  const data = await toWebp(file);
  const id = await imageRepository.create({ data, contentType: 'image/webp' });
  await removeUnusedImages();
  return { id };
}

export async function getImage(id) {
  const image = isObjectId(id) ? await imageRepository.findById(id) : null;
  if (!image) throw new AppError(404, 'התמונה לא נמצאה');
  return image;
}

export async function assertImagesExist(ids) {
  const unique = [...new Set(ids)];
  if ((await imageRepository.countByIds(unique)) !== unique.length) {
    throw new AppError(400, 'אחת התמונות כבר לא קיימת. העלו אותה שוב.');
  }
}
