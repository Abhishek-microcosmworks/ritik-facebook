import mongoose from "mongoose";

const BlockSchema = new mongoose.Schema(
  {
    blocker_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    blocked_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: { createdAt: "created_at", updatedAt: false } }
);

BlockSchema.index({ blocker_id: 1, blocked_id: 1 }, { unique: true });

export default mongoose.model("Block", BlockSchema);
