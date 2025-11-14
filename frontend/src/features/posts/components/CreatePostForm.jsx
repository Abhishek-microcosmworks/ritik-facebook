import { useState } from "react";
import { X, ImageIcon, Video, Send } from "lucide-react";
import { createPost } from "../services/post.api";

export default function CreatePostForm({ onClose }) {
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [visibility, setVisibility] = useState("public");

  const handleFile = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handlePost = async () => {
    if (!content && !file) {
      return setError("Write something or upload media.");
    }

    setSaving(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("content_text", content);
      formData.append("visibility", visibility);
      if (file) formData.append("media", file);

      await createPost(formData);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to upload post");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-600 hover:text-black"
        >
          <X size={22} />
        </button>

        <h2 className="text-xl font-bold mb-4">Create Post</h2>


        {/* Text Area */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
          rows={3}
          placeholder="What's on your mind?"
        />

        {/* Media Preview */}
        {preview && (
          <div className="mt-3">
            {file.type.startsWith("image/") && (
              <img
                src={preview}
                alt="Preview"
                className="rounded-xl max-h-56 w-full object-cover"
              />
            )}
            {file.type.startsWith("video/") && (
              <video
                src={preview}
                controls
                className="rounded-xl max-h-56 w-full object-cover"
              />
            )}
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-between mt-4">

          {/* Upload Buttons */}
          <div className="flex gap-4">
            <label className="cursor-pointer flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg">
              <ImageIcon size={20} /> Image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFile}
              />
            </label>

            <label className="cursor-pointer flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg">
              <Video size={20} /> Video
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleFile}
              />
            </label>

          <div className="">
          <select
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
            className="w-full border rounded-lg p-2 bg-gray-50 focus:ring-2 focus:ring-blue-500"
          >
            <option value="public">Public</option>
            {/* <option value="friends">Friends</option> */}
            <option value="private">Private</option>
          </select>
        </div>
          </div>

          {/* Post Button */}
          <button
            onClick={handlePost}
            disabled={saving}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Send size={18} />
            {saving ? "Posting..." : "Post"}
          </button>


        </div>

        {error && <p className="mt-3 text-red-500 text-sm">{error}</p>}
      </div>
    </div>
  );
}
