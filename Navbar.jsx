import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMenu, FiBell, FiUser, FiLogOut } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar bg-base-100 shadow-md px-4">
      <div className="flex-1">
        <label htmlFor="drawer" className="btn btn-ghost btn-circle lg:hidden">
          <FiMenu className="text-xl" />
        </label>
        <Link to="/dashboard" className="text-xl font-bold ml-2">
          <span className="text-primary">PRISMORA</span>
        </Link>
      </div>
      
      <div className="flex-none gap-2">
        <button className="btn btn-ghost btn-circle">
          <FiBell className="text-xl" />
        </button>
        
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full bg-primary text-white flex items-center justify-center">
              <span className="text-sm font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
          </label>
          <ul tabIndex={0} className="mt-3 p-2 shadow-lg menu menu-compact dropdown-content bg-base-100 rounded-box w-52">
            <li>
              <Link to="/profile" className="justify-between">
                <FiUser /> Profile
              </Link>
            </li>
            <li>
              <button onClick={handleLogout}>
                <FiLogOut /> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;