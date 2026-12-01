import { Router } from 'express';
import * as guideController from '../controllers/guide.controller.js';
import { requireAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createGuideSchema, guideQuerySchema, updateGuideSchema } from '../schemas/guide.schema.js';

export const guideRouter = Router();

guideRouter.get('/', validate({ query: guideQuerySchema }), guideController.listGuides);
guideRouter.get('/:slug', guideController.getGuide);
guideRouter.post('/', requireAdmin, validate({ body: createGuideSchema }), guideController.createGuide);
guideRouter.put('/:slug', requireAdmin, validate({ body: updateGuideSchema }), guideController.updateGuide);
guideRouter.delete('/:slug', requireAdmin, guideController.deleteGuide);
