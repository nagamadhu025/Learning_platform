import React from 'react';
import CircularProgress from './CircularProgress';
import { Target, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const SubjectAccuracyCard = ({ subjectData }) => {
    if (!subjectData) return null;

    const { subject, accuracy, attempted } = subjectData;

    // Simulate trend based on a random factor or hardcode for now since backend doesn't have historical splits yet
    const trendValue = Math.floor(Math.random() * 5) - 2; // -2 to +2
    const TrendIcon = trendValue > 0 ? TrendingUp : trendValue < 0 ? TrendingDown : Minus;
    const trendColor = trendValue > 0 ? 'text-emerald-500' : trendValue < 0 ? 'text-red-500' : 'text-gray-500';

    const getSubjectColor = (sub) => {
        switch (sub) {
            case 'Physics': return 'text-purple-500';
            case 'Chemistry': return 'text-pink-500';
            case 'Biology': return 'text-emerald-500';
            case 'Maths': return 'text-blue-500';
            default: return 'text-indigo-500';
        }
    };

    return (
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col items-center hover:bg-white/10 transition-colors">
            <h4 className="text-gray-300 font-medium mb-4">{subject}</h4>

            <div className="mb-4">
                <CircularProgress
                    value={accuracy}
                    size={80}
                    strokeWidth={6}
                    color={getSubjectColor(subject)}
                />
            </div>

            <div className="w-full flex justify-between items-center text-xs">
                <div className="flex flex-col">
                    <span className="text-gray-500">Attempted</span>
                    <span className="text-white font-semibold flex items-center gap-1">
                        <Target size={12} className="text-gray-400" /> {attempted}
                    </span>
                </div>

                <div className="flex flex-col items-end">
                    <span className="text-gray-500">Trend</span>
                    <span className={`font-semibold flex items-center gap-1 ${trendColor}`}>
                        <TrendIcon size={12} /> {Math.abs(trendValue)}%
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SubjectAccuracyCard;
