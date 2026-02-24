import React, { useState, useEffect } from 'react';
import { Calendar, Sparkles, Clock, CheckCircle, BookOpen, Edit3, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentStudyPlan = () => {
    const [plans, setPlans] = useState([]);
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        // Initial mock data
        setPlans([
            { id: 1, title: 'Complete Electrostatics Theory', type: 'LEARN', duration: '2 hours', isDone: false, isAI: true },
            { id: 2, title: 'Solve 30 PYQs - Optics', type: 'PRACTICE', duration: '1 hour', isDone: true, isAI: true },
            { id: 3, title: 'Revise Aldehydes & Ketones', type: 'REVISE', duration: '45 mins', isDone: false, isAI: false }
        ]);
    }, []);

    const generatePlan = () => {
        setIsGenerating(true);
        // Simulate AI generation process
        setTimeout(() => {
            setPlans([
                { id: 4, title: 'Rotational Dynamics Video Lecture', type: 'LEARN', duration: '1.5 hrs', isDone: false, isAI: true },
                { id: 5, title: 'Practice Test: Plant Physiology', type: 'PRACTICE', duration: '45 mins', isDone: false, isAI: true },
                { id: 6, title: 'Review Weak Topics: Gravitation', type: 'REVISE', duration: '30 mins', isDone: false, isAI: true },
                { id: 7, title: 'Read NCERT Biology Ch 4', type: 'LEARN', duration: '1 hr', isDone: false, isAI: true },
            ]);
            setIsGenerating(false);
            toast.success("AI generated a personalized plan for you based on weak areas!");
        }, 2000);
    };

    const toggleTask = (id) => {
        setPlans(plans.map(p => p.id === id ? { ...p, isDone: !p.isDone } : p));
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="glass-card bg-gradient-to-r from-surface to-surfaceAlt p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="relative z-10 space-y-2">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Calendar className="text-secondary" /> Daily Study Plan
                    </h2>
                    <p className="text-textMuted max-w-lg">Track your daily tasks. Use AI to generate a personalized study schedule based on your recent test performance and target goals.</p>
                </div>
                <button
                    onClick={generatePlan}
                    disabled={isGenerating}
                    className="relative z-10 btn-gradient px-6 py-3 rounded-lg font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:shadow-[0_0_30px_rgba(99,102,241,0.8)] transition-all whitespace-nowrap"
                >
                    {isGenerating ? (
                        <><Loader2 size={20} className="animate-spin" /> Analyzing Performance...</>
                    ) : (
                        <><Sparkles size={20} /> Generate AI Plan</>
                    )}
                </button>

                {/* Background decorative element */}
                <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
            </div>

            <div className="space-y-4">
                <div className="flex justify-between items-center px-2">
                    <h3 className="font-bold text-lg">Today's Tasks</h3>
                    <span className="text-sm text-textMuted bg-surfaceAlt px-3 py-1 rounded-full">{plans.filter(p => p.isDone).length} / {plans.length} Completed</span>
                </div>

                {plans.map(plan => (
                    <div key={plan.id} className="glass-card p-4 transition-all hover:border-white/20 flex flex-col sm:flex-row gap-4 items-start sm:items-center group">
                        <button onClick={() => toggleTask(plan.id)} className="mt-1 sm:mt-0 flex-shrink-0">
                            {plan.isDone ? (
                                <CheckCircle size={24} className="text-success transition-transform scale-110" />
                            ) : (
                                <div className="w-6 h-6 rounded-full border-2 border-white/20 group-hover:border-primary/50 transition-colors"></div>
                            )}
                        </button>

                        <div className="flex-1">
                            <div className={`font-semibold text-lg ${plan.isDone ? 'line-through text-textMuted' : ''}`}>{plan.title}</div>
                            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                                {plan.type === 'LEARN' && <span className="flex items-center gap-1 text-blue-400 bg-blue-500/10 px-2 py-1 rounded"><BookOpen size={12} /> Learning</span>}
                                {plan.type === 'PRACTICE' && <span className="flex items-center gap-1 text-green-400 bg-green-500/10 px-2 py-1 rounded"><Edit3 size={12} /> Practice</span>}
                                {plan.type === 'REVISE' && <span className="flex items-center gap-1 text-orange-400 bg-orange-500/10 px-2 py-1 rounded"><Clock size={12} /> Revision</span>}

                                <span className="flex items-center gap-1 text-textMuted"><Clock size={12} /> {plan.duration}</span>

                                {plan.isAI && (
                                    <span className="flex items-center gap-1 text-secondary bg-secondary/10 px-2 py-1 rounded ml-auto">
                                        <Sparkles size={12} /> AI Suggested
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="w-full sm:w-auto mt-2 sm:mt-0 opacity-0 group-hover:opacity-100 transition flex gap-2">
                            <button className="flex-1 sm:flex-none text-xs bg-surfaceAlt hover:bg-white/10 border border-white/10 px-3 py-2 rounded transition">Jump to Activity</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentStudyPlan;
