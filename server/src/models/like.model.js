import mongoose from "mongoose";

const LikeSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    post_id: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
    comment_id: { type: mongoose.Schema.Types.ObjectId, ref: "Comment" },
    created_at: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

LikeSchema.index(
  { user_id: 1, post_id: 1 },
  { unique: true, partialFilterExpression: { post_id: { $type: "objectId" } } }
);
LikeSchema.index(
  { user_id: 1, comment_id: 1 },
  {
    unique: true,
    partialFilterExpression: { comment_id: { $type: "objectId" } },
  }
);

export default mongoose.model("Like", LikeSchema);
