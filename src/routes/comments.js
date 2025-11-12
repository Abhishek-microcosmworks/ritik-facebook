import { Router } from 'express';
import { authenticate } from '../middlewares/auth.js';
import { createComment, likeComment, reactToComment } from '../controllers/commentController.js';

const router = Router();

router.post('/', authenticate, createComment);
router.post('/:id/like', authenticate, likeComment);
router.post('/:id/react', authenticate, reactToComment);

export default router;


