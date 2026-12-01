import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { requireAdmin, requireUser } from '../middleware/auth.js';

export const userRouter = Router();

userRouter.get('/', requireAdmin, userController.listUsers);
userRouter.put('/me/completed/:slug', requireUser, userController.completeGuide);
