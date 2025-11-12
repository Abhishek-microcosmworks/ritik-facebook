import User from '../models/User.js';
import fs from 'fs';
import path from 'path';

// Helper: safely delete a file if it exists
function deleteFile(filePath) {
  if (!filePath) return;
  const cleanPath = filePath.startsWith('/')
    ? filePath.slice(1)
    : filePath;
  const fullPath = path.join(process.cwd(), cleanPath);
  fs.unlink(fullPath, (err) => {
    if (err && err.code !== 'ENOENT') console.error('Error deleting file:', err);
  });
}

// 🔹 Get current user
export async function me(req, res, next) {
  try {
    res.json(req.user);
  } catch (err) {
    next(err);
  }
}

// 🔹 Get user by ID
export async function getUserById(req, res, next) {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
}

// 🔹 Edit profile (partial updates allowed)
export async function editProfile(req, res, next) {
  try {
    const user = req.user;
    const data = req.body || {};

    // Update only provided fields
    if (data.name !== undefined) user.name = data.name;
    if (data.username !== undefined) user.username = data.username;
    if (data.bio !== undefined) user.bio = data.bio;
    if (data.email !== undefined) user.email = data.email;

    // Handle file uploads (profile and cover)
    if (req.files?.profile_pic?.length > 0) {
      if (user.profile_pic_url) deleteFile(user.profile_pic_url);
      user.profile_pic_url = `/uploads/${req.files.profile_pic[0].filename}`;
    }

    if (req.files?.cover_pic?.length > 0) {
      if (user.cover_pic_url) deleteFile(user.cover_pic_url);
      user.cover_pic_url = `/uploads/${req.files.cover_pic[0].filename}`;
    }

    await user.save();

    res.json({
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
    });
  } catch (err) {
    next(err);
  }
}

// 🔹 Delete user and associated files
export async function deleteUser(req, res, next) {
  try {
    const user = req.user;

    // Delete images if they exist
    if (user.profile_pic_url) deleteFile(user.profile_pic_url);
    if (user.cover_pic_url) deleteFile(user.cover_pic_url);

    await User.deleteOne({ _id: user._id });

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    next(err);
  }
}
