import { Router } from 'express';
import authRoutes from './auth.route.js';
import userRoutes from './users.route.js';
import postRoutes from './posts.route.js';
import commentRoutes from './comments.route.js';
import friendRoutes from './friend.route.js';
import notificationRoutes from './notification.route.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/posts', postRoutes);
router.use('/friends', friendRoutes);
router.use('/notifications', notificationRoutes);
router.use('/comments', commentRoutes);

export default router;


