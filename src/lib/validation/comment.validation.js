import { z } from 'zod';

export const createCommentSchema = z.object({
  post_id: z.string().trim().min(1),
  parent_comment_id: z.string().trim().optional(),
  content_text: z.string().trim().optional(),
  media_url: z.string().url().optional(),
});

export const commentReactionSchema = z.object({
  emoji_id: z.string().trim().min(1),
});


