import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../../../hooks/useChat';
import MessageBubble from './MessageBubble';
import { TypingIndicator } from './ChatHelpers';
import { useSelector } from 'react-redux';

const MiniChatbox = () => {
    const { user } = useSelector(state => state.auth);
    // Use an actual mock ID for the demo if none exist so the UI still displays the demo data
    const mockCourseId = '654a9c8f2b3e8c14d9baba23'; // Some random valid-looking hex for demo
    const enrolledCourses = user?.enrolledCourses?.length > 0 ? user.enrolledCourses : [mockCourseId];

    const [selectedCourseId, setSelectedCourseId] = useState(enrolledCourses[0] || null);

    const [isOpen, setIsOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0); // We'd need global unread logic, but for now just visual
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const messagesEndRef = useRef(null);
    let typingTimeout = null;

    const {
        messages,
        onlineCount,
        typingUsers,
        sendMessage,
        likeMessage,
        setTyping
    } = useChat(isOpen ? selectedCourseId : null); // Only connect if open, or always connect and hide UI

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
            setUnreadCount(0);
        } else if (messages.length > 0) {
            // Simple heuristic for unread if a new message arrives while closed
            // Proper unread relies on last seen timestamp per room, kept simple here as requested
            setUnreadCount(prev => prev + 1);
        }
    }, [messages, isOpen]);

    useEffect(() => {
        const openChatHandler = () => setIsOpen(true);
        window.addEventListener('open-chat', openChatHandler);
        return () => window.removeEventListener('open-chat', openChatHandler);
    }, []);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim() || !selectedCourseId) return;

        sendMessage(inputText);
        setInputText('');
        setTyping(false);
        if (typingTimeout) clearTimeout(typingTimeout);
    };

    const handleInputChange = (e) => {
        setInputText(e.target.value);
        if (!isTyping) {
            setIsTyping(true);
            setTyping(true);
        }

        if (typingTimeout) clearTimeout(typingTimeout);
        typingTimeout = setTimeout(() => {
            setIsTyping(false);
            setTyping(false);
        }, 2000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {isOpen ? (
                <div className="bg-[#1a1a2e] rounded-xl shadow-2xl border border-slate-700 w-[380px] h-[480px] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
                    {/* Header */}
                    <div
                        className="bg-slate-800 p-3 flex justify-between items-center cursor-pointer border-b border-slate-700 shrink-0"
                        onClick={() => setIsOpen(false)}
                    >
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="font-semibold text-white">Course Discussion</span>
                            </div>
                            <span className="text-xs text-slate-400">({onlineCount} online)</span>
                        </div>
                        <button className="text-slate-400 hover:text-white pb-1">_</button>
                    </div>

                    {/* Course Selector */}
                    {enrolledCourses.length > 1 && (
                        <div className="p-2 bg-slate-900 border-b border-slate-700 shrink-0">
                            <select
                                value={selectedCourseId}
                                onChange={(e) => setSelectedCourseId(e.target.value)}
                                className="w-full bg-slate-800 text-white text-sm rounded p-1 outline-none border border-slate-600 focus:border-indigo-500"
                            >
                                {enrolledCourses.map(id => (
                                    <option key={id} value={id}>Course: {id.substring(0, 8)}...</option> // Should map full names in real app
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 flex flex-col scrollbar-thin scrollbar-thumb-slate-700">
                        {messages.slice(-20).map((msg, idx) => (
                            <MessageBubble
                                key={msg._id || idx}
                                message={msg}
                                isOwnMessage={msg.sender?._id === user?._id}
                                onReply={() => { }} // Mini doesn't support complex replies easily, or can open full
                                onLike={likeMessage}
                            />
                        ))}
                        <TypingIndicator typingUsers={typingUsers} />
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-slate-800 border-t border-slate-700 shrink-0">
                        <form onSubmit={handleSend} className="flex gap-2 relative">
                            <input
                                type="text"
                                value={inputText}
                                onChange={handleInputChange}
                                placeholder="Type a message..."
                                maxLength={1000}
                                className="flex-1 bg-slate-900 border border-slate-600 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                            />
                            <button
                                type="submit"
                                disabled={!inputText.trim()}
                                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform rotate-45 -ml-0.5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-lg flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95 relative"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    {unreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#1a1a2e]">
                            {unreadCount > 99 ? '99+' : unreadCount}
                        </div>
                    )}
                </button>
            )}
        </div>
    );
};

export default MiniChatbox;
