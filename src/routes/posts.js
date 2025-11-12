import { Router } from 'express';
import { authenticate } from '../middlewares/auth.js';
import { createPost, listFeed, likePost, reactToPost } from '../controllers/postController.js';
import { upload } from '../middlewares/upload.js';

const router = Router();

router.get('/', authenticate, listFeed);
router.post('/', authenticate, upload.single('media'), createPost);

router.post('/:id/like', authenticate, likePost);
router.post('/:id/react', authenticate, reactToPost);

export default router;
