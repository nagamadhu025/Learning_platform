import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, XCircle, MinusCircle, ArrowRight } from 'lucide-react';

const TestResult = () => {
    const { id } = useParams();
    const [result, setResult] = useState(null);

    useEffect(() => {
        // Mock result
        setResult({
            score: 125,
            totalMarks: 300,
            percentage: 41.6,
            timeTaken: '58m 20s',
            correct: 35,
            incorrect: 15,
            unattempted: 25,
            weakTopics: ['Reaction Mechanisms', 'Electromagnetism'],
            strongTopics: ['Cell Biology'],
            questions: [
                {
                    _id: 'q1', text: 'Which of the following is an electrophile?', options: ['NH3', 'BF3', 'AlCl4-', 'H2O'],
                    correctAnswer: 'BF3', studentAnswer: 'BF3', isCorrect: true, explanation: 'BF3 is an electron-deficient molecule and acts as a Lewis acid (electrophile).'
                },
                {
                    _id: 'q2', text: 'Formula of kinetic energy?', options: ['mv', 'mv^2', '1/2 mv^2', 'mgh'],
                    correctAnswer: '1/2 mv^2', studentAnswer: 'mv^2', isCorrect: false, explanation: 'Kinetic energy = 1/2 * mass * velocity squared.'
                }
            ]
        });
    }, [id]);

    if (!result) return <div className="p-8 text-center">Loading results...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold mb-2 text-success">Test Completed!</h2>
                <p className="text-textMuted">Here is how you performed in your recent test.</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="glass-card p-6 text-center border-t-4 border-t-primary">
                    <div className="text-textMuted text-sm mb-1">Score</div>
                    <div className="text-3xl font-bold text-primary">{result.score} <span className="text-xl text-textMuted">/{result.totalMarks}</span></div>
                </div>
                <div className="glass-card p-6 text-center border-t-4 border-t-secondary">
                    <div className="text-textMuted text-sm mb-1">Accuracy</div>
                    <div className="text-3xl font-bold text-secondary">{((result.correct / (result.correct + result.incorrect)) * 100).toFixed(1)}%</div>
                </div>
                <div className="glass-card p-6 text-center border-t-4 border-t-success">
                    <div className="text-textMuted text-sm mb-1">Correct</div>
                    <div className="text-3xl font-bold text-success">{result.correct}</div>
                </div>
                <div className="glass-card p-6 text-center border-t-4 border-t-danger">
                    <div className="text-textMuted text-sm mb-1">Incorrect</div>
                    <div className="text-3xl font-bold text-danger">{result.incorrect}</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-4 text-danger flex items-center gap-2">⚠️ Areas for Improvement</h3>
                    <ul className="list-disc pl-5 space-y-2">
                        {result.weakTopics.map((w, i) => <li key={i}>{w}</li>)}
                    </ul>
                </div>
                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold mb-4 text-success flex items-center gap-2">✅ Strong Concepts</h3>
                    <ul className="list-disc pl-5 space-y-2 text-textMuted">
                        {result.strongTopics.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </div>
            </div>

            <div className="glass-card p-6">
                <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Detailed Solutions</h3>
                <div className="space-y-6">
                    {result.questions.map((q, idx) => (
                        <div key={q._id} className="p-4 bg-surfaceAlt rounded-lg border border-white/5">
                            <div className="flex gap-3 mb-4">
                                <div className="mt-1">
                                    {q.isCorrect ? <CheckCircle className="text-success" size={20} /> :
                                        q.studentAnswer ? <XCircle className="text-danger" size={20} /> :
                                            <MinusCircle className="text-textMuted" size={20} />}
                                </div>
                                <div>
                                    <div className="font-medium text-lg mb-4">Q{idx + 1}. {q.text}</div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                                        {q.options.map(opt => {
                                            let bgClass = "bg-surface border border-white/10";
                                            if (opt === q.correctAnswer) bgClass = "bg-success/20 border-success/50 text-success font-bold";
                                            else if (opt === q.studentAnswer && !q.isCorrect) bgClass = "bg-danger/20 border-danger/50 text-danger font-bold";

                                            return (
                                                <div key={opt} className={`p-3 rounded-lg flex items-center gap-2 ${bgClass}`}>
                                                    <div className={`w-4 h-4 rounded-full border ${opt === q.correctAnswer ? 'bg-success border-success' : opt === q.studentAnswer && !q.isCorrect ? 'bg-danger border-danger' : 'border-white/30'}`}></div>
                                                    {opt}
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg text-sm text-primary/90 mt-2">
                                        <span className="font-bold flex items-center gap-1 mb-1"><ArrowRight size={14} /> Explanation:</span>
                                        {q.explanation}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center pt-8 pb-12">
                <Link to="/student/dashboard" className="btn-gradient px-8 py-3 rounded-lg text-lg font-bold">Back to Dashboard</Link>
            </div>
        </div>
    );
};

export default TestResult;
