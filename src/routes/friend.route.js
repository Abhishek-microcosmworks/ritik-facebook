import express from 'express';
import {
  sendFriendRequest,
  acceptFriendRequest,
  rejectFriendRequest,
  getFriendList
} from '../controllers/friend.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/request', authenticate, sendFriendRequest);
router.put('/accept/:id', authenticate, acceptFriendRequest);
router.delete('/reject/:id', authenticate, rejectFriendRequest);
router.get('/list', authenticate, getFriendList);

export default router;
