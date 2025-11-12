import jwt from 'jsonwebtoken';
import AuthToken from '../models/AuthToken.js';
import User from '../models/User.js';

export async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.substring(7) : null;
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const stored = await AuthToken.findOne({ token, revoked: false });
    if (!stored) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret');
    const user = await User.findById(payload.sub);
    if (!user || user.status !== 'active') {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    req.user = user;
    req.tokenRecord = stored;
    next();
  } catch (err) {
    err.status = 401;
    next(err);
  }
}


