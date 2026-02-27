import { useState, useEffect, useCallback } from 'react';
import { useSocket } from '../context/SocketContext';
import axios from 'axios';
import { useSelector } from 'react-redux';

export const useChat = (courseId) => {
    const socket = useSocket();
    const { token } = useSelector((state) => state.auth);
    const [messages, setMessages] = useState([]);
    const [onlineCount, setOnlineCount] = useState(0);
    const [pinnedMessages, setPinnedMessages] = useState([]);
    const [typingUsers, setTypingUsers] = useState({});
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    // REST API configuration
    const api = axios.create({
        baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/student/chat`,
        headers: { Authorization: `Bearer ${token}` }
    });

    const fetchMessages = useCallback(async (pageNum = 1) => {
        if (!courseId) return;
        setIsLoading(true);
        try {
            const { data } = await api.get(`/${courseId}?page=${pageNum}`);
            if (pageNum === 1) {
                setMessages(data.messages || data.data || []);
            } else {
                setMessages(prev => [...(data.messages || data.data || []), ...prev]);
            }
            setHasMore(pageNum < (data.pages || 1));
            setPage(pageNum);
        } catch (error) {
            console.error('Failed to fetch messages:', error);
        } finally {
            setIsLoading(false);
        }
    }, [courseId, token]);

    const fetchPinnedMessages = useCallback(async () => {
        if (!courseId) return;
        try {
            const { data } = await api.get(`/${courseId}/pinned`);
            setPinnedMessages(data.data || data || []);
        } catch (error) {
            console.error('Failed to fetch pinned messages:', error);
        }
    }, [courseId, token]);

    useEffect(() => {
        if (courseId && token) {
            fetchMessages(1);
            fetchPinnedMessages();
        }
    }, [courseId, fetchMessages, fetchPinnedMessages, token]);

    // Socket listeners
    useEffect(() => {
        if (!socket || !courseId) return;

        socket.emit('join_room', { courseId });

        const handleRoomInfo = ({ onlineCount }) => setOnlineCount(onlineCount);

        const handleReceiveMessage = (msg) => {
            setMessages(prev => [...prev, msg]);
            // If message is new and we're scrolled down, we could auto-scroll here (handled in UI component)
        };

        const handleMessageUpdated = (updatedMsg) => {
            setMessages(prev => prev.map(m => m._id === updatedMsg._id ? updatedMsg : m));
            if (updatedMsg.isPinned) {
                setPinnedMessages(prev => [...prev.filter(m => m._id !== updatedMsg._id), updatedMsg]);
            } else {
                setPinnedMessages(prev => prev.filter(m => m._id !== updatedMsg._id));
            }
        };

        const handleMessageDeleted = (msgId) => {
            setMessages(prev => prev.map(m => m._id === msgId ? { ...m, isDeleted: true, text: 'This message was deleted', imageUrl: null } : m));
            setPinnedMessages(prev => prev.filter(m => m._id !== msgId));
        };

        const handleUserTyping = ({ userId, name, isTyping }) => {
            setTypingUsers(prev => {
                const updated = { ...prev };
                if (isTyping) {
                    updated[userId] = name;
                } else {
                    delete updated[userId];
                }
                return updated;
            });
        };

        socket.on('room_info', handleRoomInfo);
        socket.on('receive_message', handleReceiveMessage);
        socket.on('message_updated', handleMessageUpdated);
        socket.on('messageDeleted', handleMessageDeleted); // From REST or broadcast
        socket.on('user_typing', handleUserTyping);

        return () => {
            socket.off('room_info', handleRoomInfo);
            socket.off('receive_message', handleReceiveMessage);
            socket.off('message_updated', handleMessageUpdated);
            socket.off('messageDeleted', handleMessageDeleted);
            socket.off('user_typing', handleUserTyping);
        };
    }, [socket, courseId]);

    // Actions
    const sendMessage = useCallback((text, replyTo = null, type = 'text', imageUrl = null) => {
        if (!socket || !courseId) return;
        socket.emit('send_message', { courseId, text, type, imageUrl, replyTo });
    }, [socket, courseId]);

    const likeMessage = useCallback((messageId) => {
        if (!socket || !courseId) return;
        socket.emit('like_message', { courseId, messageId });
    }, [socket, courseId]);

    const setTyping = useCallback((isTyping) => {
        if (!socket || !courseId) return;
        socket.emit('typing', { courseId, isTyping });
    }, [socket, courseId]);

    const loadMore = useCallback(() => {
        if (hasMore && !isLoading) {
            fetchMessages(page + 1);
        }
    }, [hasMore, isLoading, page, fetchMessages]);

    return {
        messages,
        onlineCount,
        pinnedMessages,
        typingUsers,
        hasMore,
        isLoading,
        sendMessage,
        likeMessage,
        setTyping,
        loadMore,
    };
};
