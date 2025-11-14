// components/ProfileEditForm.jsx
import { X, Check } from "lucide-react";

export default function ProfileEditForm({
  editData,
  handleInputChange,
  handleSave,
  cancelEdit,
  saving,
  error
}) {
  return (
    <div className="mt-20 space-y-4 border-t pt-4">
      {/* Grid Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Name" name="name" value={editData.name} onChange={handleInputChange} />
        <Input
          disabled
          label="Username"
          name="username"
          value={editData.username}
          onChange={handleInputChange}
        />
      </div>

      <Input label="Email" type="email" name="email" value={editData.email} onChange={handleInputChange} />

      <div>
        <label className="text-sm text-gray-700">Bio</label>
        <textarea
          name="bio"
          rows={3}
          value={editData.bio}
          onChange={handleInputChange}
          className="w-full mt-1 p-2 border rounded-lg"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2"
        >
          <Check size={18} />
          {saving ? "Saving..." : "Save Changes"}
        </button>

        <button
          onClick={cancelEdit}
          disabled={saving}
          className="bg-gray-200 px-6 py-2 rounded-lg flex items-center gap-2"
        >
          <X size={18} />
          Cancel
        </button>
      </div>
    </div>
  );
}

function Input({ label, name, value, onChange, type = "text", disabled }) {
  return (
    <div>
      <label className="text-sm text-gray-700">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className={`w-full mt-1 p-2 border rounded-lg ${
          disabled ? "bg-gray-100 cursor-not-allowed" : ""
        }`}
      />
    </div>
  );
}
