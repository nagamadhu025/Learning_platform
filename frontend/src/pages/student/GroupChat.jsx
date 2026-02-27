import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../../hooks/useChat';
import MessageBubble from '../../components/student/chat/MessageBubble';
import { TypingIndicator } from '../../components/student/chat/ChatHelpers';
import { useSelector } from 'react-redux';

const StudentGroupChat = () => {
    const { user } = useSelector(state => state.auth);

    // Fallback ID for demo if user has no enrolled courses
    const mockCourseId = '654a9c8f2b3e8c14d9baba23';

    // Add multiple fallback courses so the dropdown works properly
    const mockEnrolledCourses = [
        '654a9c8f2b3e8c14d9baba23',
        '654a9c8f2b3e8c14d9baba25',
        '654a9c8f2b3e8c14d9baba26'
    ];

    const enrolledCourses = user?.enrolledCourses?.length > 0 ? user.enrolledCourses : mockEnrolledCourses;

    // Map mock IDs to names so we don't display raw hex
    const courseNames = {
        '654a9c8f2b3e8c14d9baba23': 'NEET Physics Crash Course',
        '654a9c8f2b3e8c14d9baba24': 'JEE Advanced Maths Mastery',
        '654a9c8f2b3e8c14d9baba25': 'Organic Chemistry 101',
        '654a9c8f2b3e8c14d9baba26': 'Biology: Human Physiology',
        '654a9c8f2b3e8c14d9baba27': 'Physical Chemistry Pro'
    };

    const [selectedCourseId, setSelectedCourseId] = useState(enrolledCourses[0] || null);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const messagesEndRef = useRef(null);
    let typingTimeout = useRef(null).current;

    const {
        messages,
        onlineCount,
        typingUsers,
        sendMessage,
        likeMessage,
        setTyping,
        hasMore,
        isLoading,
        loadMore
    } = useChat(selectedCourseId);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages.length]);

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

    if (enrolledCourses.length === 0) {
        return (
            <div className="flex-1 flex flex-col justify-center items-center h-[calc(100vh-8rem)]">
                <div className="glass-card p-12 text-center rounded-lg border-2 border-dashed border-white/20">
                    <h3 className="text-xl font-bold mb-2">No Courses Enrolled</h3>
                    <p className="text-textMuted">You need to enroll in a course to access its group chat.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto bg-[#1a1a2e] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-surfaceAlt shrink-0">
                <div className="flex items-center gap-4">
                    <h2 className="text-xl font-bold text-white">Group Discussion</h2>

                    {enrolledCourses.length > 1 && (
                        <select
                            value={selectedCourseId}
                            onChange={(e) => setSelectedCourseId(e.target.value)}
                            className="bg-black/40 text-white text-sm rounded-lg px-3 py-1.5 outline-none border border-white/20 focus:border-primary max-w-xs"
                        >
                            {enrolledCourses.map(id => (
                                <option key={id} value={id}>
                                    {courseNames[id] || `Course: ${id.substring(0, 8)}...`}
                                </option>
                            ))}
                        </select>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-sm text-textMuted">{onlineCount} Online</span>
                    <div className="w-2.5 h-2.5 bg-success rounded-full animate-pulse"></div>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-white/10">
                {hasMore && (
                    <button
                        onClick={loadMore}
                        disabled={isLoading}
                        className="py-2 text-sm text-primary hover:text-primary/80 transition-colors mx-auto mb-4"
                    >
                        {isLoading ? 'Loading...' : 'Load older messages'}
                    </button>
                )}

                {messages.length === 0 && !isLoading && (
                    <div className="text-center text-textMuted my-auto p-6 italic">
                        No messages yet in this course chat. Start the discussion!
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <MessageBubble
                        key={msg._id || idx}
                        message={msg}
                        isOwnMessage={msg.sender?._id === user?._id}
                        onReply={() => { }} // Reply logic simplified for full page unless needed
                        onLike={likeMessage}
                    />
                ))}

                <TypingIndicator typingUsers={typingUsers} />
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-surfaceAlt border-t border-white/10 shrink-0">
                <form onSubmit={handleSend} className="flex gap-3">
                    <input
                        type="text"
                        value={inputText}
                        onChange={handleInputChange}
                        placeholder="Type a message to the group..."
                        className="flex-1 bg-black/40 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    />

                    <button
                        type="submit"
                        disabled={!inputText.trim()}
                        className="btn-gradient px-6 py-3 rounded-lg flex shrink-0 items-center justify-center font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Send
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StudentGroupChat;
