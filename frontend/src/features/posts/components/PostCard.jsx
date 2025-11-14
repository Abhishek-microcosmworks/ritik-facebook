import React from "react";
import { Globe, Users, Lock } from "lucide-react";

const PostCard = ({ post }) => {
  // Select icon based on visibility
  const getVisibilityIcon = () => {
    switch (post.visibility) {
      case "friends":
        return <Users size={14} className="text-gray-500" />;
      case "private":
        return <Lock size={14} className="text-gray-500" />;
      default:
        return <Globe size={14} className="text-gray-500" />;
    }
  };

  return (
    <div className="bg-white max-w-4xl rounded-2xl mx-auto shadow-sm p-4 mb-4">
      {/* User info */}
      <div className="flex items-center gap-3 mb-2">
        <img
          src={
            post.user_id?.profile_pic_url
              ? `http://localhost:4000${post.user_id.profile_pic_url}`
              : "/default-avatar.png"
          }
          alt="Profile"
          className="w-10 h-10 rounded-full object-cover"
        />

        <div className="">
          <p className="font-semibold flex items-center gap-2">
            {post.user_id?.name}

            {/* Visibility Icon */}
            {getVisibilityIcon()}
          </p>

          <p className="text-xs text-gray-500">@{post.user_id?.username}</p>
        </div>
      </div>

      {/* Content */}
      {post.content_text && (
        <p className="text-gray-800 mb-3">{post.content_text}</p>
      )}

      {/* Media */}
      {post.media_type === "image" && post.media_url && (
        <img
          src={`http://localhost:4000${post.media_url}`}
          alt="Post"
          className="rounded-xl w-full h-auto object-contain"
        />
      )}

      {post.media_type === "video" && post.media_url && (
        <video
          controls
          className="rounded-xl w-full max-h-[400px] object-cover"
        >
          <source
            src={`http://localhost:4000${post.media_url}`}
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      )}

      <p className="text-xs text-gray-400 mt-2">
        {new Date(post.created_at).toLocaleString()}
      </p>
    </div>
  );
};

export default PostCard;
