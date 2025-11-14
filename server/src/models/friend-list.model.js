import mongoose from 'mongoose';

const FriendListSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    friend_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Friend', required: true },
    added_at: { type: Date, default: Date.now }
  },
  { timestamps: false }
);

FriendListSchema.index({ user_id: 1, friend_id: 1 }, { unique: true });

export default mongoose.model('FriendList', FriendListSchema);


