// controllers/user.controller.js
import { getMe, getUserByIdService, editProfileService, deleteUserService } from '../services/user.service.js';
import { successResponse } from '../utils/responseHandler.js';
import { validate } from '../lib/validation/validate.js';
import { editProfileSchema } from '../lib/validation/user.validation.js';

export async function me(req, res, next) {
  try {
    return successResponse(res, getMe(req.user));
  } catch (err) {
    next(err);
  }
}

export async function getUserById(req, res, next) {
  try {
    const user = await getUserByIdService(req.params.id);
    return successResponse(res, user);
  } catch (err) {
    next(err);
  }
}

export async function editProfile(req, res, next) {
  try {
    const payload = validate(editProfileSchema, req.body);
    const result = await editProfileService(req.user, payload, req.files);
    return successResponse(res, result);
  } catch (err) {
    next(err);
  }
}

export async function deleteUser(req, res, next) {
  try {
    const result = await deleteUserService(req.user);
    return successResponse(res, result);
  } catch (err) {
    next(err);
  }
}
