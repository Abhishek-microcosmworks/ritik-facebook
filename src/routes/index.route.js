import { Router } from 'express';
import authRoutes from './auth.route.js';
import userRoutes from './users.route.js';
import postRoutes from './posts.route.js';
import commentRoutes from './comments.route.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/posts', postRoutes);
router.use('/comments', commentRoutes);

export default router;


