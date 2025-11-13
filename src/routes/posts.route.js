import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import {
  createPost,
  listFeed,
  likePost,
  reactToPost,
  deletePost,
} from '../controllers/post.controller.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = Router();

router.get('/', authenticate, listFeed);
router.post('/', authenticate, upload.single('media'), createPost);

router.post('/:id/like', authenticate, likePost);
router.post('/:id/react', authenticate, reactToPost);

// ✅ New: Soft delete endpoint
router.delete('/:id', authenticate, deletePost);

export default router;
