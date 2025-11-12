import mongoose from 'mongoose';

const EmojiSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    emoji_url: { type: String, required: true },
    emoji_type: { type: String },
    created_at: { type: Date, default: Date.now }
  },
  { timestamps: false }
);

EmojiSchema.index({ name: 1 }, { unique: true });

export default mongoose.model('Emoji', EmojiSchema);


