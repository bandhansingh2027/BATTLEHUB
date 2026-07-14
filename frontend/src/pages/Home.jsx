import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Trophy, Users, Shield, Target, ArrowRight, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await axios.get('/tournaments');
        if (response.data.success) {
          // Take the top 3 upcoming tournaments
          setFeatured(response.data.tournaments.slice(0, 3));
        }
      } catch (error) {
        console.error('Error fetching tournaments:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const popularGames = [
    {
      name: 'Valorant',
      genre: 'Tactical Shooter',
      players: '5v5',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Counter-Strike 2',
      genre: 'FPS',
      players: '5v5',
      image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'League of Legends',
      genre: 'MOBA',
      players: '5v5',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Dota 2',
      genre: 'MOBA',
      players: '5v5',
      image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=600&auto=format&fit=crop',
    },
  ];

  return (
    <div className="bg-[#0a0b0d] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 border-b border-purple-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.15),transparent_45%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(6,182,212,0.1),transparent_40%)]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase mb-6 tracking-widest animate-pulse">
            <Star className="w-3.5 h-3.5 fill-cyan-400" />
            Next-Gen Esports Platform
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-sans mb-6">
            DOMINATE THE <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">ARENA</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-gray-400 text-lg sm:text-xl leading-relaxed mb-8">
            Create your elite team, register for premier global tournaments, and track your standings on the live leaderboard. The ultimate hub for competitive gamers.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {user ? (
              <Link
                to="/tournaments"
                className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium px-8 py-3.5 rounded-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all font-mono uppercase text-sm tracking-wider"
              >
                Browse Tournaments
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium px-8 py-3.5 rounded-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all font-mono uppercase text-sm tracking-wider"
                >
                  Join BattleHub Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/login"
                  className="bg-gray-900 border border-gray-800 hover:border-gray-700 text-gray-300 hover:text-white px-8 py-3.5 rounded-lg transition-all font-mono uppercase text-sm tracking-wider"
                >
                  Spectate Board
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl bg-gray-900/40 border border-purple-500/10 backdrop-blur-sm hover:border-purple-500/30 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center mb-5 text-cyan-400 group-hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Competitive Tournaments</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Participate in tournaments of various formats and titles. Track match tables and fight for the ultimate prize pool.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gray-900/40 border border-purple-500/10 backdrop-blur-sm hover:border-purple-500/30 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-purple-950/60 border border-purple-500/30 flex items-center justify-center mb-5 text-purple-400 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Team Customization</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Form your custom team, invite members, modify roster details, and build your digital esports brand.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gray-900/40 border border-purple-500/10 backdrop-blur-sm hover:border-purple-500/30 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center mb-5 text-indigo-400 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Leaderboard Rankings</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Climb the ranks! Points are dynamically calculated based on matches played and victories in registered tournaments.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Tournaments */}
      <section className="py-16 bg-[#08090c] border-y border-purple-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">FEATURED EVENTS</h2>
              <p className="text-gray-400 text-sm mt-1">Register your team before slots fill up</p>
            </div>
            <Link to="/tournaments" className="text-cyan-400 hover:text-cyan-300 font-mono text-sm flex items-center gap-1 hover:underline">
              View All Tournaments
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-10 h-10 border-4 border-purple-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
            </div>
          ) : featured.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-gray-800 rounded-xl bg-gray-900/20">
              <p className="text-gray-500 mb-4">No active tournaments found.</p>
              {user?.role === 'admin' ? (
                <Link to="/tournaments" className="inline-flex items-center gap-2 bg-purple-600 text-white font-mono text-xs px-4 py-2 rounded hover:bg-purple-500">
                  Create First Tournament
                </Link>
              ) : (
                <span className="text-xs text-gray-600 font-mono">Check back soon!</span>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map((tournament) => (
                <div key={tournament._id} className="rounded-xl overflow-hidden bg-gray-900 border border-gray-800 hover:border-cyan-400/40 transition-all flex flex-col group">
                  <div className="h-40 bg-gradient-to-r from-[#1b1e28] to-[#12141c] relative flex items-center justify-center p-6 border-b border-gray-800">
                    <span className="absolute top-3 left-3 bg-purple-900/60 border border-purple-500/40 text-purple-300 px-2.5 py-0.5 rounded-full text-xs font-mono">
                      {tournament.gameName}
                    </span>
                    <Trophy className="w-16 h-16 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-white mb-2 line-clamp-1">{tournament.name}</h3>
                      <p className="text-xs text-gray-400 mb-4 line-clamp-2 leading-relaxed">{tournament.description}</p>
                    </div>
                    
                    <div className="border-t border-gray-800/80 pt-4 mt-2">
                      <div className="grid grid-cols-2 gap-4 text-xs font-mono mb-4">
                        <div>
                          <p className="text-gray-500 uppercase">Prize Pool</p>
                          <p className="text-cyan-400 font-bold text-sm">{tournament.prizePool}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 uppercase">Entry Fee</p>
                          <p className="text-emerald-400 font-bold text-sm">
                            {tournament.entryFee === 0 ? 'FREE' : `$${tournament.entryFee}`}
                          </p>
                        </div>
                      </div>
                      <Link
                        to="/tournaments"
                        className="w-full text-center py-2.5 bg-gray-800 hover:bg-cyan-500 hover:text-black border border-gray-700 hover:border-cyan-400 rounded text-xs font-mono font-bold tracking-wider text-gray-300 transition-all block uppercase"
                      >
                        Details & Join
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Popular Games */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">POPULAR TITLES</h2>
          <p className="text-gray-400 text-sm mt-1">Host and join Tournaments across major titles</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularGames.map((game) => (
            <div key={game.name} className="relative rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500/40 transition-all group h-72">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url(${game.image})` }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              
              <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col justify-end">
                <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded self-start mb-2">
                  {game.genre}
                </span>
                <h3 className="text-white font-bold text-lg font-mono mb-1">{game.name}</h3>
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Target className="w-3.5 h-3.5" />
                  Format: {game.players}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
