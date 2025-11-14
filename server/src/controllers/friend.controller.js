import {
    sendFriendRequestService,
    acceptFriendRequestService,
    rejectFriendRequestService,
    getFriendListService
  } from '../services/friend.service.js';
  import { AppError } from '../lib/errors/index.js';
  
  // POST /api/friends/request
  export async function sendFriendRequest(req, res, next) {
    try {
      const senderId = req.user.id;
      const { receiverId } = req.body;
      const result = await sendFriendRequestService(senderId, receiverId);
      res.status(201).json({ message: 'Friend request sent', data: result });
    } catch (err) {
      next(err);
    }
  }
  
  // PUT /api/friends/accept/:id
  export async function acceptFriendRequest(req, res, next) {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const result = await acceptFriendRequestService(id, userId);
      res.status(200).json({ message: 'Friend request accepted', data: result });
    } catch (err) {
      next(err);
    }
  }
  
  // DELETE /api/friends/reject/:id
  export async function rejectFriendRequest(req, res, next) {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const result = await rejectFriendRequestService(id, userId);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }
  
  // GET /api/friends/list
  export async function getFriendList(req, res, next) {
    try {
      const userId = req.user.id;
      const result = await getFriendListService(userId);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }
  