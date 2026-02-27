import React from 'react';
import { formatDistanceToNow, format } from 'date-fns';

const MessageBubble = ({ message, isOwnMessage, onReply, onLike }) => {
    // Determine the style based on who sent it and what type it is
    const bgClass = isOwnMessage ? 'bg-indigo-600' : 'bg-[#16213e]';
    const alignClass = isOwnMessage ? 'items-end' : 'items-start';
    const borderClass = message.type === 'question' ? 'border-l-4 border-amber-500' : '';

    // Format timestamp
    const msgDate = new Date(message.createdAt);
    const now = new Date();
    const timeDisplay = (now.getTime() - msgDate.getTime() < 86400000)
        ? formatDistanceToNow(msgDate, { addSuffix: true })
        : format(msgDate, 'MMM d, h:mm a');

    // Avatar generation
    const getAvatar = (user) => {
        if (user?.avatar) return <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full" />;
        const initial = user?.name ? user.name.charAt(0).toUpperCase() : '?';
        return (
            <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
                {initial}
            </div>
        );
    };

    return (
        <div className={`flex flex-col ${alignClass} mb-4 w-full group`}>
            {/* Sender Name if not own message */}
            {!isOwnMessage && (
                <div className="flex items-center gap-2 mb-1 ml-10">
                    <span className="text-xs font-semibold text-slate-300">{message.sender?.name || 'Unknown User'}</span>
                    <span className="text-[10px] text-slate-500">{timeDisplay}</span>
                </div>
            )}

            <div className={`flex gap-2 max-w-[85%] ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                {!isOwnMessage && getAvatar(message.sender)}

                {/* Bubble Container */}
                <div className="flex flex-col relative w-full">
                    {/* The Reply preview if applicable */}
                    {message.replyTo && !message.replyTo.isDeleted && (
                        <div className={`text-xs p-2 mb-1 rounded bg-black/20 text-slate-300 italic border-l-2 ${isOwnMessage ? 'border-indigo-400' : 'border-slate-500'} break-words`}>
                            <span className="font-semibold">{message.replyTo.sender?.name}: </span>
                            {message.replyTo.text.length > 50 ? `${message.replyTo.text.substring(0, 50)}...` : message.replyTo.text}
                        </div>
                    )}

                    {/* Main Bubble */}
                    <div className={`relative px-4 py-2 rounded-2xl ${bgClass} ${borderClass} text-sm text-white shadow-sm break-words`}>
                        {message.isDeleted ? (
                            <span className="italic text-slate-400">This message was deleted</span>
                        ) : (
                            <>
                                {message.type === 'question' && (
                                    <span className="absolute -top-2 -left-2 bg-amber-500 text-white text-xs w-5 h-5 flex flex-col items-center justify-center rounded-full font-bold shadow-md">
                                        Q
                                    </span>
                                )}
                                <p className="whitespace-pre-wrap">{message.text}</p>
                                {message.imageUrl && (
                                    <img src={message.imageUrl} alt="attachment" className="mt-2 rounded max-h-48 object-cover w-full" />
                                )}
                            </>
                        )}
                    </div>

                    {/* Footer / Actions */}
                    <div className={`flex items-center gap-3 mt-1 text-xs text-slate-500 ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                        {isOwnMessage && <span>{timeDisplay}</span>}

                        {!message.isDeleted && (
                            <button
                                onClick={() => onLike(message._id)}
                                className="flex items-center gap-1 hover:text-red-400 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                </svg>
                                <span>{message.likes?.length || 0}</span>
                            </button>
                        )}

                        {!message.isDeleted && (
                            <button
                                onClick={() => onReply(message)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-indigo-400"
                            >
                                Reply
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MessageBubble;
