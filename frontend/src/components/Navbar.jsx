import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Trophy, User, LogOut, LayoutDashboard, Settings, ShieldAlert } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tournaments', path: '/tournaments' },
    { name: 'Leaderboard', path: '/leaderboard' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#0c0d12]/95 border-b border-purple-500/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-1.5 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg group-hover:shadow-[0_0_15px_rgba(0,240,255,0.5)] transition-all duration-300">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-200 to-purple-500 bg-clip-text text-transparent tracking-wider uppercase font-mono">
                BattleHub
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-mono text-sm tracking-wide transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center gap-4">
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1 text-xs font-mono bg-red-950/40 border border-red-500/30 text-red-400 px-3 py-1.5 rounded hover:bg-red-900/40 transition-colors"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Admin
                  </Link>
                )}
                
                <Link
                  to="/dashboard"
                  className={`flex items-center gap-1.5 text-sm font-mono px-3 py-1.5 rounded transition-colors ${
                    isActive('/dashboard')
                      ? 'bg-purple-600/30 border border-purple-500 text-purple-200'
                      : 'bg-gray-800 border border-gray-700 text-gray-300 hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>

                <div className="flex items-center gap-2 border-l border-gray-800 pl-4">
                  <Link to="/profile" className="flex items-center gap-2 group">
                    <img
                      src={user.profilePicUrl}
                      alt={user.name}
                      className="w-8 h-8 rounded-full border border-cyan-400/40 group-hover:border-cyan-400 transition-colors object-cover"
                    />
                    <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors max-w-[120px] truncate">
                      {user.name}
                    </span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="font-mono text-sm text-gray-400 hover:text-white px-3 py-1.5 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="font-mono text-sm bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium px-4 py-1.5 rounded-md hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggler */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white focus:outline-none p-1.5 rounded bg-gray-900 border border-gray-800"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0c0d12]/98 border-b border-purple-500/20 px-4 pt-2 pb-4 space-y-3 font-mono">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded text-base ${
                isActive(link.path)
                  ? 'bg-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400'
                  : 'text-gray-300 hover:bg-gray-800/40 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}

          <hr className="border-gray-800/60" />

          {user ? (
            <div className="space-y-2">
              <div className="flex items-center gap-3 px-3 py-2">
                <img
                  src={user.profilePicUrl}
                  alt={user.name}
                  className="w-9 h-9 rounded-full border border-cyan-400/40 object-cover"
                />
                <div className="truncate">
                  <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
              </div>

              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded text-base text-red-400 hover:bg-red-950/20"
                >
                  <ShieldAlert className="w-5 h-5" />
                  Admin Dashboard
                </Link>
              )}

              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded text-base text-gray-300 hover:bg-gray-800/40 hover:text-white"
              >
                <LayoutDashboard className="w-5 h-5" />
                User Dashboard
              </Link>

              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded text-base text-gray-300 hover:bg-gray-800/40 hover:text-white"
              >
                <Settings className="w-5 h-5" />
                Settings & Profile
              </Link>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded text-base text-red-400 hover:bg-red-950/20 text-left"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 px-3 pt-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2 text-gray-300 hover:text-white bg-gray-800 border border-gray-700 rounded-md transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2 text-white bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-md hover:opacity-90"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
