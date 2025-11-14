import { z } from 'zod';

export const createPostSchema = z.object({
  content_text: z.string().trim().optional(),
  visibility: z.string().trim().optional(),
});

export const postReactionSchema = z.object({
  emoji_id: z.string().trim().min(1),
});


