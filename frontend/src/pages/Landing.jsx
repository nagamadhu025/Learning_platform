import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bot, Target, Calendar, Trophy, Layers, BookOpen, ChevronRight, Play } from 'lucide-react';

const features = [
    { icon: Bot, title: "AI Doubt Solver", desc: "Instant visual and textual solutions powered by AI." },
    { icon: Target, title: "Smart Weakness Radar", desc: "Identify and track your weak subjects automatically." },
    { icon: Calendar, title: "Study Planner", desc: "Personalized AI-generated daily schedules." },
    { icon: Trophy, title: "AIMR Ranking", desc: "Compete nationally with All India Mock Rankings." },
    { icon: Layers, title: "Spaced Flashcards", desc: "Scientific review algorithms for perfect retention." },
    { icon: BookOpen, title: "PYQ Engine", desc: "Year-wise and chapter-wise Previous Year Questions." },
];

const Landing = () => {
    return (
        <div className="min-h-screen bg-background text-textPrimary overflow-hidden font-sans">
            {/* Navbar */}
            <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
                <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                    NEET/JEE Prep
                </div>
                <div className="space-x-4">
                    <Link to="/login" className="px-4 py-2 hover:text-primary transition">Login</Link>
                    <Link to="/register" className="btn-gradient px-6 py-2">Sign Up</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative container mx-auto px-6 py-20 text-center">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-bold mb-6 leading-tight relative z-10"
                >
                    Crack NEET & JEE <br />
                    with <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">AI-Powered</span> Learning
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-textMuted mb-10 max-w-2xl mx-auto"
                >
                    Your ultimate companion for competitive exams. Smart analytics, adaptive testing, and infinite practice to secure your top rank.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Link to="/register" className="btn-gradient px-8 py-4 text-lg flex items-center gap-2">
                        Get Started Free <ChevronRight size={20} />
                    </Link>
                    <button className="px-8 py-4 rounded-lg border border-white/20 hover:bg-white/5 transition flex items-center gap-2">
                        <Play size={20} className="text-secondary" /> Watch Demo
                    </button>
                </motion.div>
            </section>

            {/* Stats Banner */}
            <section className="border-y border-white/10 bg-surface/50 backdrop-blur-md py-10 relative z-10">
                <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-4xl font-bold text-primary mb-2">50k+</div>
                        <div className="text-textMuted text-sm tracking-wide uppercase">Total Students</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-secondary mb-2">1M+</div>
                        <div className="text-textMuted text-sm tracking-wide uppercase">Questions</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-success mb-2">5M+</div>
                        <div className="text-textMuted text-sm tracking-wide uppercase">Tests Taken</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-warning mb-2">98%</div>
                        <div className="text-textMuted text-sm tracking-wide uppercase">Success Rate</div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-6 py-24 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to succeed</h2>
                    <p className="text-textMuted max-w-2xl mx-auto">Our platform combines cutting-edge AI with proven pedagogical methods to accelerate your learning.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            key={feature.title}
                            className="glass-card p-8 group hover:border-primary/50 transition-colors"
                        >
                            <feature.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                            <p className="text-textMuted">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* How It Works */}
            <section className="bg-surfaceAlt py-24 relative z-10">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Your path to top rank</h2>
                    <div className="flex flex-col md:flex-row gap-8 text-center relative">
                        <div className="hidden md:block absolute top-1/4 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent -z-10"></div>
                        {[
                            { step: 1, title: "Take Diagnostic Test", desc: "Find out where you stand instantly" },
                            { step: 2, title: "Get Custom Plan", desc: "AI builds a study plan just for you" },
                            { step: 3, title: "Learn & Practice", desc: "Watch videos and solve adaptive PYQs" },
                            { step: 4, title: "Crack Exam", desc: "Peak performance on the big day" }
                        ].map((s, i) => (
                            <div key={s.step} className="flex-1 relative">
                                <div className="w-16 h-16 rounded-full bg-surface border-2 border-primary text-2xl font-bold flex items-center justify-center mx-auto mb-6 relative z-10">
                                    {s.step}
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                                <p className="text-textMuted text-sm">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="container mx-auto px-6 py-24 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Loved by Toppers</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { tag: "NEET AIR 45", quote: "The AI doubt solver saved me countless hours. Recommended for every NEET aspirant.", name: "Rahul S." },
                        { tag: "JEE Adv AIR 112", quote: "Smart weakness radar helped me focus on my physics mechanics exactly when I needed it.", name: "Priya M." },
                        { tag: "NEET AIR 89", quote: "The flashcards feature made memorizing biology completely effortless.", name: "Aman K." }
                    ].map((t, i) => (
                        <div key={i} className="glass-card p-8">
                            <div className="flex text-warning mb-4">{"★".repeat(5)}</div>
                            <p className="text-textPrimary italic mb-6">"{t.quote}"</p>
                            <div>
                                <div className="font-semibold">{t.name}</div>
                                <div className="text-sm text-primary">{t.tag}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-surfaceAlt border-t border-white/10 py-12 text-sm text-textMuted">
                <div className="container mx-auto px-6 text-center">
                    <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-4">
                        NEET/JEE Prep
                    </div>
                    <p className="mb-8">Empowering students to achieve their dreams.</p>
                    <div className="flex justify-center gap-6">
                        <a href="#" className="hover:text-primary transition">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition">Terms of Service</a>
                        <a href="#" className="hover:text-primary transition">Contact Support</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
