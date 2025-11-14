// src/components/layout/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const { pathname } = useLocation();

  const menu = [
    { name: 'Home', path: '/', icon: '🏠' },
    { name: 'Friends', path: '/friends', icon: '👥' },
    { name: 'Profile', path: '/users/me', icon: '🙍‍♂️' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-60 border-r border-gray-200 bg-white">
      <div className="p-4 font-bold text-xl text-blue-600">FaceFace</div>
      <nav className="flex-1 space-y-2 p-2">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-100 
              ${pathname === item.path ? 'bg-blue-50 text-blue-600 font-semibold' : ''}`}
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
