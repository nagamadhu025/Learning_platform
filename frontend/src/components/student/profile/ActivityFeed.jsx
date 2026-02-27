import React from 'react';
import { BookOpen, FileText, CheckCircle, Zap, Award, Flame, MessageSquare, Plus } from 'lucide-react';
import { format, isToday, isYesterday } from 'date-fns';

const ActivityFeed = ({ activities = [] }) => {

    const getActivityIcon = (type) => {
        switch (type) {
            case 'test': return <FileText size={16} className="text-indigo-400" />;
            case 'course': return <BookOpen size={16} className="text-emerald-400" />;
            case 'doubt': return <MessageSquare size={16} className="text-blue-400" />;
            case 'badge': return <Award size={16} className="text-yellow-400" />;
            case 'streak': return <Flame size={16} className="text-orange-400" />;
            case 'joined': return <Zap size={16} className="text-purple-400" />;
            default: return <CheckCircle size={16} className="text-gray-400" />;
        }
    };

    const getActivityColor = (type) => {
        switch (type) {
            case 'test': return 'bg-indigo-500/10 border-indigo-500/20';
            case 'course': return 'bg-emerald-500/10 border-emerald-500/20';
            case 'doubt': return 'bg-blue-500/10 border-blue-500/20';
            case 'badge': return 'bg-yellow-500/10 border-yellow-500/20';
            case 'streak': return 'bg-orange-500/10 border-orange-500/20';
            case 'joined': return 'bg-purple-500/10 border-purple-500/20';
            default: return 'bg-gray-500/10 border-gray-500/20';
        }
    };

    const formatActivityDate = (dateString) => {
        const date = new Date(dateString);
        if (isToday(date)) return 'Today';
        if (isYesterday(date)) return 'Yesterday';
        return format(date, 'MMM dd, yyyy');
    };

    if (!activities || activities.length === 0) {
        return (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center text-gray-500">
                No recent activity. Start exploring!
            </div>
        );
    }

    // Group activities by date
    const grouped = activities.reduce((acc, activity) => {
        const dateKey = formatActivityDate(activity.timestamp);
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(activity);
        return acc;
    }, {});

    return (
        <div className="w-full">
            {Object.keys(grouped).map((dateGroup, idx) => (
                <div key={idx} className="mb-8 last:mb-0">
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 pl-4 border-l-2 border-gray-700">
                        {dateGroup}
                    </h4>

                    <div className="flex flex-col gap-3">
                        {grouped[dateGroup].map((item, i) => (
                            <div key={i} className="flex items-start gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl transition-all group">
                                <div className={`p-3 rounded-full border ${getActivityColor(item.type)}`}>
                                    {getActivityIcon(item.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-white text-sm font-medium mb-1">{item.description}</p>
                                    <p className="text-xs text-gray-500">
                                        {format(new Date(item.timestamp), 'h:mm a')}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <button className="w-full py-3 mt-4 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors">
                <Plus size={16} /> Load Older Activity
            </button>
        </div>
    );
};

export default ActivityFeed;
