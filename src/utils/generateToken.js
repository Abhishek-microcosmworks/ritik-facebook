import jwt from 'jsonwebtoken';

export function generateToken(userId, options = {}) {
  const payload = { sub: userId };
  const expiresIn = options.expiresIn || '7d';
  const secret = process.env.JWT_SECRET || 'dev_secret';
  return jwt.sign(payload, secret, { expiresIn });
}


