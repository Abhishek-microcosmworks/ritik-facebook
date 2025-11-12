import mongoose from "mongoose";

const AuthTokenSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    token: { type: String, unique: true, required: true },
    expires_at: { type: Date },
    revoked: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: "created_at", updatedAt: false } }
);

AuthTokenSchema.index({ token: 1 }, { unique: true });
AuthTokenSchema.index({ user_id: 1 });

export default mongoose.model("AuthToken", AuthTokenSchema);
