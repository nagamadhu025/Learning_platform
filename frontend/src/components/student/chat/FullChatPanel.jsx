import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../../../hooks/useChat';
import MessageBubble from './MessageBubble';
import { TypingIndicator, PinnedMessage } from './ChatHelpers';
import { useSelector } from 'react-redux';

const FullChatPanel = ({ courseId }) => {
    const { user } = useSelector(state => state.auth);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [replyTo, setReplyTo] = useState(null);
    const [msgType, setMsgType] = useState('text'); // text or question

    const messagesEndRef = useRef(null);
    let typingTimeout = null;

    const {
        messages,
        onlineCount,
        pinnedMessages,
        typingUsers,
        hasMore,
        isLoading,
        sendMessage,
        likeMessage,
        setTyping,
        loadMore
    } = useChat(courseId);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // Scroll down on initial load or new message
    useEffect(() => {
        scrollToBottom();
    }, [messages.length]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim() || !courseId) return;

        sendMessage(inputText, replyTo?._id || null, msgType);
        setInputText('');
        setReplyTo(null);
        setMsgType('text');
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

    if (!courseId) return <div className="p-4 text-slate-400">Select a course to chat.</div>;

    return (
        <div className="flex flex-col h-full bg-[#1a1a2e] border-l border-slate-700">
            {/* Header */}
            <div className="p-4 border-b border-slate-700 flex items-center justify-between bg-slate-800 shrink-0">
                <h3 className="text-lg font-semibold text-white">Course Discussion</h3>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400">{onlineCount} Online</span>
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                </div>
            </div>

            {/* Pinned Messages Area */}
            {pinnedMessages.length > 0 && (
                <div className="shrink-0 bg-slate-900 overflow-hidden">
                    <PinnedMessage messages={pinnedMessages} />
                </div>
            )}

            {/* Messages List Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-slate-700">
                {hasMore && (
                    <button
                        onClick={loadMore}
                        disabled={isLoading}
                        className="py-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors mx-auto"
                    >
                        {isLoading ? 'Loading...' : 'Load older messages'}
                    </button>
                )}

                {messages.length === 0 && !isLoading && (
                    <div className="text-center text-slate-500 my-auto p-6 italic">
                        No messages yet. Be the first to start the discussion!
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <MessageBubble
                        key={msg._id || idx}
                        message={msg}
                        isOwnMessage={msg.sender?._id === user?._id}
                        onReply={(m) => setReplyTo(m)}
                        onLike={likeMessage}
                    />
                ))}

                <TypingIndicator typingUsers={typingUsers} />
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area Builder */}
            <div className="p-4 bg-slate-800 border-t border-slate-700 shrink-0 flex flex-col gap-2">
                {replyTo && (
                    <div className="flex items-center justify-between bg-slate-900 border-l-2 border-indigo-500 p-2 rounded text-sm text-slate-300">
                        <div className="truncate">
                            <span className="font-semibold text-indigo-400">Replying to {replyTo.sender?.name}: </span>
                            {replyTo.text}
                        </div>
                        <button onClick={() => setReplyTo(null)} className="text-slate-500 hover:text-white ml-2">
                            ✕
                        </button>
                    </div>
                )}

                <form onSubmit={handleSend} className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => setMsgType(prev => prev === 'text' ? 'question' : 'text')}
                        className={`w-10 h-10 flex shrink-0 items-center justify-center rounded-lg transition-colors border ${msgType === 'question' ? 'bg-amber-500/20 border-amber-500 text-amber-500' : 'bg-slate-700 border-slate-600 text-slate-400 hover:text-white'}`}
                        title={msgType === 'question' ? 'Ask as Question' : 'Send Regular Message'}
                    >
                        {msgType === 'question' ? '?' : 'T'}
                    </button>

                    <textarea
                        value={inputText}
                        onChange={handleInputChange}
                        placeholder={msgType === 'question' ? "Type your question..." : "Type a message..."}
                        className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-sm text-white resize-none focus:outline-none focus:border-indigo-500 h-10 min-h-[40px] max-h-[100px]"
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend(e);
                            }
                        }}
                    />

                    <button
                        type="submit"
                        disabled={!inputText.trim()}
                        className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white rounded-lg px-4 h-10 flex shrink-0 items-center justify-center font-medium transition-colors"
                    >
                        Send
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FullChatPanel;
