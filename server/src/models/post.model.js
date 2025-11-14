import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content_text: { type: String },
    media_type: { type: String, enum: ['text', 'image', 'video', 'link'] },
    media_url: { type: String },
    shared_post_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
    visibility: { type: String, enum: ['public', 'friends', 'private'], default: 'public' },
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

PostSchema.index({ user_id: 1, created_at: -1 });

export default mongoose.model('Post', PostSchema);


