import React from 'react';

const WeakTopicsBar = ({ topics = [] }) => {
    if (!topics || topics.length === 0) {
        return (
            <div className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center text-gray-500">
                Not enough data to determine weak topics. Keep taking tests!
            </div>
        );
    }

    const getBarColor = (accuracy) => {
        if (accuracy < 40) return 'bg-red-500';
        if (accuracy < 60) return 'bg-orange-500';
        return 'bg-emerald-500';
    };

    return (
        <div className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-6">Weak Topics</h3>

            <div className="flex flex-col gap-4">
                {topics.map((item, idx) => (
                    <div key={idx} className="w-full">
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-300 font-medium truncate pr-4">{item.topic}</span>
                            <span className="text-gray-400 whitespace-nowrap">{item.accuracy}% ({item.attempted} Qs)</span>
                        </div>
                        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full ${getBarColor(item.accuracy)} transition-all duration-1000 ease-out`}
                                style={{ width: `${item.accuracy}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeakTopicsBar;
