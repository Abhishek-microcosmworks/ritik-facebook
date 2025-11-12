import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().trim().min(1).optional(),
  username: z.string().trim().min(3),
});

export const loginSchema = z.object({
  emailOrUsername: z.string().trim().min(1),
  password: z.string().min(1),
});


