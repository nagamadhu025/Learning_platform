import React from 'react';

export const TypingIndicator = ({ typingUsers }) => {
    const users = Object.values(typingUsers);

    if (users.length === 0) return null;

    let textStr = '';
    if (users.length === 1) textStr = `${users[0]} is typing`;
    else if (users.length === 2) textStr = `${users[0]} and ${users[1]} are typing`;
    else textStr = 'Several people are typing';

    return (
        <div className="flex items-center text-xs text-slate-400 px-4 py-1 italic w-full">
            <span>{textStr}</span>
            <div className="flex ml-2 gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-300"></div>
            </div>
        </div>
    );
};

export const PinnedMessage = ({ messages }) => {
    if (!messages || messages.length === 0) return null;

    // Show only the most recently pinned message, you could support a carousel if needed
    const msg = messages[0];

    return (
        <div className="bg-amber-900/30 border-b border-amber-500/50 p-3 flex flex-col w-full text-sm shrink-0">
            <div className="flex items-center gap-2 text-amber-500 font-semibold mb-1 text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                Pinned Message
            </div>
            <div className="text-slate-200 pl-6 border-l-2 border-amber-500/30 line-clamp-2">
                <span className="font-semibold mr-1">{msg.sender?.name}:</span>
                {msg.text}
            </div>
        </div>
    );
};
