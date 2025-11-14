import { useEffect, useState } from "react";
import Layout from "../../../components/layout/Layout";
import ProfileCover from "../components/ProfileCover";
import ProfileInfo from "../components/ProfileInfo";
import ProfileEditForm from "../components/ProfileEditForm";
import PostsSection from "../components/PostsSection";

import { getCurrentUser, updateProfile } from "../services/user.api";
import { CreatePostForm, getMyPosts } from "../../posts";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [coverPicFile, setCoverPicFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch user + posts
  useEffect(() => {
    const load = async () => {
      const [postRes, userRes] = await Promise.all([
        getMyPosts(),
        getCurrentUser(),
      ]);
      setPosts(postRes);
      setUser(userRes.data);
      setLoading(false);
    };
    load();
  }, []);

  const startEdit = () => {
    setEditData({
      name: user.name,
      username: user.username,
      email: user.email,
      bio: user.bio,
    });
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setProfilePicFile(null);
    setCoverPicFile(null);
  };

  const handleInputChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.name === "profile_pic") setProfilePicFile(e.target.files[0]);
    else if (e.target.name === "cover_pic") setCoverPicFile(e.target.files[0]);
  };

  const refreshPosts = async () => {
    const data = await getMyPosts();
    setPosts(data);
  };

  const handleSave = async () => {
    setSaving(true);
    const fd = new FormData();
    Object.entries(editData).forEach(([key, val]) => fd.append(key, val));
    if (profilePicFile) fd.append("profile_pic", profilePicFile);
    if (coverPicFile) fd.append("cover_pic", coverPicFile);

    try {
      const res = await updateProfile(fd);
      setUser(res.data);
      cancelEdit();
    } catch (err) {
      setError("Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Layout>Loading...</Layout>;
  const backend = "http://localhost:4000";

  return (
    <Layout>
      <div className="max-w-5xl mx-auto bg-white shadow rounded-lg">
        <ProfileCover
          coverPic={backend + user.cover_pic_url}
          coverPicFile={coverPicFile}
          profilePic={backend + user.profile_pic_url}
          profilePicFile={profilePicFile}
          isEditing={isEditing}
          handleFileChange={handleFileChange}
        />

        <div className="px-6 pb-4">
          {!isEditing ? (
            <ProfileInfo
              user={user}
              isEditing={isEditing}
              startEdit={startEdit}
            />
          ) : (
            <ProfileEditForm
              editData={editData}
              handleInputChange={handleInputChange}
              handleSave={handleSave}
              cancelEdit={cancelEdit}
              saving={saving}
              error={error}
            />
          )}
        </div>
      </div>

      <PostsSection posts={posts} loading={loading} />
      <button
        onClick={() => setShowCreatePost(true)}
        className="fixed bottom-8 right-8 bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-3xl hover:bg-blue-700 transition-all"
      >
        +
      </button>
      {showCreatePost && (
        <CreatePostForm
          onClose={() => {
            setShowCreatePost(false);
            refreshPosts();
          }}
        />
      )}
    </Layout>
  );
}
