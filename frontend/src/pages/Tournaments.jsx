import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Search, Plus, Calendar, Trophy, DollarSign, Edit2, Trash2, X, Users, AlertCircle, Info } from 'lucide-react';

const Tournaments = () => {
  const { user } = useAuth();
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Roster status
  const [myTeam, setMyTeam] = useState(null);

  // Modal controls
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('add'); // 'add' | 'edit'
  const [activeTournamentId, setActiveTournamentId] = useState(null);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    gameName: '',
    prizePool: '',
    tournamentDate: '',
    entryFee: 0,
    description: '',
  });

  // Registration feedback
  const [feedbackMsg, setFeedbackMsg] = useState({ type: '', text: '' });

  const fetchTournaments = async (query = '') => {
    try {
      const endpoint = query ? `/tournaments?search=${encodeURIComponent(query)}` : '/tournaments';
      const response = await axios.get(endpoint);
      if (response.data.success) {
        setTournaments(response.data.tournaments);
      }
    } catch (error) {
      console.error('Error fetching tournaments:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyTeam = async () => {
    if (!user) return;
    try {
      const response = await axios.get('/teams/myteam');
      if (response.data.success) {
        setMyTeam(response.data.team);
      }
    } catch (error) {
      console.error('Error fetching team:', error);
    }
  };

  useEffect(() => {
    fetchTournaments();
    fetchMyTeam();
  }, [user]);

  // Handle Search Input Change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    fetchTournaments(e.target.value);
  };

  // Open Add/Edit Modal
  const openModal = (type, tournament = null) => {
    setFormError('');
    setModalType(type);
    if (type === 'edit' && tournament) {
      setActiveTournamentId(tournament._id);
      // Format date to YYYY-MM-DD for date input
      const dateObj = new Date(tournament.tournamentDate);
      const formattedDate = dateObj.toISOString().split('T')[0];
      setFormData({
        name: tournament.name,
        gameName: tournament.gameName,
        prizePool: tournament.prizePool,
        tournamentDate: formattedDate,
        entryFee: tournament.entryFee,
        description: tournament.description,
      });
    } else {
      setActiveTournamentId(null);
      setFormData({
        name: '',
        gameName: '',
        prizePool: '',
        tournamentDate: '',
        entryFee: 0,
        description: '',
      });
    }
    setIsModalOpen(true);
  };

  // Handle Form Change
  const handleFormChange = (e) => {
    const value = e.target.name === 'entryFee' ? Number(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  // Submit Add or Edit Form
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const { name, gameName, prizePool, tournamentDate, description } = formData;
    if (!name || !gameName || !prizePool || !tournamentDate || !description) {
      setFormError('Please fill in all fields');
      return;
    }

    try {
      let response;
      if (modalType === 'add') {
        response = await axios.post('/tournaments', formData);
      } else {
        response = await axios.put(`/tournaments/${activeTournamentId}`, formData);
      }

      if (response.data.success) {
        setIsModalOpen(false);
        fetchTournaments(searchQuery);
        setFeedbackMsg({
          type: 'success',
          text: `Tournament successfully ${modalType === 'add' ? 'created' : 'updated'}!`,
        });
        setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 4000);
      }
    } catch (error) {
      setFormError(error.response?.data?.message || 'Something went wrong');
    }
  };

  // Delete Tournament
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this tournament?')) return;
    try {
      const response = await axios.delete(`/tournaments/${id}`);
      if (response.data.success) {
        fetchTournaments(searchQuery);
        setFeedbackMsg({ type: 'success', text: 'Tournament deleted successfully' });
        setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 4000);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete tournament');
    }
  };

  // Register User's Team for Tournament
  const handleRegister = async (tournamentId, tournamentName) => {
    if (!user) {
      setFeedbackMsg({ type: 'error', text: 'Please login to register for tournaments.' });
      setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 4000);
      return;
    }

    if (!myTeam) {
      setFeedbackMsg({
        type: 'error',
        text: 'You do not have a team. Please create a team first before registering!',
      });
      setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 5000);
      return;
    }

    // Check if user is the creator of the team
    if (myTeam.creator._id.toString() !== user._id.toString()) {
      setFeedbackMsg({
        type: 'error',
        text: 'Only Team Creators can register their team for tournaments.',
      });
      setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 5000);
      return;
    }

    if (window.confirm(`Register your team "${myTeam.teamName}" for ${tournamentName}?`)) {
      try {
        const response = await axios.post(`/tournaments/${tournamentId}/register`);
        if (response.data.success) {
          fetchTournaments(searchQuery);
          setFeedbackMsg({
            type: 'success',
            text: `Successfully registered team "${myTeam.teamName}"!`,
          });
          setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 5000);
        }
      } catch (error) {
        setFeedbackMsg({
          type: 'error',
          text: error.response?.data?.message || 'Registration failed',
        });
        setTimeout(() => setFeedbackMsg({ type: '', text: '' }), 5000);
      }
    }
  };

  return (
    <div className="bg-[#0a0b0d] min-h-screen text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Title & Admin Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">TOURNAMENT BOARD</h1>
            <p className="text-gray-500 text-sm mt-1">Explore events, register your roster, and win prizes</p>
          </div>

          {user?.role === 'admin' && (
            <button
              onClick={() => openModal('add')}
              className="flex items-center justify-center gap-1.5 font-mono text-xs bg-purple-600 hover:bg-purple-500 text-white font-bold px-4 py-3 rounded-lg hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all uppercase tracking-wider self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              Add Tournament
            </button>
          )}
        </div>

        {/* Live Search Bar */}
        <div className="relative max-w-md w-full">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 pointer-events-none">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search tournament name or game..."
            className="w-full bg-[#111317] border border-gray-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder:text-gray-600"
          />
        </div>

        {/* Global Feedback Banner */}
        {feedbackMsg.text && (
          <div className={`flex items-center gap-2 p-4 rounded-lg text-sm border font-mono animate-pulse ${
            feedbackMsg.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400'
              : 'bg-red-950/40 border-red-500/30 text-red-400'
          }`}>
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{feedbackMsg.text}</p>
          </div>
        )}

        {/* Grid display */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-purple-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
          </div>
        ) : tournaments.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-800 rounded-xl bg-gray-900/10">
            <Trophy className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <h3 className="text-gray-400 font-bold mb-2">No Tournaments Found</h3>
            <p className="text-gray-600 text-xs">Try searching for something else or create a new tournament.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tournaments.map((t) => {
              const isRegistered = myTeam && t.registeredTeams?.some(team => team._id.toString() === myTeam._id.toString());
              
              return (
                <div key={t._id} className="rounded-xl overflow-hidden bg-gray-900 border border-gray-800 hover:border-purple-500/30 transition-all flex flex-col group relative">
                  
                  {/* Card Header */}
                  <div className="p-5 bg-gradient-to-r from-[#14161f] to-[#121319] border-b border-gray-800 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase bg-cyan-950 border border-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">
                        {t.gameName}
                      </span>
                      <h3 className="font-bold text-lg mt-2 text-white line-clamp-1 group-hover:text-cyan-400 transition-colors">
                        {t.name}
                      </h3>
                    </div>

                    {/* Admin Actions */}
                    {user?.role === 'admin' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openModal('edit', t)}
                          className="p-1.5 text-gray-400 hover:text-cyan-400 hover:bg-cyan-950/20 rounded transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(t._id)}
                          className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-950/20 rounded transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                        {t.description}
                      </p>

                      <div className="space-y-2 border-t border-gray-800/80 pt-4 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> Date:
                          </span>
                          <span className="text-gray-300 font-bold">{new Date(t.tournamentDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-500 flex items-center gap-1">
                            <Trophy className="w-3.5 h-3.5" /> Prize Pool:
                          </span>
                          <span className="text-cyan-400 font-bold">{t.prizePool}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-500 flex items-center gap-1">
                            <DollarSign className="w-3.5 h-3.5" /> Entry Fee:
                          </span>
                          <span className="text-emerald-400 font-bold">{t.entryFee === 0 ? 'FREE' : `$${t.entryFee}`}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-500 flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" /> Enrolled:
                          </span>
                          <span className="text-purple-400 font-bold">{t.registeredTeams?.length || 0} Teams</span>
                        </div>
                      </div>
                    </div>

                    {/* Action button */}
                    <div className="mt-6 pt-2 border-t border-gray-850">
                      {isRegistered ? (
                        <div className="w-full text-center py-2 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 rounded text-xs font-mono font-bold uppercase select-none flex items-center justify-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          Team Registered
                        </div>
                      ) : (
                        <button
                          onClick={() => handleRegister(t._id, t.name)}
                          className="w-full text-center py-2.5 bg-gray-800 hover:bg-cyan-500 hover:text-black border border-gray-700 hover:border-cyan-400 rounded text-xs font-mono font-bold tracking-wider text-gray-200 transition-all uppercase"
                        >
                          Register Team
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Modal: Add/Edit Tournament */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="bg-gray-900 border border-gray-800 max-w-lg w-full rounded-xl overflow-hidden shadow-2xl relative animate-fade-in">
              
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
                <h3 className="text-lg font-bold font-mono tracking-wide uppercase">
                  {modalType === 'add' ? 'Create Tournament' : 'Edit Tournament'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
                {formError && (
                  <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <p>{formError}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                      Tournament Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Cyber Cup 2026"
                      className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2 px-3 text-white text-sm outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                      Game Name
                    </label>
                    <input
                      type="text"
                      name="gameName"
                      value={formData.gameName}
                      onChange={handleFormChange}
                      placeholder="Valorant"
                      className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2 px-3 text-white text-sm outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-1">
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                      Prize Pool
                    </label>
                    <input
                      type="text"
                      name="prizePool"
                      value={formData.prizePool}
                      onChange={handleFormChange}
                      placeholder="$10,000"
                      className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2 px-3 text-white text-sm outline-none transition-all"
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                      Entry Fee ($)
                    </label>
                    <input
                      type="number"
                      name="entryFee"
                      value={formData.entryFee}
                      onChange={handleFormChange}
                      min="0"
                      className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2 px-3 text-white text-sm outline-none transition-all font-mono"
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                      Event Date
                    </label>
                    <input
                      type="date"
                      name="tournamentDate"
                      value={formData.tournamentDate}
                      onChange={handleFormChange}
                      className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2 px-3 text-white text-sm outline-none transition-all font-mono"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    placeholder="Brief details about schedule, format, maps, etc..."
                    rows="3"
                    className="w-full bg-[#0c0d12] border border-gray-800 focus:border-cyan-400 rounded-lg py-2 px-3 text-white text-sm outline-none transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-gray-800 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="bg-gray-800 hover:bg-gray-700 text-gray-300 font-mono text-xs px-4 py-2.5 rounded font-bold uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs px-4 py-2.5 rounded font-bold uppercase tracking-wider"
                  >
                    {modalType === 'add' ? 'Create Tournament' : 'Save Changes'}
                  </button>
                </div>
              </form>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Tournaments;
