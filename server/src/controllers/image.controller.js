import * as imageService from '../services/image.service.js';

export async function uploadImage(req, res) {
  res.status(201).json({ data: await imageService.saveImage(req.file?.buffer) });
}

export async function getImage(req, res) {
  const image = await imageService.getImage(req.params.id);
  // An image never changes: a replacement gets a new id.
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  res.type(image.contentType).send(image.data);
}
