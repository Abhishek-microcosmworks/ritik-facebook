import { z } from 'zod';

export const editProfileSchema = z.object({
  name: z.string().trim().optional(),
  username: z.string().trim().min(3).optional(),
  bio: z.string().trim().max(280).optional(),
  email: z.string().email().optional(),
});


