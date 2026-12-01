import { Router } from 'express';
import { loadUser } from '../middleware/auth.js';
import { authRouter } from './auth.routes.js';
import { categoryRouter } from './category.routes.js';
import { guideRouter } from './guide.routes.js';
import { imageRouter } from './image.routes.js';
import { userRouter } from './user.routes.js';

export const apiRouter = Router();

apiRouter.get('/health', (req, res) => res.json({ status: 'ok' }));

apiRouter.use(loadUser);
apiRouter.use('/auth', authRouter);
apiRouter.use('/users', userRouter);
apiRouter.use('/categories', categoryRouter);
apiRouter.use('/guides', guideRouter);
apiRouter.use('/images', imageRouter);
