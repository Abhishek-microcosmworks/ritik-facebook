// services/user.service.js
import fs from 'fs';
import path from 'path';
import User from '../models/user.model.js';
import { AppError } from '../lib/errors/index.js';

function deleteFile(filePath) {
  if (!filePath) return;
  const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
  const fullPath = path.join(process.cwd(), cleanPath);
  fs.unlink(fullPath, (err) => {
    if (err && err.code !== 'ENOENT') console.error('Error deleting file:', err);
  });
}

export function getMe(user) {
  if (user.isDeleted) {
    throw new AppError('User not found or deleted', 404);
  }
  return user;
}

export async function getUserByIdService(id) {
  const user = await User.findOne({ _id: id, isDeleted: false }).select('-password');
  if (!user) {
    throw new AppError('User not found or deleted', 404);
  }
  return user;
}

export async function editProfileService(user, payload, files) {
  if (user.isDeleted) {
    throw new AppError('Cannot edit deleted user', 400);
  }

  const data = payload || {};
  if (data.name !== undefined) user.name = data.name;
  if (data.username !== undefined) user.username = data.username;
  if (data.bio !== undefined) user.bio = data.bio;
  if (data.email !== undefined) user.email = data.email;

  if (files?.profile_pic?.length > 0) {
    if (user.profile_pic_url) deleteFile(user.profile_pic_url);
    user.profile_pic_url = `/uploads/${files.profile_pic[0].filename}`;
  }
  if (files?.cover_pic?.length > 0) {
    if (user.cover_pic_url) deleteFile(user.cover_pic_url);
    user.cover_pic_url = `/uploads/${files.cover_pic[0].filename}`;
  }

  await user.save();

  return {
    message: 'Profile updated successfully',
    user: {
      id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      bio: user.bio,
      profile_pic_url: user.profile_pic_url,
      cover_pic_url: user.cover_pic_url,
    },
  };
}

// ✅ Soft delete (mark user as deleted)
export async function deleteUserService(user) {
  if (user.isDeleted) {
    throw new AppError('User already deleted', 400);
  }

  user.isDeleted = true;
  await user.save();

  return { message: 'User marked as deleted successfully' };
}
