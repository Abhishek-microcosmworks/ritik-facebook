import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import AuthToken from '../models/AuthToken.js';

function signToken(userId) {
  const payload = { sub: userId };
  const expiresIn = '7d';
  return jwt.sign(payload, process.env.JWT_SECRET || 'dev_secret', { expiresIn });
}

export async function register(req, res, next) {
  try {
    const { email, password, name, username } = req.body || {};

    if (!email || !password || !username) {
      return res.status(400).json({ message: 'email, password, username required' });
    }

    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) {
      return res.status(409).json({ message: 'Email or username already in use' });
    }

    const hash = await bcrypt.hash(password, 10);

    // Handle uploaded profile and cover images
    let profile_pic_url = null;
    let cover_pic_url = null;

    if (req.files && req.files.profile_pic) {
      profile_pic_url = `/uploads/${req.files.profile_pic[0].filename}`;
    }
    if (req.files && req.files.cover_pic) {
      cover_pic_url = `/uploads/${req.files.cover_pic[0].filename}`;
    }

    const user = await User.create({
      email,
      password: hash,
      name,
      username,
      profile_pic_url,
      cover_pic_url,
    });

    res.status(201).json({
      id: user._id,
      email: user.email,
      username: user.username,
      profile_pic_url,
      cover_pic_url,
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { emailOrUsername, password } = req.body || {};
    if (!emailOrUsername || !password) {
      return res.status(400).json({ message: 'emailOrUsername and password required' });
    }

    const user = await User.findOne({
      $or: [{ email: emailOrUsername.toLowerCase() }, { username: emailOrUsername }]
    });

    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    user.last_login = new Date();
    await user.save();

    const token = signToken(user._id.toString());
    const decoded = jwt.decode(token);

    await AuthToken.create({
      user_id: user._id,
      token,
      expires_at: decoded?.exp ? new Date(decoded.exp * 1000) : undefined,
    });

    res.json({ token });
  } catch (err) {
    next(err);
  }
}

export async function logout(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.substring(7) : null;
    if (token) {
      await AuthToken.updateOne({ token }, { $set: { revoked: true } });
    }
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
