import mongoose from 'mongoose';

const CommentReactionSchema = new mongoose.Schema(
  {
    comment_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment', required: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    emoji_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Emoji', required: true }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false } }
);

CommentReactionSchema.index({ comment_id: 1, user_id: 1 }, { unique: true });

export default mongoose.model('CommentReaction', CommentReactionSchema);


