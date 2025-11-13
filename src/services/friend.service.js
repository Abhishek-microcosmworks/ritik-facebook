// services/friend.service.js
import Friend from "../models/friend.model.js";
import FriendList from "../models/friend-list.model.js";
import Notification from "../models/notification.model.js";
import { AppError } from "../lib/errors/index.js";

// 🟢 Send a friend request
export async function sendFriendRequestService(senderId, receiverId) {
  if (!senderId) {
    throw new AppError("Please login first to send a friend request", 401);
  }

  if (senderId.toString() === receiverId.toString()) {
    throw new AppError("You cannot send a friend request to yourself", 400);
  }

  // Check if already exists
  const existing = await Friend.findOne({
    $or: [
      { user_id: senderId, friend_user_id: receiverId },
      { user_id: receiverId, friend_user_id: senderId },
    ],
  });

  if (existing) {
    if (existing.status === "pending") {
      throw new AppError("Friend request already sent", 400);
    }
    if (existing.status === "accepted") {
      throw new AppError("You are already friends", 400);
    }
  }

  // Create friend request
  const friendRequest = await Friend.create({
    user_id: senderId,
    friend_user_id: receiverId,
    status: "pending",
  });

  // 🔔 Create a notification for receiver
  await Notification.create({
    user_id: receiverId,
    sender_id: senderId,
    type: "friend_request",
    message: "You have a new friend request.",
  });

  return friendRequest;
}

// 🟢 Accept friend request
export async function acceptFriendRequestService(requestId, userId) {
  const request = await Friend.findById(requestId);
  if (!request) throw new AppError("Friend request not found", 404);

  if (request.friend_user_id.toString() !== userId.toString()) {
    throw new AppError("You are not authorized to accept this request", 403);
  }

  request.status = "accepted";
  await request.save();

  // Add both users to each other's friend list
  await FriendList.create({ user_id: request.user_id, friend_id: request._id });
  await FriendList.create({ user_id: request.friend_user_id, friend_id: request._id });

  // 🔔 Notify sender that their request was accepted
  await Notification.create({
    user_id: request.user_id,
    sender_id: request.friend_user_id,
    type: "friend_accept",
    message: "Your friend request has been accepted!",
  });

  return request;
}

// 🟡 Reject friend request
export async function rejectFriendRequestService(requestId, userId) {
  const request = await Friend.findById(requestId);
  if (!request) throw new AppError("Friend request not found", 404);

  if (request.friend_user_id.toString() !== userId.toString()) {
    throw new AppError("You are not authorized to reject this request", 403);
  }

  await Friend.findByIdAndDelete(requestId);
  return { success: true, message: "Friend request rejected" };
}

// 🔵 Get friend list of a user
export async function getFriendListService(userId) {
  const friendList = await FriendList.find({ user_id: userId })
    .populate({
      path: "friend_id",
      populate: [
        { path: "user_id", select: "name username profile_pic_url" },
        { path: "friend_user_id", select: "name username profile_pic_url" },
      ],
    })
    .lean();

  const friends = friendList.map((entry) => {
    const friend = entry.friend_id;
    const friendUser =
      friend.user_id._id.toString() === userId.toString()
        ? friend.friend_user_id
        : friend.user_id;

    return {
      id: friendUser._id,
      name: friendUser.name,
      username: friendUser.username,
      profile_pic_url: friendUser.profile_pic_url,
      added_at: entry.added_at,
    };
  });

  return {
    count: friends.length,
    friends,
  };
}
