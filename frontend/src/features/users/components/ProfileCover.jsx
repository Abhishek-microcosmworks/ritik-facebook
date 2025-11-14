// components/ProfileCover.jsx
import { Camera } from "lucide-react";

export default function ProfileCover({
  coverPic,
  coverPicFile,
  profilePic,
  profilePicFile,
  isEditing,
  handleFileChange,
}) {
  return (
    <div className="relative">
      {/* Cover */}
      <img
        src={coverPicFile ? URL.createObjectURL(coverPicFile) : coverPic}
        className="w-full h-80 object-cover rounded-t-lg"
        alt="Cover"
      />

      {/* Edit Cover Button */}
      {isEditing && (
        <label
          className="absolute bottom-4 right-4 bg-white hover:bg-gray-200 
                     px-4 py-2 rounded-lg shadow cursor-pointer flex items-center gap-2"
        >
          <Camera size={18} />
          Edit Cover Photo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            name="cover_pic"
            onChange={handleFileChange}
          />
        </label>
      )}

      {/* Profile Picture */}
      <div className="absolute -bottom-16 left-8">
        <div className="relative">
          <img
            src={
              profilePicFile ? URL.createObjectURL(profilePicFile) : profilePic
            }
            className="w-40 h-40 rounded-full border-4 border-white object-cover shadow-lg"
            alt="Profile"
          />

          {isEditing && (
            <label
              className="absolute bottom-2 right-2 bg-gray-200 hover:bg-gray-300 
                         p-2 rounded-full shadow cursor-pointer"
            >
              <Camera size={18} />
              <input
                type="file"
                name="profile_pic"
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
