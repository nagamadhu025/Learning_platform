import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Book, Target, Layers, FileText, Globe, Radio } from 'lucide-react';

const StudentTests = () => {
    const navigate = useNavigate();
    const [selectedType, setSelectedType] = useState(null);

    const testOptions = [
        { type: 'CHAPTER', title: 'Chapter Test', icon: Book, desc: 'Practice specific chapters', color: 'text-primary' },
        { type: 'SUBJECT', title: 'Subject Test', icon: Layers, desc: 'Test complete subjects', color: 'text-secondary' },
        { type: 'FULL', title: 'Full Syllabus', icon: Target, desc: 'Mock exams for your target', color: 'text-success' },
        { type: 'PYQ', title: 'PYQ Practice', icon: FileText, desc: 'Previous year question papers', color: 'text-warning' },
        { type: 'MOCK', title: 'Mock Test', icon: Globe, desc: 'Standardized full mock exams', color: 'text-primary' },
        { type: 'AIMR', title: 'AIMR (Live)', icon: Radio, desc: 'All India Mock Ranking', color: 'text-danger' }
    ];

    const handleStart = (e) => {
        e.preventDefault();
        // In a real app, this would create an attempt in backend and redirect to interface
        navigate(`/student/tests/attempt/mock-id-123`);
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-2">Practice & Tests</h2>
                <p className="text-textMuted">Select a test format to begin your practice session.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testOptions.map(opt => (
                    <div
                        key={opt.type}
                        onClick={() => setSelectedType(selectedType === opt.type ? null : opt.type)}
                        className={`glass-card p-6 cursor-pointer transition-all border-2
              ${selectedType === opt.type ? 'border-primary bg-primary/5' : 'border-white/5 hover:border-white/20'}`}
                    >
                        <div className={`p-3 rounded-lg bg-surfaceAlt w-max mb-4 ${opt.color}`}>
                            <opt.icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{opt.title}</h3>
                        <p className="text-textMuted text-sm">{opt.desc}</p>
                    </div>
                ))}
            </div>

            {selectedType && (
                <div className="glass-card p-6 border border-primary/30 animate-in fade-in slide-in-from-bottom-4">
                    <h3 className="text-xl font-bold mb-4">Configure {testOptions.find(o => o.type === selectedType)?.title}</h3>
                    <form onSubmit={handleStart} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <div>
                            <label className="block text-sm font-medium mb-1">Target Exam</label>
                            <select required className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                <option value="NEET">NEET</option>
                                <option value="JEE_MAINS">JEE Mains</option>
                                <option value="JEE_ADVANCED">JEE Advanced</option>
                            </select>
                        </div>
                        {(selectedType === 'CHAPTER' || selectedType === 'SUBJECT') && (
                            <div>
                                <label className="block text-sm font-medium mb-1">Subject</label>
                                <select required className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                    <option value="">Select Subject...</option>
                                    <option value="Physics">Physics</option>
                                    <option value="Chemistry">Chemistry</option>
                                    <option value="Biology">Biology</option>
                                    <option value="Maths">Maths</option>
                                </select>
                            </div>
                        )}
                        {selectedType === 'CHAPTER' && (
                            <div>
                                <label className="block text-sm font-medium mb-1">Chapter</label>
                                <select required className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                    <option value="">Select Chapter...</option>
                                    <option value="Mechanics">Mechanics</option>
                                    <option value="Thermodynamics">Thermodynamics</option>
                                </select>
                            </div>
                        )}
                        {selectedType === 'PYQ' && (
                            <div>
                                <label className="block text-sm font-medium mb-1">Year</label>
                                <select required className="w-full bg-surfaceAlt border border-white/10 rounded-lg px-4 py-2">
                                    <option value="2023">2023</option>
                                    <option value="2022">2022</option>
                                    <option value="2021">2021</option>
                                </select>
                            </div>
                        )}
                        <div className="md:col-span-full mt-4 flex justify-end">
                            <button type="submit" className="btn-gradient px-8 py-3 rounded-lg font-bold text-lg">
                                Start Test Now
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default StudentTests;
