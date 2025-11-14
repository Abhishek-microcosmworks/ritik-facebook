import mongoose from 'mongoose';

const FriendSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    friend_user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'accepted', 'blocked'], default: 'pending' }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

FriendSchema.index({ user_id: 1, friend_user_id: 1 }, { unique: true });

export default mongoose.model('Friend', FriendSchema);


