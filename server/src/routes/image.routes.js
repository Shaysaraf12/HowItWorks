import { Router } from 'express';
import * as imageController from '../controllers/image.controller.js';
import { requireAdmin } from '../middleware/auth.js';
import { uploadImage } from '../middleware/uploadImage.js';

export const imageRouter = Router();

imageRouter.post('/', requireAdmin, uploadImage, imageController.uploadImage);
imageRouter.get('/:id', imageController.getImage);
