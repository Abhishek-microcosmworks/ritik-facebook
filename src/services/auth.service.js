import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import AuthToken from '../models/auth-token.model.js';
import { generateToken } from '../utils/generateToken.js';
import { hashPassword, comparePassword } from '../utils/hashPassword.js';
import { AppError } from '../lib/errors/index.js';

export async function registerUser(payload, files) {
  const { email, password, name, username } = payload || {};
  const normalizedEmail = email.toLowerCase();

  const existing = await User.findOne({ $or: [{ email: normalizedEmail }, { username }] });
  if (existing) {
    throw new AppError('Email or username already in use', 409);
  }

  const hash = await hashPassword(password, 10);

  let profile_pic_url = null;
  let cover_pic_url = null;
  if (files?.profile_pic) {
    profile_pic_url = `/uploads/${files.profile_pic[0].filename}`;
  }
  if (files?.cover_pic) {
    cover_pic_url = `/uploads/${files.cover_pic[0].filename}`;
  }

  const user = await User.create({
    email: normalizedEmail,
    password: hash,
    name,
    username,
    profile_pic_url,
    cover_pic_url,
  });

  return {
    id: user._id,
    email: user.email,
    username: user.username,
    profile_pic_url,
    cover_pic_url,
  };
}

export async function loginUser(payload) {
  const { emailOrUsername, password } = payload || {};
  const identifier = emailOrUsername.toLowerCase();
  const user = await User.findOne({
    $or: [{ email: identifier }, { username: emailOrUsername }]
  });

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const ok = await comparePassword(password, user.password);
  if (!ok) {
    throw new AppError('Invalid credentials', 401);
  }

  user.last_login = new Date();
  await user.save();

  const token = generateToken(user._id.toString());
  const decoded = jwt.decode(token);

  await AuthToken.create({
    user_id: user._id,
    token,
    expires_at: decoded?.exp ? new Date(decoded.exp * 1000) : undefined,
  });

  return { token };
}

export async function logoutUser(token) {
  if (token) {
    await AuthToken.updateOne({ token }, { $set: { revoked: true } });
  }
  return { success: true };
}


