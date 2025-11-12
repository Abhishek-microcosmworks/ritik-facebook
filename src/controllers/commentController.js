import Comment from '../models/Comment.js';
import Like from '../models/Like.js';
import CommentReaction from '../models/CommentReaction.js';

export async function createComment(req, res, next) {
  try {
    const { post_id, parent_comment_id, content_text, media_url } = req.body || {};
    if (!post_id) return res.status(400).json({ message: 'post_id required' });
    const comment = await Comment.create({
      post_id,
      user_id: req.user._id,
      parent_comment_id,
      content_text,
      media_url
    });
    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
}

export async function likeComment(req, res, next) {
  try {
    const commentId = req.params.id;
    await Like.updateOne(
      { user_id: req.user._id, comment_id: commentId },
      { $setOnInsert: { user_id: req.user._id, comment_id: commentId, created_at: new Date() } },
      { upsert: true }
    );
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function reactToComment(req, res, next) {
  try {
    const commentId = req.params.id;
    const { emoji_id } = req.body || {};
    if (!emoji_id) return res.status(400).json({ message: 'emoji_id required' });
    const reaction = await CommentReaction.findOneAndUpdate(
      { comment_id: commentId, user_id: req.user._id },
      { $set: { emoji_id } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json(reaction);
  } catch (err) {
    next(err);
  }
}


