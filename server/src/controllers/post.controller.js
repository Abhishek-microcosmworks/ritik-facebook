import {
  createPostService,
  listFeedService,
  listAllPublicPostsService,
  listMyPostsService,
  likePostService,
  reactToPostService,
  deletePostService,
} from "../services/post.service.js";
import { successResponse } from '../utils/responseHandler.js';
import { validate } from '../lib/validation/validate.js';
import { createPostSchema, postReactionSchema } from '../lib/validation/post.validation.js';

export async function createPost(req, res, next) {
  try {
    const payload = validate(createPostSchema, req.body);
    const post = await createPostService(req.user, payload, req.file);
    return successResponse(res, post, 201);
  } catch (err) {
    next(err);
  }
}

export async function getAllPublicPosts(req, res, next) {
  try {
    const posts = await listAllPublicPostsService();
    return successResponse(res, posts);
  } catch (err) {
    next(err);
  }
}

export async function getMyPosts(req, res, next) {
  try {
    const posts = await listMyPostsService(req.user._id);
    return successResponse(res, posts);
  } catch (err) {
    next(err);
  }
}


export async function listFeed(req, res, next) {
  try {
    const posts = await listFeedService();
    return successResponse(res, posts);
  } catch (err) {
    next(err);
  }
}

export async function likePost(req, res, next) {
  try {
    const data = await likePostService(req.user, req.params.id);
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function reactToPost(req, res, next) {
  try {
    const { emoji_id } = validate(postReactionSchema, req.body);
    const reaction = await reactToPostService(req.user, req.params.id, emoji_id);
    return successResponse(res, reaction);
  } catch (err) {
    next(err);
  }
}

// ✅ New: Soft delete controller
export async function deletePost(req, res, next) {
  try {
    const result = await deletePostService(req.user, req.params.id);
    return successResponse(res, result);
  } catch (err) {
    next(err);
  }
}
