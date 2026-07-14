import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trophy, Mail, Lock, User, AlertCircle, Image, ShieldAlert, Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const { register, user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    profilePicUrl: '',
    isAdmin: false,
  });

  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    // Role will be 'admin' if isAdmin is checked, else 'user'
    const role = formData.isAdmin ? 'admin' : 'user';
    const result = await register(
      formData.name,
      formData.email,
      formData.password,
      formData.profilePicUrl || undefined,
      role
    );
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="bg-[#0a0b0d] text-white min-h-[calc(100-4rem)] flex items-center justify-center py-16 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08),transparent_60%)] pointer-events-none"></div>

      <div className="max-w-md w-full bg-gray-900 border border-gray-800 rounded-2xl p-8 relative z-10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] hover:border-purple-500/20 transition-all duration-300">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-gradient-to-br from-cyan-400 to-indigo-600 rounded-xl mb-4">
            <Trophy className="w-8 h-8 text-white animate-bounce" />
          </div>
          <h2 className="text-2xl font-bold font-mono tracking-wide uppercase">CREATE ACCOUNT</h2>
          <p className="text-sm text-gray-500 mt-1">Register to start managing teams & events</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm mb-6 animate-shake">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
              Display Name *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="PRO_Player_99"
                className="w-full bg-[#0c0d12] border border-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder:text-gray-600"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="player@battlehub.gg"
                className="w-full bg-[#0c0d12] border border-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder:text-gray-600"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
              Password *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Min 6 characters"
                className="w-full bg-[#0c0d12] border border-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-lg py-2 pl-10 pr-10 text-white text-sm outline-none transition-all placeholder:text-gray-600"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
              Avatar Image URL (Optional)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Image className="w-4 h-4" />
              </span>
              <input
                type="url"
                name="profilePicUrl"
                value={formData.profilePicUrl}
                onChange={handleChange}
                placeholder="https://example.com/avatar.jpg"
                className="w-full bg-[#0c0d12] border border-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-lg py-2 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Simple toggle checkbox to Register as Admin for testing (simple) */}
          <div className="flex items-center gap-2 px-1 py-2">
            <input
              type="checkbox"
              name="isAdmin"
              id="isAdmin"
              checked={formData.isAdmin}
              onChange={handleChange}
              className="w-4 h-4 rounded border-gray-800 bg-[#0c0d12] text-purple-500 focus:ring-purple-400/50"
            />
            <label htmlFor="isAdmin" className="text-xs font-mono text-purple-300 hover:text-white cursor-pointer select-none flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              Register as Administrator
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono font-bold tracking-wider py-2.5 rounded-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center justify-center uppercase text-sm mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 font-mono mt-6">
          ALREADY HAVE AN ACCOUNT?{' '}
          <Link to="/login" className="text-purple-400 hover:underline">
            LOGIN
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
