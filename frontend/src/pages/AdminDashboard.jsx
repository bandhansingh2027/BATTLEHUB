import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, Trophy, Shield, Trash2, ShieldAlert, Award, Star, CheckCircle, AlertCircle, Edit2, X, Play } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users'); // 'users' | 'teams' | 'tournaments'
  const [users, setUsers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Feedback notifications
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Editing Team stats state
  const [editingTeamId, setEditingTeamId] = useState(null);
  const [teamStats, setTeamStats] = useState({
    matchesPlayed: 0,
    wins: 0,
    points: 0,
  });

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [usersRes, teamsRes, toursRes] = await Promise.all([
        axios.get('/admin/users'),
        axios.get('/admin/teams'),
        axios.get('/admin/tournaments'),
      ]);

      if (usersRes.data.success) setUsers(usersRes.data.users);
      if (teamsRes.data.success) setTeams(teamsRes.data.teams);
      if (toursRes.data.success) setTournaments(toursRes.data.tournaments);
    } catch (error) {
      console.error('Error fetching admin dashboard data:', error);
      setErrorMsg('Failed to load administrative rosters.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  // Delete User Mod
  const handleDeleteUser = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete user "${name}"? This deletes their teams and tournament participations.`)) return;
    try {
      const response = await axios.delete(`/admin/users/${id}`);
      if (response.data.success) {
        setSuccessMsg(`User "${name}" deleted successfully.`);
        fetchAdminData();
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to delete user');
      setTimeout(() => setErrorMsg(''), 4000);
    }
  };

  // Delete Team Mod
  const handleDeleteTeam = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete team "${name}"?`)) return;
    try {
      const response = await axios.delete(`/teams/${id}`);
      if (response.data.success) {
        setSuccessMsg(`Team "${name}" deleted successfully.`);
        fetchAdminData();
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to delete team');
      setTimeout(() => setErrorMsg(''), 4000);
    }
  };

  // Open Stat Editor for Team
  const startEditTeamStats = (team) => {
    setEditingTeamId(team._id);
    setTeamStats({
      matchesPlayed: team.matchesPlayed,
      wins: team.wins,
      points: team.points,
    });
  };

  // Update Team stats on Server
  const handleSaveTeamStats = async (teamId) => {
    try {
      const response = await axios.put(`/teams/${teamId}`, teamStats);
      if (response.data.success) {
        setSuccessMsg('Team standings updated successfully.');
        setEditingTeamId(null);
        fetchAdminData();
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to update team statistics');
      setTimeout(() => setErrorMsg(''), 4000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#0a0b0d] flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-purple-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
        <p className="mt-4 text-xs font-mono text-cyan-400 uppercase tracking-widest animate-pulse">Entering Admin Panel...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0b0d] min-h-screen text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-gray-800 pb-6">
          <div className="p-2.5 bg-red-950/40 border border-red-500/30 text-red-400 rounded-xl">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight uppercase">Admin Panel</h1>
            <p className="text-gray-500 text-sm mt-0.5">Control registrations, moderates users, and adjust team scores</p>
          </div>
        </div>

        {/* Success/Error Alerts */}
        {errorMsg && (
          <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/30 text-red-400 p-4 rounded-lg text-sm font-mono">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{errorMsg}</p>
          </div>
        )}

        {successMsg && (
          <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg text-sm font-mono">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <p>{successMsg}</p>
          </div>
        )}

        {/* Stats Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Total Users</span>
              <p className="text-3xl font-bold font-mono mt-1 text-white">{users.length}</p>
            </div>
            <Users className="w-8 h-8 text-cyan-400" />
          </div>

          <div className="p-5 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Total Teams</span>
              <p className="text-3xl font-bold font-mono mt-1 text-purple-400">{teams.length}</p>
            </div>
            <Shield className="w-8 h-8 text-purple-400" />
          </div>

          <div className="p-5 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Active Events</span>
              <p className="text-3xl font-bold font-mono mt-1 text-emerald-450">{tournaments.length}</p>
            </div>
            <Trophy className="w-8 h-8 text-emerald-400" />
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-gray-800 space-x-4 font-mono text-sm">
          <button
            onClick={() => setActiveTab('users')}
            className={`py-3 px-4 border-b-2 transition-colors ${
              activeTab === 'users' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Users ({users.length})
          </button>
          <button
            onClick={() => setActiveTab('teams')}
            className={`py-3 px-4 border-b-2 transition-colors ${
              activeTab === 'teams' ? 'border-purple-400 text-purple-400' : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Teams ({teams.length})
          </button>
          <button
            onClick={() => setActiveTab('tournaments')}
            className={`py-3 px-4 border-b-2 transition-colors ${
              activeTab === 'tournaments' ? 'border-emerald-400 text-emerald-400' : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Tournaments ({tournaments.length})
          </button>
        </div>

        {/* Tab Contents */}
        <div className="bg-[#111317] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
          
          {/* USERS TAB */}
          {activeTab === 'users' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-800 font-mono text-xs text-gray-500 uppercase">
                    <th className="py-4 px-6">Avatar</th>
                    <th className="py-4 px-6">Name</th>
                    <th className="py-4 px-6">Email</th>
                    <th className="py-4 px-6">Role</th>
                    <th className="py-4 px-6">Registered At</th>
                    <th className="py-4 px-6 text-right pr-8">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/40 text-sm">
                  {users.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-900/30 transition-colors">
                      <td className="py-4 px-6">
                        <img
                          src={u.profilePicUrl}
                          alt={u.name}
                          className="w-8 h-8 rounded-full object-cover border border-gray-800"
                        />
                      </td>
                      <td className="py-4 px-6 text-white font-medium">{u.name}</td>
                      <td className="py-4 px-6 text-gray-450">{u.email}</td>
                      <td className="py-4 px-6">
                        <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                          u.role === 'admin' 
                            ? 'bg-red-950/40 border-red-500/30 text-red-400' 
                            : 'bg-cyan-950/40 border-cyan-500/30 text-cyan-400'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-500 font-mono text-xs">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6 text-right pr-8">
                        <button
                          onClick={() => handleDeleteUser(u._id, u.name)}
                          className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors"
                          title="Delete User"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TEAMS TAB */}
          {activeTab === 'teams' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-800 font-mono text-xs text-gray-500 uppercase">
                    <th className="py-4 px-6">Logo</th>
                    <th className="py-4 px-6">Team Name</th>
                    <th className="py-4 px-6">Leader</th>
                    <th className="py-4 px-6 text-center">Roster Size</th>
                    <th className="py-4 px-6 text-center">Matches</th>
                    <th className="py-4 px-6 text-center">Wins</th>
                    <th className="py-4 px-6 text-center">Points</th>
                    <th className="py-4 px-6 text-right pr-8">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/40 text-sm">
                  {teams.map((t) => (
                    <tr key={t._id} className="hover:bg-gray-900/30 transition-colors">
                      <td className="py-4 px-6">
                        <img
                          src={t.teamLogoUrl}
                          alt={t.teamName}
                          className="w-8 h-8 rounded object-cover border border-gray-800"
                        />
                      </td>
                      <td className="py-4 px-6 text-white font-mono font-bold">{t.teamName}</td>
                      <td className="py-4 px-6 text-gray-400">{t.creator?.name || 'Unknown'}</td>
                      <td className="py-4 px-6 text-center font-mono">{t.members?.length || 0}</td>
                      
                      {/* STATS DISPLAYER OR EDITORS */}
                      {editingTeamId === t._id ? (
                        <>
                          <td className="py-2 px-2 text-center">
                            <input
                              type="number"
                              value={teamStats.matchesPlayed}
                              onChange={(e) => setTeamStats({ ...teamStats, matchesPlayed: Number(e.target.value) })}
                              className="w-16 bg-gray-950 border border-gray-700 text-center rounded py-1 text-sm font-mono text-white outline-none"
                            />
                          </td>
                          <td className="py-2 px-2 text-center">
                            <input
                              type="number"
                              value={teamStats.wins}
                              onChange={(e) => setTeamStats({ ...teamStats, wins: Number(e.target.value) })}
                              className="w-16 bg-gray-950 border border-gray-700 text-center rounded py-1 text-sm font-mono text-white outline-none"
                            />
                          </td>
                          <td className="py-2 px-2 text-center">
                            <input
                              type="number"
                              value={teamStats.points}
                              onChange={(e) => setTeamStats({ ...teamStats, points: Number(e.target.value) })}
                              className="w-20 bg-gray-950 border border-gray-700 text-center rounded py-1 text-sm font-mono text-cyan-400 outline-none font-bold"
                            />
                          </td>
                          <td className="py-2 px-6 text-right pr-8 flex items-center justify-end gap-1.5 h-full">
                            <button
                              onClick={() => handleSaveTeamStats(t._id)}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-black font-mono text-[10px] font-bold rounded uppercase"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingTeamId(null)}
                              className="p-1 text-gray-400 hover:text-white"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="py-4 px-6 text-center font-mono">{t.matchesPlayed}</td>
                          <td className="py-4 px-6 text-center font-mono text-emerald-400">{t.wins}</td>
                          <td className="py-4 px-6 text-center font-mono text-cyan-400 font-bold">{t.points}</td>
                          <td className="py-4 px-6 text-right pr-8">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => startEditTeamStats(t)}
                                className="p-1.5 text-gray-500 hover:text-cyan-400 hover:bg-cyan-950/20 rounded transition-colors"
                                title="Edit Stats"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteTeam(t._id, t.teamName)}
                                className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors"
                                title="Delete Team"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TOURNAMENTS TAB */}
          {activeTab === 'tournaments' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-800 font-mono text-xs text-gray-500 uppercase">
                    <th className="py-4 px-6">Event Name</th>
                    <th className="py-4 px-6">Game</th>
                    <th className="py-4 px-6">Prize Pool</th>
                    <th className="py-4 px-6">Date</th>
                    <th className="py-4 px-6">Entry Fee</th>
                    <th className="py-4 px-6 text-center">Registered Teams</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/40 text-sm">
                  {tournaments.map((t) => (
                    <tr key={t._id} className="hover:bg-gray-900/30 transition-colors">
                      <td className="py-4 px-6 text-white font-medium">{t.name}</td>
                      <td className="py-4 px-6">
                        <span className="text-[10px] font-mono bg-purple-900/40 border border-purple-500/20 text-purple-300 px-2 py-0.5 rounded">
                          {t.gameName}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-cyan-400 font-mono font-bold">{t.prizePool}</td>
                      <td className="py-4 px-6 text-gray-400 font-mono text-xs">
                        {new Date(t.tournamentDate).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6 text-emerald-450 font-mono">
                        {t.entryFee === 0 ? 'FREE' : `$${t.entryFee}`}
                      </td>
                      <td className="py-4 px-6 text-center font-mono text-purple-300">
                        {t.registeredTeams?.length || 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
