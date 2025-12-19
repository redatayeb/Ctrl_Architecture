import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { CANDIDATES } from '../data/candidates';
import CandidateCard from '../components/CandidateCard';
import api from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const Dashboard = () => {
    const { user, refreshUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const navigate = useNavigate();

    const handleVoteAttempt = (candidate) => {
        setSelectedCandidate(candidate);
    };

    const confirmVote = async () => {
        if (!selectedCandidate) return;
        setLoading(true);
        try {
            await api.post(ENDPOINTS.VOTES.CAST, {
                voterId: user.id,
                candidateId: selectedCandidate.id
            });
            await refreshUser();
            navigate('/election-results');
        } catch (error) {
            console.error("Voting failed", error);
            alert("Voting failed: " + (error.response?.data?.message || "Unknown error"));
        } finally {
            setLoading(false);
            setSelectedCandidate(null);
        }
    };

    if (user?.hasVoted) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
                >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank you for voting!</h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        Your vote has been securely recorded on the blockchain. You can view the real-time election results to see how your candidate is performing.
                    </p>
                    <button
                        onClick={() => navigate('/election-results')}
                        className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-green-700 transition-colors"
                    >
                        View Live Results
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 sm:text-5xl">
                    Cast Your Vote
                </h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    Select your preferred candidate below. Your vote is anonymous and final.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {CANDIDATES.map((candidate, index) => (
                    <motion.div
                        key={candidate.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <CandidateCard
                            candidate={candidate}
                            onVote={handleVoteAttempt}
                            disabled={loading || user.hasVoted}
                        />
                    </motion.div>
                ))}
            </div>

            {/* Confirmation Modal */}
            {selectedCandidate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
                    >
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <AlertCircle className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Confirm Your Vote</h3>
                            <p className="text-gray-500">
                                Are you sure you want to vote for <span className="font-bold text-gray-900">{selectedCandidate.name}</span>?
                                This action cannot be undone.
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => setSelectedCandidate(null)}
                                className="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmVote}
                                className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                                disabled={loading}
                            >
                                {loading ? 'Processing...' : 'Confirm Vote'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
