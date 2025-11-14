import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import AuthToken from '../models/auth-token.model.js';
import { generateToken } from '../utils/generateToken.js';
import { hashPassword, comparePassword } from '../utils/hashPassword.js';
import { AppError } from '../lib/errors/index.js';

// REGISTER USER
export async function registerUser(payload, files) {
  const { email, password, name, username } = payload || {};
  const normalizedEmail = email.toLowerCase();

  // Separate email and username checks
  const existingEmail = await User.findOne({ email: normalizedEmail });
  if (existingEmail) {
    throw new AppError('Email already in use', 409);
  }

  const existingUsername = await User.findOne({ username });
  if (existingUsername) {
    throw new AppError('Username already in use', 409);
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

// LOGIN USER
export async function loginUser(payload) {
  const { emailOrUsername, password } = payload || {};
  if (!emailOrUsername || !password) {
    throw new AppError('Email/Username and password are required', 400);
  }

  const isEmail = emailOrUsername.includes('@'); // Simple email check
  let user = null;

  if (isEmail) {
    const normalizedEmail = emailOrUsername.toLowerCase();
    user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      throw new AppError('Invalid email', 401);
    }
  } else {
    user = await User.findOne({ username: emailOrUsername });
    if (!user) {
      throw new AppError('Invalid username', 401);
    }
  }

  const ok = await comparePassword(password, user.password);
  if (!ok) {
    throw new AppError('Invalid password', 401);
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

// LOGOUT USER
export async function logoutUser(token) {
  if (token) {
    await AuthToken.updateOne({ token }, { $set: { revoked: true } });
  }
  return { success: true };
}
