import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema(
  {
    post_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    parent_comment_id: { type: mongoose.Schema.Types.ObjectId, ref: "Comment" },
    content_text: { type: String },
    media_url: { type: String },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

CommentSchema.index({ post_id: 1, created_at: -1 });

export default mongoose.model("Comment", CommentSchema);
