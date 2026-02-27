import React, { useState, useEffect } from 'react';
import axiosInstance from '../../../api/axiosInstance';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';

const TestHistoryTable = ({ userId }) => {
    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTests = async () => {
            setLoading(true);
            try {
                const res = await axiosInstance.get(`/api/student/profile/${userId}/tests?page=${page}&limit=10`);
                setTests(res.data.tests);
                setTotalPages(res.data.pages);
            } catch (err) {
                console.error("Failed to fetch test history", err);
            } finally {
                setLoading(false);
            }
        };
        fetchTests();
    }, [userId, page]);

    const getScoreColor = (percent) => {
        if (percent < 40) return 'text-red-400 bg-red-500/10 border-red-500/20';
        if (percent < 60) return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
        if (percent < 75) return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    };

    return (
        <div className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h3 className="text-lg font-bold text-white">Test History</h3>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5 border-b border-white/10 text-xs uppercase text-gray-400 font-semibold tracking-wider">
                            <th className="p-4">Test Name</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Score</th>
                            <th className="p-4">Time Taken</th>
                            <th className="p-4 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {loading ? (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-gray-400">Loading tests...</td>
                            </tr>
                        ) : tests.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-gray-500">No tests taken yet.</td>
                            </tr>
                        ) : (
                            tests.map((test) => (
                                <tr key={test.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="p-4">
                                        <div className="font-medium text-white mb-1">{test.testName}</div>
                                        <div className="text-xs text-indigo-400">{test.testType} • {test.examType}</div>
                                    </td>
                                    <td className="p-4 text-sm text-gray-300">
                                        {format(new Date(test.date), 'dd MMM yyyy')}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <span className={`px-2 py-1 rounded text-xs font-bold border ${getScoreColor(test.percentage)}`}>
                                                {test.percentage}%
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {test.score}/{test.totalMarks}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm text-gray-300">
                                        {test.timeTaken} mins
                                    </td>
                                    <td className="p-4 text-center">
                                        <button
                                            onClick={() => navigate(`/student/test/analysis/${test.id}`)}
                                            className="p-2 text-gray-400 hover:text-indigo-400 bg-white/5 hover:bg-indigo-500/10 rounded-lg transition-colors inline-flex"
                                            title="View Analysis"
                                        >
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="p-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                        Page <span className="text-white font-medium">{page}</span> of <span className="text-white font-medium">{totalPages}</span>
                    </span>
                    <div className="flex gap-2">
                        <button
                            disabled={page === 1}
                            onClick={() => setPage(p => p - 1)}
                            className="p-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 disabled:opacity-30 transition-all"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            disabled={page === totalPages}
                            onClick={() => setPage(p => p + 1)}
                            className="p-2 rounded-lg bg-white/5 text-gray-300 hover:bg-white/10 disabled:opacity-30 transition-all"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TestHistoryTable;
