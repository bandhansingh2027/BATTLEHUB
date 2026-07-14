import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Trophy, Shield, Users, Award, TrendingUp } from 'lucide-react';

const Leaderboard = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await axios.get('/teams');
        if (response.data.success) {
          setTeams(response.data.teams);
        }
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#0a0b0d] flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-purple-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
        <p className="mt-4 text-xs font-mono text-cyan-400 uppercase tracking-widest animate-pulse">Loading Rankings...</p>
      </div>
    );
  }

  // Extract top 3 teams for the podium
  const topThree = teams.slice(0, 3);
  const remainingTeams = teams.slice(3);

  const getPodiumColor = (index) => {
    if (index === 0) return 'from-yellow-400/20 to-yellow-600/10 border-yellow-500/40 text-yellow-400'; // Gold
    if (index === 1) return 'from-slate-350/20 to-slate-500/10 border-slate-400/40 text-slate-350';   // Silver
    return 'from-amber-750/20 to-amber-900/10 border-amber-800/40 text-amber-600'; // Bronze
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-450 fill-yellow-500/20" />;
    if (rank === 2) return <Trophy className="w-5 h-5 text-slate-400 fill-slate-400/20" />;
    if (rank === 3) return <Trophy className="w-5 h-5 text-amber-650 fill-amber-700/20" />;
    return <span className="text-gray-500 font-mono text-sm pl-1.5">{rank}</span>;
  };

  return (
    <div className="bg-[#0a0b0d] min-h-screen text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-950/40 border border-purple-500/30 text-purple-400 rounded-full text-xs font-mono uppercase tracking-widest">
            <TrendingUp className="w-3.5 h-3.5" />
            Global Standings
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">LEADERBOARD</h1>
          <p className="text-gray-500 text-sm max-w-md mx-auto">Track team performances based on registered event victories and points</p>
        </div>

        {teams.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-800 rounded-xl bg-gray-900/10 max-w-xl mx-auto">
            <Award className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <h3 className="text-gray-400 font-bold mb-2">Leaderboard Empty</h3>
            <p className="text-gray-600 text-xs">Create teams and participate in tournaments to gain points.</p>
          </div>
        ) : (
          <>
            {/* Podium for Top 3 (on Larger Screens) */}
            {topThree.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-end max-w-4xl mx-auto pt-6">
                
                {/* 2nd Place */}
                {topThree[1] && (
                  <div className="order-2 sm:order-1 flex flex-col items-center">
                    <div className={`w-full p-5 rounded-2xl bg-gradient-to-t border text-center relative ${getPodiumColor(1)} shadow-lg`}>
                      <span className="absolute top-3 right-3 font-mono font-bold text-xs uppercase tracking-widest text-slate-400">#2 Silver</span>
                      <img
                        src={topThree[1].teamLogoUrl}
                        alt={topThree[1].teamName}
                        className="w-16 h-16 rounded-xl border border-slate-500/20 mx-auto object-cover mb-4"
                      />
                      <h3 className="font-bold text-base text-white truncate font-mono">{topThree[1].teamName}</h3>
                      <p className="text-xs text-gray-500 mt-1">Leader: {topThree[1].creator.name}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mt-4 border-t border-gray-800/80 pt-4 text-xs font-mono">
                        <div>
                          <p className="text-gray-500">Wins</p>
                          <p className="text-white font-bold">{topThree[1].wins}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Points</p>
                          <p className="text-cyan-400 font-bold">{topThree[1].points}</p>
                        </div>
                      </div>
                    </div>
                    <div className="h-8 bg-slate-800/20 border-x border-b border-slate-800/40 w-11/12 rounded-b-xl flex items-center justify-center text-xs text-slate-400 font-mono">
                      SILVER BRACKET
                    </div>
                  </div>
                )}

                {/* 1st Place */}
                {topThree[0] && (
                  <div className="order-1 sm:order-2 flex flex-col items-center">
                    <div className="absolute -top-3 z-10 p-1 bg-yellow-500 rounded-full animate-bounce shadow-md">
                      <Trophy className="w-5 h-5 text-black fill-black" />
                    </div>
                    <div className={`w-full p-6 sm:p-8 rounded-2xl bg-gradient-to-t border text-center relative ${getPodiumColor(0)} shadow-2xl scale-105 sm:scale-110`}>
                      <span className="absolute top-3 right-3 font-mono font-bold text-xs uppercase tracking-widest text-yellow-400">#1 Gold</span>
                      <img
                        src={topThree[0].teamLogoUrl}
                        alt={topThree[0].teamName}
                        className="w-20 h-20 rounded-xl border border-yellow-500/20 mx-auto object-cover mb-4 shadow-[0_0_15px_rgba(234,179,8,0.2)]"
                      />
                      <h3 className="font-bold text-lg text-white truncate font-mono">{topThree[0].teamName}</h3>
                      <p className="text-xs text-gray-500 mt-1">Leader: {topThree[0].creator.name}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mt-4 border-t border-gray-850 pt-4 text-xs font-mono">
                        <div>
                          <p className="text-gray-500">Wins</p>
                          <p className="text-white font-bold">{topThree[0].wins}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Points</p>
                          <p className="text-cyan-450 font-bold text-sm">{topThree[0].points}</p>
                        </div>
                      </div>
                    </div>
                    <div className="h-10 bg-yellow-950/20 border-x border-b border-yellow-500/20 w-11/12 rounded-b-xl flex items-center justify-center text-xs text-yellow-450 font-mono font-bold">
                      CHAMPIONS
                    </div>
                  </div>
                )}

                {/* 3rd Place */}
                {topThree[2] && (
                  <div className="order-3 flex flex-col items-center">
                    <div className={`w-full p-5 rounded-2xl bg-gradient-to-t border text-center relative ${getPodiumColor(2)} shadow-lg`}>
                      <span className="absolute top-3 right-3 font-mono font-bold text-xs uppercase tracking-widest text-amber-600">#3 Bronze</span>
                      <img
                        src={topThree[2].teamLogoUrl}
                        alt={topThree[2].teamName}
                        className="w-16 h-16 rounded-xl border border-amber-550/20 mx-auto object-cover mb-4"
                      />
                      <h3 className="font-bold text-base text-white truncate font-mono">{topThree[2].teamName}</h3>
                      <p className="text-xs text-gray-500 mt-1">Leader: {topThree[2].creator.name}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mt-4 border-t border-gray-800/80 pt-4 text-xs font-mono">
                        <div>
                          <p className="text-gray-500">Wins</p>
                          <p className="text-white font-bold">{topThree[2].wins}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Points</p>
                          <p className="text-cyan-400 font-bold">{topThree[2].points}</p>
                        </div>
                      </div>
                    </div>
                    <div className="h-8 bg-amber-950/20 border-x border-b border-amber-800/20 w-11/12 rounded-b-xl flex items-center justify-center text-xs text-amber-600 font-mono">
                      BRONZE BRACKET
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* Complete rankings table */}
            <div className="bg-[#111317] border border-gray-800 rounded-xl overflow-hidden shadow-lg mt-8">
              <div className="p-4 bg-gray-900 border-b border-gray-800">
                <h2 className="font-mono text-sm font-bold tracking-wider uppercase text-gray-400">Complete Leaderboard Standings</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-800 font-mono text-xs text-gray-500 uppercase">
                      <th className="py-4 px-6 text-center w-20">Rank</th>
                      <th className="py-4 px-6">Team Details</th>
                      <th className="py-4 px-6">Creator</th>
                      <th className="py-4 px-6 text-center">Matches</th>
                      <th className="py-4 px-6 text-center">Wins</th>
                      <th className="py-4 px-6 text-right pr-8">Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/40 text-sm font-medium">
                    {teams.map((t, idx) => (
                      <tr key={t._id} className="hover:bg-gray-900/30 transition-colors">
                        <td className="py-4 px-6 text-center">
                          <div className="flex items-center justify-center">
                            {getRankBadge(idx + 1)}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <img
                              src={t.teamLogoUrl}
                              alt={t.teamName}
                              className="w-9 h-9 rounded border border-gray-850 object-cover"
                            />
                            <div>
                              <p className="text-white font-mono">{t.teamName}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-gray-400">
                          {t.creator.name}
                        </td>
                        <td className="py-4 px-6 text-center font-mono font-normal">
                          {t.matchesPlayed}
                        </td>
                        <td className="py-4 px-6 text-center font-mono font-normal text-emerald-450">
                          {t.wins}
                        </td>
                        <td className="py-4 px-6 text-right pr-8 font-mono text-cyan-400 text-base font-bold">
                          {t.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Leaderboard;
