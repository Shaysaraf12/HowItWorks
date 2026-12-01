// Controllers translate HTTP <-> services. Business logic lives in services.
// Express 5 forwards rejected promises to the error handler automatically.
import * as guideService from '../services/guide.service.js';

export async function listGuides(req, res) {
  res.json({ data: await guideService.listGuides(res.locals.query) });
}

export async function getGuide(req, res) {
  res.json({ data: await guideService.getGuideBySlug(req.params.slug) });
}

export async function createGuide(req, res) {
  res.status(201).json({ data: await guideService.createGuide(res.locals.body) });
}

export async function updateGuide(req, res) {
  res.json({ data: await guideService.updateGuide(req.params.slug, res.locals.body) });
}

export async function deleteGuide(req, res) {
  await guideService.deleteGuide(req.params.slug);
  res.json({ data: null });
}
