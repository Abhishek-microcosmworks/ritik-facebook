import Comment from '../models/comment.model.js';
import Like from '../models/like.model.js';
import CommentReaction from '../models/comment-reaction.model.js';
import { AppError } from '../lib/errors/index.js';

export async function createCommentService(user, payload) {
  const { post_id, parent_comment_id, content_text, media_url } = payload || {};
  if (!post_id) {
    throw new AppError('post_id required', 400);
  }
  const comment = await Comment.create({
    post_id,
    user_id: user._id,
    parent_comment_id,
    content_text,
    media_url
  });
  return comment;
}

export async function likeCommentService(user, commentId) {
  await Like.updateOne(
    { user_id: user._id, comment_id: commentId },
    { $setOnInsert: { user_id: user._id, comment_id: commentId, created_at: new Date() } },
    { upsert: true }
  );
  return { success: true };
}

export async function reactToCommentService(user, commentId, emoji_id) {
  if (!emoji_id) {
    throw new AppError('emoji_id required', 400);
  }
  const reaction = await CommentReaction.findOneAndUpdate(
    { comment_id: commentId, user_id: user._id },
    { $set: { emoji_id } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  return reaction;
}


