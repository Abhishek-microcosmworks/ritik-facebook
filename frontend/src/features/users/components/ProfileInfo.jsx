// components/ProfileInfo.jsx
import { Mail, User, Edit2 } from "lucide-react";

export default function ProfileInfo({ user, isEditing, startEdit }) {
  if (isEditing) return null;

  return (
    <div className="flex justify-between mt-20">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
        <p className="text-gray-600">@{user.username}</p>

        <div className="mt-4 space-y-2">
          {user.bio && (
            <div className="flex items-start gap-3">
              <User size={18} className="text-gray-500 mt-1" />
              <p>{user.bio}</p>
            </div>
          )}
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-gray-500" />
            <p>{user.email}</p>
          </div>
        </div>
      </div>

      <button
        onClick={startEdit}
        className="h-fit bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <Edit2 size={18} />
        Edit Profile
      </button>
    </div>
  );
}
