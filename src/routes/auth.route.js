import { Router } from 'express';
import { login, register, logout } from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = Router();

router.post(
  '/register',
  upload.fields([
    { name: 'profile_pic', maxCount: 1 },
    { name: 'cover_pic', maxCount: 1 },
  ]),
  register
);

router.post('/login', login);
router.post('/logout', authenticate, logout);

export default router;
