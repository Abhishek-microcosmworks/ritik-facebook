import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { createComment, likeComment, reactToComment } from '../controllers/comment.controller.js';

const router = Router();

router.post('/', authenticate, createComment);
router.post('/:id/like', authenticate, likeComment);
router.post('/:id/react', authenticate, reactToComment);

export default router;


