import { createCommentService, likeCommentService, reactToCommentService } from '../services/comment.service.js';
import { successResponse } from '../utils/responseHandler.js';
import { validate } from '../lib/validation/validate.js';
import { createCommentSchema, commentReactionSchema } from '../lib/validation/comment.validation.js';

export async function createComment(req, res, next) {
  try {
    const payload = validate(createCommentSchema, req.body);
    const comment = await createCommentService(req.user, payload);
    return successResponse(res, comment, 201);
  } catch (err) {
    next(err);
  }
}

export async function likeComment(req, res, next) {
  try {
    const data = await likeCommentService(req.user, req.params.id);
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function reactToComment(req, res, next) {
  try {
    const { emoji_id } = validate(commentReactionSchema, req.body);
    const reaction = await reactToCommentService(req.user, req.params.id, emoji_id);
    return successResponse(res, reaction);
  } catch (err) {
    next(err);
  }
}


