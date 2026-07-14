import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Trophy, Users, Calendar, Plus, ShieldCheck, ArrowRight, RefreshCw, TrophyIcon } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [team, setTeam] = useState(null);
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      // 1. Fetch team
      const teamRes = await axios.get('/teams/myteam');
      if (teamRes.data.success) {
        setTeam(teamRes.data.team);
      }

      // 2. Fetch registered tournaments
      const tourRes = await axios.get('/tournaments/my-registrations');
      if (tourRes.data.success) {
        setTournaments(tourRes.data.tournaments);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#0a0b0d] flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-purple-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
        <p className="mt-4 text-xs font-mono text-cyan-400 uppercase tracking-widest animate-pulse">Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0b0d] min-h-screen text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Banner */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#111317] to-[#1d1f27] border border-gray-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_4px_25px_rgba(0,0,0,0.4)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.06),transparent_50%)] pointer-events-none"></div>
          
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <img
              src={user?.profilePicUrl}
              alt={user?.name}
              className="w-20 h-20 rounded-full border-2 border-cyan-400 object-cover shadow-[0_0_15px_rgba(0,240,255,0.2)]"
            />
            <div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{user?.name}</h1>
                <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${
                  user?.role === 'admin' 
                    ? 'bg-red-950/40 border-red-500/30 text-red-400' 
                    : 'bg-cyan-950/40 border-cyan-500/30 text-cyan-400'
                }`}>
                  {user?.role}
                </span>
              </div>
              <p className="text-gray-500 text-sm mt-1">{user?.email}</p>
              <p className="text-xs text-gray-600 font-mono mt-2">Member since: {new Date(user?.createdAt || Date.now()).toLocaleDateString()}</p>
            </div>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-1.5 font-mono text-xs text-gray-400 hover:text-white bg-gray-900 border border-gray-800 hover:border-gray-700 px-3 py-2 rounded-lg transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Registered Tournaments */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold font-mono tracking-wide uppercase">My Registered Tournaments</h2>
                <p className="text-xs text-gray-500">Upcoming esports battles for your team</p>
              </div>
              <span className="bg-cyan-950 text-cyan-400 text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-cyan-500/20">
                {tournaments.length} Active
              </span>
            </div>

            {tournaments.length === 0 ? (
              <div className="p-8 text-center rounded-xl bg-gray-900/30 border border-dashed border-gray-800 flex flex-col items-center justify-center">
                <Calendar className="w-10 h-10 text-gray-600 mb-3" />
                <p className="text-gray-400 text-sm mb-4">You have not registered for any tournaments.</p>
                {team ? (
                  <Link
                    to="/tournaments"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-mono text-xs px-4 py-2.5 rounded hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all font-bold uppercase tracking-wider"
                  >
                    Find Tournaments
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <p className="text-xs text-purple-400 font-mono">Create a team to unlock tournament registrations.</p>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tournaments.map((t) => (
                  <div key={t._id} className="p-5 rounded-xl bg-gray-900 border border-gray-800 flex flex-col justify-between hover:border-cyan-400/20 transition-all group">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono bg-purple-900/40 border border-purple-500/30 text-purple-300 px-2 py-0.5 rounded">
                          {t.gameName}
                        </span>
                        <span className="text-[11px] font-mono text-gray-500">
                          {new Date(t.tournamentDate).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="font-bold text-white mb-2 line-clamp-1 group-hover:text-cyan-400 transition-colors">{t.name}</h3>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">{t.description}</p>
                    </div>

                    <div className="border-t border-gray-800/80 pt-3 flex items-center justify-between text-xs font-mono">
                      <div>
                        <span className="text-gray-500 block uppercase text-[10px]">Prize Pool</span>
                        <span className="text-cyan-400 font-bold">{t.prizePool}</span>
                      </div>
                      <Link
                        to="/tournaments"
                        className="text-cyan-400 hover:underline flex items-center gap-0.5"
                      >
                        Details
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: My Team */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold font-mono tracking-wide uppercase">My Team</h2>
              <p className="text-xs text-gray-500">Roster and standings information</p>
            </div>

            {!team ? (
              <div className="p-8 text-center rounded-xl bg-gray-900/30 border border-dashed border-gray-800 flex flex-col items-center justify-center">
                <Users className="w-10 h-10 text-gray-600 mb-3" />
                <h3 className="text-white font-bold text-sm mb-2">No Active Team</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-5 px-4">
                  You need an esports team roster to participate in BattleHub tournaments. Set one up now!
                </p>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs px-4 py-2.5 rounded hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all font-bold uppercase tracking-wider"
                >
                  <Plus className="w-4 h-4" />
                  Create Team
                </Link>
              </div>
            ) : (
              <div className="rounded-xl overflow-hidden bg-gray-900 border border-gray-800 flex flex-col justify-between shadow-lg">
                {/* Header Banner */}
                <div className="p-5 bg-gradient-to-br from-[#12141c] to-[#1a1c24] border-b border-gray-800 flex items-center gap-4">
                  <img
                    src={team.teamLogoUrl}
                    alt={team.teamName}
                    className="w-14 h-14 rounded-lg border border-purple-500/30 object-cover"
                  />
                  <div className="truncate">
                    <h3 className="text-lg font-bold text-white truncate font-mono">{team.teamName}</h3>
                    <p className="text-xs text-purple-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Leader: {team.creator.name}
                    </p>
                  </div>
                </div>

                {/* Team Roster Stats */}
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-[#0c0d12] border border-gray-800/60 p-2.5 rounded-lg">
                      <span className="text-[10px] font-mono text-gray-500 block uppercase">Matches</span>
                      <span className="text-sm font-bold font-mono text-white">{team.matchesPlayed}</span>
                    </div>
                    <div className="bg-[#0c0d12] border border-gray-800/60 p-2.5 rounded-lg">
                      <span className="text-[10px] font-mono text-gray-500 block uppercase">Wins</span>
                      <span className="text-sm font-bold font-mono text-emerald-400">{team.wins}</span>
                    </div>
                    <div className="bg-[#0c0d12] border border-gray-800/60 p-2.5 rounded-lg">
                      <span className="text-[10px] font-mono text-gray-500 block uppercase">Points</span>
                      <span className="text-sm font-bold font-mono text-cyan-400">{team.points}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                      Roster ({team.members.length})
                    </h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {team.members.map((member) => (
                        <div key={member._id} className="flex items-center justify-between text-xs py-1 px-2 rounded bg-gray-950/40 border border-gray-900/60">
                          <div className="flex items-center gap-2">
                            <img
                              src={member.profilePicUrl}
                              alt={member.name}
                              className="w-5 h-5 rounded-full object-cover"
                            />
                            <span className="text-gray-300 font-medium truncate max-w-[120px]">{member.name}</span>
                          </div>
                          {member._id === team.creator._id && (
                            <span className="text-[9px] font-mono text-purple-400 bg-purple-950/40 border border-purple-500/20 px-1.5 rounded">Leader</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 bg-gray-950/60 border-t border-gray-800 text-center">
                  <Link
                    to="/team"
                    className="text-xs font-mono text-purple-400 hover:text-purple-300 hover:underline flex items-center justify-center gap-1 uppercase tracking-wider font-bold"
                  >
                    Manage Team
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
