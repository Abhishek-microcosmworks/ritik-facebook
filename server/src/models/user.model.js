// models/user.model.js
import mongoose from 'mongoose';
import validator from 'validator';

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
      validate: [validator.isEmail, 'Invalid email'],
    },
    password: { type: String, required: true },
    name: { type: String, trim: true },
    username: { type: String, unique: true, required: true, trim: true },
    bio: { type: String },
    profile_pic_url: { type: String },
    cover_pic_url: { type: String },
    status: {
      type: String,
      enum: ['active', 'blocked', 'deactivated'],
      default: 'active',
    },
    last_login: { type: Date },

    // ✅ Soft delete flag
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ username: 1 }, { unique: true });

// ✅ Automatically exclude deleted users from all "find" queries
UserSchema.pre(/^find/, function (next) {
  this.where({ isDeleted: false });
  next();
});

export default mongoose.model('User', UserSchema);
