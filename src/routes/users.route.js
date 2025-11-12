import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { me, getUserById, editProfile, deleteUser } from '../controllers/user.controller.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = Router();

router.get('/me', authenticate, me);
router.get('/:id', authenticate, getUserById);

// ✅ Edit profile (user can send only changed fields)
router.put(
  '/edit',
  authenticate,
  upload.fields([
    { name: 'profile_pic', maxCount: 1 },
    { name: 'cover_pic', maxCount: 1 },
  ]),
  editProfile
);

// ✅ Delete account (and delete uploaded files)
router.delete('/delete', authenticate, deleteUser);

export default router;
