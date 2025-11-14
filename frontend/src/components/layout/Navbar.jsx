import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import toast from "react-hot-toast";

export default function Navbar() {
  const { user, logoutUser } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    toast.success("Logged out!");
    navigate("/login");
  };
  return (
    <nav className="flex items-center justify-between bg-white px-6 py-3 shadow-sm">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        FaceFace
      </Link>

      <div className="flex items-center space-x-4">
        <Link to="/users/me" className="font-medium hover:text-blue-600">
          {user?.name || "Profile"}
        </Link>
        <Link to="/notifications" className="hover:text-blue-600">🔔</Link>

        <button
          onClick={handleLogout}
          className="bg-blue-600 text-white px-3 py-1 rounded-lg"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
