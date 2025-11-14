import { registerUser, loginUser, logoutUser } from '../services/auth.service.js';
import { successResponse } from '../utils/responseHandler.js';
import { validate } from '../lib/validation/validate.js';
import { registerSchema, loginSchema } from '../lib/validation/auth.validation.js';

export async function register(req, res, next) {
  try {
    const payload = validate(registerSchema, req.body);
    const data = await registerUser(payload, req.files);
    return successResponse(res, data, 201);
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const payload = validate(loginSchema, req.body);
    const data = await loginUser(payload);
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}

export async function logout(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.substring(7) : null;
    const data = await logoutUser(token);
    return successResponse(res, data);
  } catch (err) {
    next(err);
  }
}


