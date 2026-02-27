import React from 'react';

const ActivityHeatmap = ({ heatmapData = [] }) => {
    // Determine color based on count
    const getColor = (count) => {
        if (count === 0) return 'bg-[#1e1e24] border-[#2c2c35]';
        if (count <= 2) return 'bg-indigo-900 border-indigo-800';
        if (count <= 5) return 'bg-indigo-600 border-indigo-500';
        return 'bg-indigo-400 border-indigo-300 shadow-[0_0_8px_rgba(129,140,248,0.6)]';
    };

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    // We expect heatmapData to be 365 days sorted oldest to newest
    // For CSS grid with grid-flow-col, we just map them directly.
    return (
        <div className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 overflow-hidden">
            <h3 className="text-white font-bold mb-4">Activity Heatmap</h3>
            <div className="flex">
                {/* Day Labels - Left */}
                <div className="flex flex-col justify-between text-[10px] text-gray-500 pr-2 pt-6 h-[112px]">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                </div>

                <div className="flex flex-col flex-1 overflow-x-auto custom-scrollbar pb-2">
                    {/* Month Labels Top */}
                    <div className="flex justify-between text-[10px] text-gray-500 mb-2 min-w-[700px]">
                        {months.map((m, i) => <span key={i}>{m}</span>)}
                    </div>

                    {/* Matrix Grid */}
                    <div
                        className="grid gap-[3px] min-w-[700px]"
                        style={{ gridTemplateRows: 'repeat(7, 1fr)', gridAutoFlow: 'column' }}
                    >
                        {heatmapData.map((day, idx) => (
                            <div
                                key={idx}
                                className={`w-3 h-3 rounded-sm border ${getColor(day.count)} transition-all duration-300 hover:scale-125 hover:z-10 group relative`}
                            >
                                {/* Tooltip */}
                                <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bottom-full mb-1 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap z-20 pointer-events-none">
                                    {day.count} activities on {day.date}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="flex justify-end items-center gap-2 mt-4 text-xs text-gray-500">
                <span>Less</span>
                <div className={`w-3 h-3 rounded-sm ${getColor(0)}`}></div>
                <div className={`w-3 h-3 rounded-sm ${getColor(1)}`}></div>
                <div className={`w-3 h-3 rounded-sm ${getColor(3)}`}></div>
                <div className={`w-3 h-3 rounded-sm ${getColor(6)}`}></div>
                <span>More</span>
            </div>

            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar { height: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 4px; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
            `}</style>
        </div>
    );
};

export default ActivityHeatmap;
