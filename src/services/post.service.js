import Post from '../models/post.model.js';
import Like from '../models/like.model.js';
import PostReaction from '../models/post-reaction.model.js';

export async function createPostService(user, payload, file) {
  const { content_text, visibility } = payload || {};
  let media_url = null;
  let media_type = null;

  if (file) {
    media_url = `/uploads/${file.filename}`;
    const ext = file.originalname.split('.').pop().toLowerCase();
    media_type = ['mp4', 'mov', 'avi'].includes(ext) ? 'video' : 'image';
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

export async function listFeedService() {
  const posts = await Post.find({}).sort({ created_at: -1 }).limit(50);
  return posts;
}

export async function likePostService(user, postId) {
  await Like.updateOne(
    { user_id: user._id, post_id: postId },
    { $setOnInsert: { user_id: user._id, post_id: postId, created_at: new Date() } },
    { upsert: true }
  );
  return { success: true };
}

export async function reactToPostService(user, postId, emoji_id) {
  if (!emoji_id) {
    const err = new Error('emoji_id required');
    err.status = 400;
    throw err;
  }
  const reaction = await PostReaction.findOneAndUpdate(
    { post_id: postId, user_id: user._id },
    { $set: { emoji_id } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  return reaction;
}


