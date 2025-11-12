import Post from '../models/Post.js';
import Like from '../models/Like.js';
import PostReaction from '../models/PostReaction.js';


export async function createPost(req, res, next) {
  try {
    const { content_text, visibility } = req.body;

    let media_url = null;
    let media_type = null;

    if (req.file) {
      media_url = `/uploads/${req.file.filename}`;
      const ext = req.file.originalname.split('.').pop().toLowerCase();
      media_type = ['mp4', 'mov', 'avi'].includes(ext) ? 'video' : 'image';
    }

    const post = await Post.create({
      user_id: req.user._id,
      content_text,
      media_type,
      media_url,
      visibility,
    });

    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
}


export async function listFeed(req, res, next) {
  try {
    const posts = await Post.find({}).sort({ created_at: -1 }).limit(50);
    res.json(posts);
  } catch (err) {
    next(err);
  }
}

export async function likePost(req, res, next) {
  try {
    const postId = req.params.id;
    await Like.updateOne(
      { user_id: req.user._id, post_id: postId },
      { $setOnInsert: { user_id: req.user._id, post_id: postId, created_at: new Date() } },
      { upsert: true }
    );
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function reactToPost(req, res, next) {
  try {
    const postId = req.params.id;
    const { emoji_id } = req.body || {};
    if (!emoji_id) return res.status(400).json({ message: 'emoji_id required' });
    const reaction = await PostReaction.findOneAndUpdate(
      { post_id: postId, user_id: req.user._id },
      { $set: { emoji_id } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json(reaction);
  } catch (err) {
    next(err);
  }
}


