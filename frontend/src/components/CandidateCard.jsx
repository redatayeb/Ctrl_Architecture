import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const CandidateCard = ({ candidate, onVote, disabled }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden border border-gray-100 flex flex-col h-full"
        >
            <div className="h-48 overflow-hidden relative group">
                <img
                    src={candidate.image}
                    alt={candidate.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{candidate.name}</h3>
                    <span className="text-sm bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/30">
                        {candidate.party}
                    </span>
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
                <p className="text-gray-600 mb-6 flex-1 leading-relaxed">
                    {candidate.description}
                </p>

                <button
                    onClick={() => onVote(candidate)}
                    disabled={disabled}
                    className={`w-full py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${disabled
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-primary/30 hover:opacity-95 active:scale-95'
                        }`}
                >
                    <CheckCircle className="w-5 h-5" />
                    {disabled ? 'Vote Cast' : 'Vote for Candidate'}
                </button>
            </div>
        </motion.div>
    );
};

export default CandidateCard;
