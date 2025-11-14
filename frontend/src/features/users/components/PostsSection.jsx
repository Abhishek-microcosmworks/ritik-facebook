// components/PostsSection.jsx
import { PostCard } from "../../posts";

export default function PostsSection({ posts, loading }) {
  return (
    <div className="mt-6 bg-white rounded-lg shadow p-4">
      <h2 className="text-xl font-bold mb-4">Posts</h2>

      {loading ? (
        <p className="text-gray-500">Loading posts...</p>
      ) : posts.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No posts yet
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
