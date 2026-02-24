import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2, Bot } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const AiChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [history, setHistory] = useState([
        { role: 'assistant', content: "Hi there! I'm your AI Doubt Solver. What concept has you stuck today?" }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [history, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        const userMsg = message.trim();
        setMessage('');
        setHistory(prev => [...prev, { role: 'user', content: userMsg }]);
        setIsLoading(true);

        try {
            // Send request to our new backend endpoint
            const { data } = await axiosInstance.post('/api/ai/chat', {
                message: userMsg,
                // Send previous context excluding the initial greeting if it gets too long, 
                // but for simplicity we'll send the whole history
                historyContext: history.slice(1)
            });

            if (data.success) {
                setHistory(prev => [...prev, { role: 'assistant', content: data.reply }]);
            } else {
                // If the API responds but indicates failure
                toast.error(data.message || "AI couldn't respond right now.");
                setHistory(prev => [...prev, { role: 'assistant', content: data.message || "Sorry, I'm having trouble processing that. Please try again. 🤕" }]);
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to connect to AI server.");
            setHistory(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting to my brain right now. Please try again later. 🤕" }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Chat Bubble Toggle */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-lg hover:scale-105 transition-transform animate-bounce-slow"
                >
                    <Sparkles className="text-white relative z-10" size={28} />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="w-80 sm:w-96 rounded-2xl glass-card overflow-hidden shadow-2xl flex flex-col h-[500px] max-h-[80vh] bg-surface/90 border-primary/30">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-primary to-secondary p-4 flex justify-between items-center blur-backdrop">
                        <div className="flex items-center gap-2">
                            <Bot className="text-white" size={24} />
                            <h3 className="font-bold text-white">AI Doubt Solver</h3>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {history.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.role === 'user'
                                    ? 'bg-primary text-white rounded-br-none'
                                    : 'bg-surfaceAlt border border-white/10 text-textPrimary rounded-bl-none'
                                    }`}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-surfaceAlt border border-white/10 rounded-2xl rounded-bl-none px-4 py-2 flex items-center gap-2">
                                    <Loader2 className="animate-spin text-primary" size={16} />
                                    <span className="text-sm text-textMuted">Thinking...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-surfaceAlt border-t border-white/10">
                        <form onSubmit={handleSend} className="flex items-center gap-2 relative">
                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Ask your doubt..."
                                className="w-full bg-background border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-primary transition"
                                disabled={isLoading}
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !message.trim()}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white disabled:opacity-50 hover:bg-primary/80 transition"
                            >
                                <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AiChatWidget;
