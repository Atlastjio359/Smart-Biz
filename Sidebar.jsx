import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiBarChart2, 
  FiFileText, 
  FiUpload, 
  FiSettings,
  FiTrendingUp,
  FiAlertCircle
} from 'react-icons/fi';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { path: '/analytics', icon: FiBarChart2, label: 'Analytics' },
    { path: '/reports', icon: FiFileText, label: 'Reports' },
    { path: '/upload', icon: FiUpload, label: 'Upload Data' },
    { path: '/insights', icon: FiTrendingUp, label: 'Insights' },
    { path: '/alerts', icon: FiAlertCircle, label: 'Alerts' },
    { path: '/settings', icon: FiSettings, label: 'Settings' },
  ];

  return (
    <div className="drawer-side">
      <label htmlFor="drawer" className="drawer-overlay"></label>
      <ul className="menu p-4 w-80 min-h-full bg-base-100 text-base-content">
        <li className="mb-4">
          <div className="text-xs uppercase font-bold text-gray-400 tracking-wider px-4">
            Main Menu
          </div>
        </li>
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'hover:bg-base-200'
                }`
              }
            >
              <item.icon className="text-xl" />
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;