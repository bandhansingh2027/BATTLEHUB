import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Users, Plus, Shield, ShieldAlert, Edit2, Trash2, Mail, CheckCircle, AlertCircle, X } from 'lucide-react';

const TeamPage = () => {
  const { user } = useAuth();
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form states
  const [teamName, setTeamName] = useState('');
  const [teamLogoUrl, setTeamLogoUrl] = useState('');
  const [memberEmails, setMemberEmails] = useState(''); // Comma-separated list for simplicity
  
  // Feedback
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  // Edit Mode state
  const [isEditing, setIsEditing] = useState(false);

  const fetchTeam = async () => {
    try {
      const response = await axios.get('/teams/myteam');
      if (response.data.success && response.data.team) {
        const myTeam = response.data.team;
        setTeam(myTeam);
        setTeamName(myTeam.teamName);
        setTeamLogoUrl(myTeam.teamLogoUrl);
        // Exclude the leader email from roster inputs
        const emails = myTeam.members
          .filter(member => member.email !== myTeam.creator.email)
          .map(member => member.email)
          .join(', ');
        setMemberEmails(emails);
      } else {
        setTeam(null);
      }
    } catch (error) {
      console.error('Error fetching team details:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!teamName.trim()) {
      setErrorMsg('Please enter a team name');
      return;
    }

    setActionLoading(true);
    try {
      // Split and clean emails
      const emailsArray = memberEmails
        .split(',')
        .map(email => email.trim())
        .filter(email => email.length > 0);

      const response = await axios.post('/teams', {
        teamName: teamName.trim(),
        teamLogoUrl: teamLogoUrl.trim() || undefined,
        memberEmails: emailsArray,
      });

      if (response.data.success) {
        setSuccessMsg('Team created successfully!');
        setTeam(response.data.team);
        setIsEditing(false);
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to create team');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateTeam = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!teamName.trim()) {
      setErrorMsg('Team name cannot be empty');
      return;
    }

    setActionLoading(true);
    try {
      // Split and clean emails
      const emailsArray = memberEmails
        .split(',')
        .map(email => email.trim())
        .filter(email => email.length > 0);

      const response = await axios.put(`/teams/${team._id}`, {
        teamName: teamName.trim(),
        teamLogoUrl: teamLogoUrl.trim(),
        memberEmails: emailsArray,
      });

      if (response.data.success) {
        setSuccessMsg('Team details updated!');
        setTeam(response.data.team);
        setIsEditing(false);
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to update team details');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteTeam = async () => {
    if (!window.confirm('WARNING: Are you sure you want to disband and delete your team? This cannot be undone.')) return;
    
    setActionLoading(true);
    setErrorMsg('');
    try {
      const response = await axios.delete(`/teams/${team._id}`);
      if (response.data.success) {
        setTeam(null);
        setTeamName('');
        setTeamLogoUrl('');
        setMemberEmails('');
        setSuccessMsg('Team deleted successfully.');
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to delete team');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#0a0b0d] flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-purple-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
        <p className="mt-4 text-xs font-mono text-cyan-400 uppercase tracking-widest animate-pulse">Loading Team Setup...</p>
      </div>
    );
  }

  const isCreator = team && team.creator._id.toString() === user?._id.toString();

  return (
    <div className="bg-[#0a0b0d] min-h-screen text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">TEAM ROSTER</h1>
          <p className="text-gray-500 text-sm mt-1">
            {!team 
              ? 'Form a new squad to enter competitive brackets' 
              : `Manage and inspect team specifications for "${team.teamName}"`}
          </p>
        </div>

        {/* Success/Error Alerts */}
        {errorMsg && (
          <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/30 text-red-400 p-4 rounded-lg text-sm animate-pulse">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{errorMsg}</p>
          </div>
        )}

        {successMsg && (
          <div className="flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg text-sm">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <p>{successMsg}</p>
          </div>
        )}

        {/* TEAM NOT FOUND (Form to Create Team) */}
        {!team && (
          <div className="bg-[#111317] border border-gray-800 rounded-xl p-6 sm:p-8 shadow-lg">
            <h2 className="text-xl font-bold font-mono tracking-wide uppercase mb-6 flex items-center gap-2 text-cyan-400">
              <Users className="w-5 h-5" />
              Establish Your Esports Team
            </h2>

            <form onSubmit={handleCreateTeam} className="space-y-5">
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Team Name *
                </label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g. Sentinels, Team Liquid"
                  className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2.5 px-4 text-white text-sm outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Team Logo URL (Optional)
                </label>
                <input
                  type="url"
                  value={teamLogoUrl}
                  onChange={(e) => setTeamLogoUrl(e.target.value)}
                  placeholder="https://example.com/logo.jpg"
                  className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2.5 px-4 text-white text-sm outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Invite Member Emails (Optional)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={memberEmails}
                    onChange={(e) => setMemberEmails(e.target.value)}
                    placeholder="teammate1@gg.com, teammate2@gg.com"
                    className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder:text-gray-600"
                  />
                </div>
                <p className="text-[10px] text-gray-500 mt-1.5 font-mono">
                  Separate multiple emails with commas. Registered accounts under these emails will be auto-joined.
                </p>
              </div>

              <button
                type="submit"
                disabled={actionLoading}
                className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-mono font-bold tracking-wider py-3 rounded-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all uppercase text-sm mt-6"
              >
                {actionLoading ? 'Creating Team...' : 'Create Team'}
              </button>
            </form>
          </div>
        )}

        {/* TEAM EXISTS & NOT EDITING */}
        {team && !isEditing && (
          <div className="space-y-6">
            
            {/* Team Summary Card */}
            <div className="bg-[#111317] border border-gray-800 rounded-xl overflow-hidden shadow-lg">
              
              {/* Header */}
              <div className="p-6 bg-gradient-to-br from-[#13151c] to-[#1a1d26] border-b border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  <img
                    src={team.teamLogoUrl}
                    alt={team.teamName}
                    className="w-16 h-16 rounded-xl border border-purple-500/20 object-cover shadow-md"
                  />
                  <div>
                    <h2 className="text-2xl font-bold font-mono text-white tracking-wide">{team.teamName}</h2>
                    <p className="text-xs text-purple-400 flex items-center gap-1 mt-1 justify-center sm:justify-start">
                      <Shield className="w-3.5 h-3.5" />
                      Leader: {team.creator.name}
                    </p>
                  </div>
                </div>

                {isCreator && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-1 font-mono text-xs text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 px-3.5 py-2 rounded hover:bg-cyan-900/40 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Edit Details
                    </button>
                    <button
                      onClick={handleDeleteTeam}
                      disabled={actionLoading}
                      className="flex items-center gap-1 font-mono text-xs text-red-400 bg-red-950/40 border border-red-500/30 px-3.5 py-2 rounded hover:bg-red-900/40 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Disband
                    </button>
                  </div>
                )}
              </div>

              {/* Grid Content */}
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
                
                {/* Standings */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold font-mono uppercase text-gray-400 tracking-wider">
                    Standing Stats
                  </h3>
                  <div className="grid grid-cols-3 gap-3 text-center font-mono">
                    <div className="p-3 bg-[#0c0d12] border border-gray-800 rounded-lg">
                      <span className="text-[10px] text-gray-500 block uppercase">Matches</span>
                      <span className="text-lg font-bold text-white">{team.matchesPlayed}</span>
                    </div>
                    <div className="p-3 bg-[#0c0d12] border border-gray-800 rounded-lg">
                      <span className="text-[10px] text-gray-500 block uppercase">Wins</span>
                      <span className="text-lg font-bold text-emerald-400">{team.wins}</span>
                    </div>
                    <div className="p-3 bg-[#0c0d12] border border-gray-800 rounded-lg">
                      <span className="text-[10px] text-gray-500 block uppercase">Points</span>
                      <span className="text-lg font-bold text-cyan-400">{team.points}</span>
                    </div>
                  </div>
                </div>

                {/* Members List */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold font-mono uppercase text-gray-400 tracking-wider">
                    Active Roster ({team.members.length})
                  </h3>
                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                    {team.members.map((member) => (
                      <div key={member._id} className="flex items-center justify-between p-2 rounded bg-gray-950/40 border border-gray-900">
                        <div className="flex items-center gap-2">
                          <img
                            src={member.profilePicUrl}
                            alt={member.name}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <span className="text-sm text-gray-300 font-medium">{member.name}</span>
                        </div>
                        {member._id === team.creator._id ? (
                          <span className="text-[9px] font-mono text-purple-400 bg-purple-950/40 border border-purple-500/20 px-2 py-0.5 rounded">Leader</span>
                        ) : (
                          <span className="text-[9px] font-mono text-gray-500">Member</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* TEAM EXISTS & EDITING FORM */}
        {team && isEditing && (
          <div className="bg-[#111317] border border-gray-800 rounded-xl p-6 sm:p-8 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold font-mono tracking-wide uppercase flex items-center gap-2 text-cyan-400">
                <Edit2 className="w-5 h-5" />
                Modify Team Specifications
              </h2>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateTeam} className="space-y-5">
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Team Name
                </label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2.5 px-4 text-white text-sm outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Team Logo URL
                </label>
                <input
                  type="url"
                  value={teamLogoUrl}
                  onChange={(e) => setTeamLogoUrl(e.target.value)}
                  className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2.5 px-4 text-white text-sm outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                  Edit Roster Emails (Comma Separated)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={memberEmails}
                    onChange={(e) => setMemberEmails(e.target.value)}
                    className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-all"
                  />
                </div>
                <p className="text-[10px] text-gray-500 mt-1.5 font-mono">
                  List other players' emails. Do not include your own email ({user?.email}).
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 font-mono font-bold tracking-wider py-2.5 rounded-lg uppercase text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-mono font-bold tracking-wider py-2.5 rounded-lg hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all uppercase text-sm"
                >
                  {actionLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default TeamPage;
