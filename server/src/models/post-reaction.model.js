import mongoose from 'mongoose';

const PostReactionSchema = new mongoose.Schema(
  {
    post_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    emoji_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Emoji', required: true }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false } }
);

PostReactionSchema.index({ post_id: 1, user_id: 1 }, { unique: true });

export default mongoose.model('PostReaction', PostReactionSchema);


