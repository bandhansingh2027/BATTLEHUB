import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Globe, Send, Play, Gamepad2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#08090c] border-t border-purple-500/10 text-gray-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-1 bg-gradient-to-br from-cyan-400 to-purple-600 rounded">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-wider uppercase font-mono">
                BattleHub
              </span>
            </Link>
            <p className="text-sm text-gray-550 leading-relaxed">
              The premier esports tournament management platform. Create teams, track leaderboards, host, and dominate tournaments across various global titles.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-cyan-400 transition-colors"><Send className="w-5 h-5" /></a>
              <a href="#" className="hover:text-purple-400 transition-colors"><Play className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
            </div>
          </div>


          {/* Quick Links */}
          <div>
            <h3 className="text-white font-mono text-sm font-semibold tracking-wider uppercase mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link></li>
              <li><Link to="/tournaments" className="hover:text-cyan-400 transition-colors">Tournaments</Link></li>
              <li><Link to="/leaderboard" className="hover:text-cyan-400 transition-colors">Leaderboard</Link></li>
            </ul>
          </div>

          {/* Games */}
          <div>
            <h3 className="text-white font-mono text-sm font-semibold tracking-wider uppercase mb-4">Supported Titles</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Gamepad2 className="w-4 h-4 text-cyan-400" /> Valorant</li>
              <li className="flex items-center gap-2"><Gamepad2 className="w-4 h-4 text-purple-400" /> Counter-Strike 2</li>
              <li className="flex items-center gap-2"><Gamepad2 className="w-4 h-4 text-pink-400" /> League of Legends</li>
              <li className="flex items-center gap-2"><Gamepad2 className="w-4 h-4 text-emerald-400" /> Dota 2</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-mono text-sm font-semibold tracking-wider uppercase mb-4">Support</h3>
            <p className="text-sm text-gray-500 mb-2">Need help with registering your team?</p>
            <a href="mailto:support@battlehub.gg" className="text-cyan-400 hover:underline text-sm font-mono">
              support@battlehub.gg
            </a>
          </div>
        </div>

        <hr className="border-gray-800/80 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600 font-mono">
          <p>© {new Date().getFullYear()} BattleHub. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-gray-400">Terms of Service</a>
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
