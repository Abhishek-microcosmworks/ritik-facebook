import fs from 'fs';
import path from 'path';
import Post from '../models/post.model.js';
import Like from '../models/like.model.js';
import PostReaction from '../models/post-reaction.model.js';
import { AppError } from '../lib/errors/index.js';

// ✅ Utility to delete media files
function deleteFile(filePath) {
  if (!filePath) return;
  const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
  const fullPath = path.join(process.cwd(), cleanPath);
  fs.unlink(fullPath, (err) => {
    if (err && err.code !== 'ENOENT') console.error('Error deleting file:', err);
  });
}

export async function createPostService(user, payload, file) {
  const { content_text, visibility } = payload || {};
  let media_url = null;
  let media_type = null;

  if (file) {
    media_url = `/uploads/${file.filename}`;
    const mime = file.mimetype;

    if (mime.startsWith("video/")) media_type = "video";
    else if (mime.startsWith("image/")) media_type = "image";
    else media_type = "other";
  }

  const post = await Post.create({
    user_id: user._id,
    content_text,
    media_type,
    media_url,
    visibility,
  });

  return post;
}

export async function listAllPublicPostsService() {
  return Post.find({
    visibility: "public",
    isDeleted: false
  })
    .sort({ created_at: -1 })
    .populate("user_id", "name username profile_pic_url");
}

export async function listMyPostsService(user_id) {
  return Post.find({
    user_id,
    isDeleted: false
  })
    .sort({ created_at: -1 })
    .populate("user_id", "name username profile_pic_url");
}

// ✅ Updated: Only return posts not deleted
export async function listFeedService() {
  const posts = await Post.find({ isDeleted: false })
    .sort({ created_at: -1 })
    .limit(50)
    .populate('user_id', 'name username profile_pic_url');
  return posts;
}

export async function likePostService(user, postId) {
  const post = await Post.findOne({ _id: postId, isDeleted: false });
  if (!post) throw new AppError('Post not found or deleted', 404);

  await Like.updateOne(
    { user_id: user._id, post_id: postId },
    { $setOnInsert: { user_id: user._id, post_id: postId, created_at: new Date() } },
    { upsert: true }
  );
  return { success: true };
}

export async function reactToPostService(user, postId, emoji_id) {
  if (!emoji_id) throw new AppError('emoji_id required', 400);

  const post = await Post.findOne({ _id: postId, isDeleted: false });
  if (!post) throw new AppError('Post not found or deleted', 404);

  const reaction = await PostReaction.findOneAndUpdate(
    { post_id: postId, user_id: user._id },
    { $set: { emoji_id } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  return reaction;
}

// ✅ New: Soft delete post
export async function deletePostService(user, postId) {
  const post = await Post.findOne({ _id: postId, user_id: user._id });
  if (!post) throw new AppError('Post not found or not authorized', 404);

  if (post.isDeleted) throw new AppError('Post already deleted', 400);

  post.isDeleted = true;
  await post.save();

  // Optionally delete media file
  if (post.media_url) deleteFile(post.media_url);

  return { message: 'Post deleted successfully (soft delete)' };
}
