import { useState, useEffect } from 'react';
import api from '../api/axios';
import { ENDPOINTS } from '../api/endpoints';
import { CANDIDATES } from '../data/candidates';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { motion } from 'framer-motion';

const Results = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalVotes, setTotalVotes] = useState(0);

    const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'];

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const response = await api.get(ENDPOINTS.RESULTS.GET);
                // response.data is List<Map<String, Object>>: [{candidateId: 1, votes: 5, percentage: 50.0}, ...]

                // Map to candidate details
                const enrichedResults = response.data.map(r => {
                    const candidate = CANDIDATES.find(c => c.id === r.candidateId);
                    return {
                        ...r,
                        name: candidate ? candidate.name : `Candidate ${r.candidateId}`,
                        party: candidate ? candidate.party : 'Unknown',
                        fill: COLORS[(r.candidateId - 1) % COLORS.length]
                    };
                });

                // Calculate total votes if not provided
                const total = enrichedResults.reduce((acc, curr) => acc + curr.votes, 0);
                setTotalVotes(total);
                setResults(enrichedResults);
            } catch (error) {
                console.error("Failed to fetch results", error);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
        // Poll every 5 seconds for real-time updates
        const interval = setInterval(fetchResults, 5000);
        return () => clearInterval(interval);
    }, []);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-4 rounded-xl shadow-xl border border-gray-100">
                    <p className="font-bold text-gray-900">{data.name}</p>
                    <p className="text-gray-500 text-sm mb-2">{data.party}</p>
                    <p className="text-primary font-semibold">Votes: {data.votes}</p>
                    <p className="text-gray-500 text-xs">{data.percentage.toFixed(1)}%</p>
                </div>
            );
        }
        return null;
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Election Results</h1>
                <p className="text-xl text-gray-500">Real-time updates from the blockchain ledger</p>
                <div className="mt-6 inline-block bg-white px-6 py-2 rounded-full shadow-sm border border-gray-200">
                    <span className="text-gray-500 mr-2">Total Votes Cast:</span>
                    <span className="text-2xl font-bold text-primary">{totalVotes}</span>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                {/* Bar Chart */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 h-[500px]"
                >
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                        <span className="w-1 h-6 bg-primary rounded-full"></span>
                        Vote Distribution
                    </h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={results} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                            <Bar dataKey="votes" radius={[8, 8, 0, 0]}>
                                {results.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Pie Chart */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 h-[500px]"
                >
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                        <span className="w-1 h-6 bg-secondary rounded-full"></span>
                        Percentage Share
                    </h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart margin={{ bottom: 40 }}>
                            <Pie
                                data={results}
                                cx="50%"
                                cy="40%"
                                innerRadius={80}
                                outerRadius={120}
                                paddingAngle={5}
                                dataKey="votes"
                            >
                                {results.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend verticalAlign="bottom" height={40} iconType="circle" />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            {/* Leaderboard Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
            >
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Rank</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Candidate</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Party</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Votes</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">%</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.sort((a, b) => b.votes - a.votes).map((candidate, index) => (
                            <tr key={candidate.candidateId} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <span className={`
                                        inline-flex items-center justify-center w-8 h-8 rounded-full font-bold
                                        ${index === 0 ? 'bg-yellow-100 text-yellow-600' :
                                            index === 1 ? 'bg-gray-100 text-gray-600' :
                                                index === 2 ? 'bg-orange-100 text-orange-600' : 'text-gray-400'}
                                    `}>
                                        {index + 1}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900">{candidate.name}</td>
                                <td className="px-6 py-4 text-gray-500">{candidate.party}</td>
                                <td className="px-6 py-4 text-right font-mono font-medium">{candidate.votes}</td>
                                <td className="px-6 py-4 text-right text-gray-500">
                                    <div className="flex items-center justify-end gap-2">
                                        <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full"
                                                style={{ width: `${candidate.percentage}%`, backgroundColor: candidate.fill }}
                                            ></div>
                                        </div>
                                        <span className="w-12">{candidate.percentage.toFixed(1)}%</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
        </div>
    );
};

export default Results;
