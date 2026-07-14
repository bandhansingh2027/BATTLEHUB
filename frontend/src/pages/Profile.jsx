import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Image, Lock, AlertCircle, CheckCircle, ShieldAlert } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile, changePassword } = useAuth();

  // Profile Info state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    profilePicUrl: user?.profilePicUrl || '',
    role: user?.role || 'user',
  });
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);

  // Password state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
    setProfileError('');
    setProfileSuccess('');
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    setPasswordError('');
    setPasswordSuccess('');
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    if (!profileData.name) {
      setProfileError('Display Name is required');
      return;
    }

    setProfileLoading(true);
    const result = await updateProfile(
      profileData.name,
      profileData.profilePicUrl || undefined,
      profileData.role
    );
    setProfileLoading(false);

    if (result.success) {
      setProfileSuccess('Profile details updated successfully!');
    } else {
      setProfileError(result.message);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Please fill in all fields');
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters long');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    setPasswordLoading(true);
    const result = await changePassword(currentPassword, newPassword);
    setPasswordLoading(false);

    if (result.success) {
      setPasswordSuccess('Password changed successfully!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } else {
      setPasswordError(result.message || 'Failed to change password');
    }
  };

  return (
    <div className="bg-[#0a0b0d] min-h-screen text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">PROFILE & SETTINGS</h1>
          <p className="text-gray-500 text-sm mt-1">Configure your gaming identity and account security</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Profile Details */}
          <div className="bg-[#111317] border border-gray-800 rounded-xl p-6 shadow-md hover:border-cyan-500/10 transition-colors">
            <h2 className="text-lg font-bold font-mono tracking-wide uppercase mb-6 text-cyan-400">
              Identity Details
            </h2>

            {profileError && (
              <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs mb-4">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p>{profileError}</p>
              </div>
            )}

            {profileSuccess && (
              <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg text-xs mb-4">
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <p>{profileSuccess}</p>
              </div>
            )}

            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Display Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={profileData.name}
                    onChange={handleProfileChange}
                    className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Avatar Image URL
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <Image className="w-4 h-4" />
                  </span>
                  <input
                    type="url"
                    name="profilePicUrl"
                    value={profileData.profilePicUrl}
                    onChange={handleProfileChange}
                    className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none transition-all"
                  />
                </div>
                <p className="text-[10px] text-gray-600 mt-1 font-mono">Provide direct image URLs (.png, .jpg) or SVG API paths.</p>
              </div>

              {/* Simple toggling for testing role */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-purple-400" />
                  Role (Testing Helper)
                </label>
                <select
                  name="role"
                  value={profileData.role}
                  onChange={handleProfileChange}
                  className="w-full bg-[#0c0d12] border border-gray-800 focus:border-purple-400 rounded-lg py-2.5 px-3 text-white text-sm outline-none transition-all font-mono"
                >
                  <option value="user">User (Standard Gamer)</option>
                  <option value="admin">Admin (Tournament Host)</option>
                </select>
                <p className="text-[10px] text-purple-400/80 mt-1 font-mono">
                  Toggle this to test admin functionality immediately without databases seeding!
                </p>
              </div>

              <button
                type="submit"
                disabled={profileLoading}
                className="w-full bg-cyan-600 hover:bg-cyan-500 text-black font-mono font-bold tracking-wider py-2.5 rounded-lg transition-colors uppercase text-sm mt-4"
              >
                {profileLoading ? 'Updating Details...' : 'Save Profile'}
              </button>
            </form>
          </div>

          {/* Card 2: Change Password */}
          <div className="bg-[#111317] border border-gray-800 rounded-xl p-6 shadow-md hover:border-purple-500/10 transition-colors">
            <h2 className="text-lg font-bold font-mono tracking-wide uppercase mb-6 text-purple-400">
              Account Security
            </h2>

            {passwordError && (
              <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs mb-4">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <p>{passwordError}</p>
              </div>
            )}

            {passwordSuccess && (
              <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg text-xs mb-4">
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <p>{passwordSuccess}</p>
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Current Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    placeholder="••••••••"
                    className="w-full bg-[#0c0d12] border border-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder:text-gray-600"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  New Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Min 6 characters"
                    className="w-full bg-[#0c0d12] border border-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder:text-gray-600"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="••••••••"
                    className="w-full bg-[#0c0d12] border border-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder:text-gray-600"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={passwordLoading}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-mono font-bold tracking-wider py-2.5 rounded-lg transition-colors uppercase text-sm mt-4"
              >
                {passwordLoading ? 'Modifying Password...' : 'Change Password'}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;
