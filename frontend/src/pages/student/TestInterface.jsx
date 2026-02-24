import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const TestInterface = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [status, setStatus] = useState({}); // 'answered', 'skipped', 'review', 'unattempted'
    const [timeLeft, setTimeLeft] = useState(3600); // 60 mins
    const [showSubmitModal, setShowSubmitModal] = useState(false);

    useEffect(() => {
        // Mock questions
        const mockQs = Array.from({ length: 15 }).map((_, i) => ({
            _id: `q${i + 1}`,
            text: `Mock Question ${i + 1}: What is the correct answer to this problem?`,
            options: [{ id: 'A', text: 'Option A' }, { id: 'B', text: 'Option B' }, { id: 'C', text: 'Option C' }, { id: 'D', text: 'Option D' }]
        }));
        setQuestions(mockQs);
        const initialStatus = {};
        mockQs.forEach(q => initialStatus[q._id] = 'unattempted');
        setStatus(initialStatus);

        // Timer logic
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [id]);

    const handleOptionSelect = (qId, optId) => {
        setAnswers({ ...answers, [qId]: optId });
        setStatus({ ...status, [qId]: 'answered' });
    };

    const handleClear = () => {
        const qId = questions[currentIndex]._id;
        const newAnswers = { ...answers };
        delete newAnswers[qId];
        setAnswers(newAnswers);
        setStatus({ ...status, [qId]: 'unattempted' });
    };

    const handleMarkReview = () => {
        const qId = questions[currentIndex]._id;
        setStatus({ ...status, [qId]: 'review' });
        handleNext();
    };

    const handleNext = () => {
        const qId = questions[currentIndex]._id;
        if (status[qId] === 'unattempted' && !answers[qId]) {
            setStatus({ ...status, [qId]: 'skipped' });
        }
        if (currentIndex < questions.length - 1) setCurrentIndex(p => p + 1);
    };

    const handlePrev = () => {
        if (currentIndex > 0) setCurrentIndex(p => p - 1);
    };

    const handleSubmit = () => {
        // Submit API call logic here
        toast.success("Test Submitted Successfully!");
        navigate(`/student/tests/result/${id}`);
    };

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h > 0 ? h + ':' : ''}${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (questions.length === 0) return <div className="h-screen flex items-center justify-center bg-background">Loading...</div>;

    const currentQ = questions[currentIndex];
    const answeredCount = Object.keys(answers).length;

    return (
        <div className="h-screen w-full bg-background flex flex-col fixed inset-0 z-50">
            {/* Top Bar */}
            <div className="h-16 bg-surface border-b border-white/10 flex items-center justify-between px-6">
                <div className="font-bold text-lg">NEET Mock Test</div>
                <div className="flex items-center gap-6">
                    <div className="text-sm">Attempted: <span className="text-primary font-bold">{answeredCount}/{questions.length}</span></div>
                    <div className={`font-mono text-xl font-bold bg-surfaceAlt px-4 py-1 flex items-center rounded-lg border ${timeLeft < 300 ? 'text-danger border-danger animate-pulse' : 'text-primary border-primary/50'}`}>
                        ⏱ {formatTime(timeLeft)}
                    </div>
                    <button onClick={() => setShowSubmitModal(true)} className="bg-success hover:bg-success/90 text-white font-bold py-2 px-6 rounded-lg transition">Submit Test</button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Main Question Area */}
                <div className="flex-1 flex flex-col p-8 overflow-y-auto">
                    <div className="mb-6 flex justify-between items-center text-textMuted border-b border-white/10 pb-4">
                        <span className="font-bold text-lg text-white">Question {currentIndex + 1}</span>
                        <span className="text-sm">Single Choice Type</span>
                    </div>

                    <div className="text-xl mb-8 leading-relaxed">
                        {currentQ.text}
                    </div>

                    <div className="space-y-4 max-w-2xl">
                        {currentQ.options.map((opt) => (
                            <label key={opt.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition 
                ${answers[currentQ._id] === opt.id ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30 bg-surfaceAlt'}`}>
                                <input
                                    type="radio"
                                    name={`q-${currentQ._id}`}
                                    checked={answers[currentQ._id] === opt.id}
                                    onChange={() => handleOptionSelect(currentQ._id, opt.id)}
                                    className="w-5 h-5 accent-primary"
                                />
                                <span className="font-medium text-lg">{opt.text}</span>
                            </label>
                        ))}
                    </div>

                    <div className="mt-auto pt-8 border-t border-white/10 flex gap-4">
                        <button onClick={handlePrev} disabled={currentIndex === 0} className="px-6 py-3 bg-surface border border-white/20 rounded-lg hover:bg-white/5 disabled:opacity-50">Previous</button>
                        <button onClick={handleClear} className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/5">Clear Response</button>
                        <button onClick={handleMarkReview} className="px-6 py-3 bg-secondary/20 text-secondary border border-secondary/50 rounded-lg hover:bg-secondary/30">Mark for Review & Next</button>
                        <button onClick={handleNext} disabled={currentIndex === questions.length - 1} className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 ml-auto font-bold">Save & Next</button>
                    </div>
                </div>

                {/* Right Panel - Question Palette */}
                <div className="w-80 bg-surface border-l border-white/10 flex flex-col">
                    <div className="p-4 border-b border-white/10 text-center font-bold">Question Palette</div>

                    <div className="p-4 grid grid-cols-2 gap-2 text-xs mb-4">
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#10b981]"></div> Answered</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full border border-white/30"></div> Unattempted</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#8b5cf6]"></div> Marked</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#f59e0b]"></div> Skipped</div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 content-start grid grid-cols-5 gap-3">
                        {questions.map((q, idx) => {
                            let bg = 'bg-surfaceAlt border-white/20'; // unattempted
                            if (status[q._id] === 'answered') bg = 'bg-success text-white border-success';
                            else if (status[q._id] === 'skipped') bg = 'bg-warning text-white border-warning';
                            else if (status[q._id] === 'review') bg = 'bg-secondary text-white border-secondary';

                            return (
                                <button
                                    key={q._id}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`aspect-square rounded-lg border font-medium flex items-center justify-center transition
                    ${bg} ${currentIndex === idx ? 'ring-2 ring-white scale-110 shadow-lg' : ''}`}
                                >
                                    {idx + 1}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {showSubmitModal && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
                    <div className="glass-card p-8 max-w-md w-full text-center">
                        <h2 className="text-2xl font-bold mb-4">Submit Test?</h2>
                        <p className="text-textMuted mb-8">You have attempted {answeredCount} out of {questions.length} questions. You cannot change your answers after submission.</p>
                        <div className="flex justify-center gap-4">
                            <button onClick={() => setShowSubmitModal(false)} className="px-6 py-2 border border-white/20 rounded-lg hover:bg-white/5">Cancel</button>
                            <button onClick={handleSubmit} className="px-6 py-2 bg-success text-white rounded-lg hover:bg-success/90 font-bold">Yes, Submit Now</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TestInterface;
