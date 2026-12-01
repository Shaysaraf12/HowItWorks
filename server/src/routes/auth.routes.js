import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { authRateLimit } from '../middleware/authRateLimit.js';
import { validate } from '../middleware/validate.js';
import { loginSchema, registerSchema } from '../schemas/auth.schema.js';

export const authRouter = Router();

authRouter.post('/register', authRateLimit, validate({ body: registerSchema }), authController.register);
authRouter.post('/login', authRateLimit, validate({ body: loginSchema }), authController.login);
authRouter.post('/logout', authController.logout);
authRouter.get('/me', authController.getCurrentUser);
