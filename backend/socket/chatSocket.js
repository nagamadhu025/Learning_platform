const socketIo = require('socket.io');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Course = require('../models/Course');
const Message = require('../models/Message');

const getFakeOnlineCount = (courseId, realCount) => {
    if (!courseId) return realCount;
    // Generate a consistent pseudo-random number based on courseId
    let hash = 0;
    for (let i = 0; i < courseId.length; i++) {
        hash = courseId.charCodeAt(i) + ((hash << 5) - hash);
    }
    const fakeBase = Math.abs(hash % 300) + 45; // 45 to 345 fake online students
    return fakeBase + realCount;
};

const initSocket = (server, app) => {
    const io = socketIo(server, {
        cors: {
            origin: '*', // Adjust according to frontend URL
            methods: ['GET', 'POST'],
        },
    });

    app.locals.io = io;

    // Authentication Middleware
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth?.token;
            if (!token) {
                return next(new Error('Authentication error: Token missing'));
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.id).select('-password');
            if (!user) {
                return next(new Error('Authentication error: User not found'));
            }

            socket.user = user;
            next();
        } catch (error) {
            next(new Error('Authentication error: Invalid token'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`User connected to chat socket: ${socket.user.name} (${socket.user._id})`);

        // Join Course Room
        socket.on('join_room', async ({ courseId }) => {
            try {
                // Verify if user is enrolled or is admin/instructor
                let canAccess = false;
                if (socket.user.role === 'admin') canAccess = true;
                if (socket.user.role === 'instructor') {
                    const course = await Course.findById(courseId);
                    if (course && course.instructor.toString() === socket.user._id.toString()) {
                        canAccess = true;
                    }
                }
                if (socket.user.role === 'student' && socket.user.enrolledCourses.includes(courseId)) {
                    canAccess = true;
                }

                // Bypass access check for mock data demo
                canAccess = true;

                if (!canAccess) {
                    socket.emit('error', 'Not authorized to join this course chat');
                    return;
                }

                socket.join(`course_${courseId}`);
                socket.courseId = courseId; // track current room

                // Send back confirmation and online count
                const clients = io.sockets.adapter.rooms.get(`course_${courseId}`);
                const realCount = clients ? clients.size : 0;
                const onlineCount = getFakeOnlineCount(courseId, realCount);

                io.to(`course_${courseId}`).emit('room_info', {
                    courseId,
                    onlineCount,
                });

            } catch (error) {
                console.error('Join room error:', error);
            }
        });

        // Send Message
        socket.on('send_message', async ({ courseId, text, type = 'text', imageUrl, replyTo }) => {
            try {
                if (!socket.rooms.has(`course_${courseId}`)) {
                    return socket.emit('error', 'You must join the room first');
                }

                const message = await Message.create({
                    course: courseId,
                    sender: socket.user._id,
                    text,
                    type,
                    imageUrl,
                    replyTo: replyTo || null,
                });

                const populatedMessage = await Message.findById(message._id)
                    .populate('sender', 'name')
                    .populate({
                        path: 'replyTo',
                        select: 'text sender',
                        populate: { path: 'sender', select: 'name' }
                    });

                io.to(`course_${courseId}`).emit('receive_message', populatedMessage);

            } catch (error) {
                console.error('Send message error:', error);
                socket.emit('error', 'Could not send message');
            }
        });

        // Like Message
        socket.on('like_message', async ({ courseId, messageId }) => {
            try {
                const message = await Message.findById(messageId);
                if (!message) return;

                const hasLiked = message.likes.includes(socket.user._id);
                if (hasLiked) {
                    message.likes = message.likes.filter((id) => id.toString() !== socket.user._id.toString());
                } else {
                    message.likes.push(socket.user._id);
                }

                await message.save();
                io.to(`course_${courseId}`).emit('message_updated', message);
            } catch (error) {
                console.error('Like message error:', error);
            }
        });

        // Pin Message (Instructor/Admin)
        socket.on('pin_message', async ({ courseId, messageId }) => {
            if (socket.user.role === 'student') return; // Students cannot pin

            try {
                const message = await Message.findById(messageId);
                if (!message) return;

                message.isPinned = !message.isPinned;
                await message.save();
                io.to(`course_${courseId}`).emit('message_updated', message);
            } catch (error) {
                console.error('Pin message error:', error);
            }
        });

        // Delete Message (Instructor/Admin)
        socket.on('delete_message_socket', async ({ courseId, messageId }) => {
            if (socket.user.role === 'student') return; // Students cannot delete

            try {
                const message = await Message.findById(messageId);
                if (!message) return;

                message.isDeleted = true;
                message.text = "This message was deleted";
                message.imageUrl = null;
                await message.save();
                io.to(`course_${courseId}`).emit('message_updated', message);
            } catch (error) {
                console.error('Delete message error:', error);
            }
        });

        // Typing Indicator
        socket.on('typing', ({ courseId, isTyping }) => {
            if (socket.rooms.has(`course_${courseId}`)) {
                socket.to(`course_${courseId}`).emit('user_typing', {
                    userId: socket.user._id,
                    name: socket.user.name,
                    isTyping
                });
            }
        });

        // Disconnect
        socket.on('disconnect', () => {
            console.log(`User disconnected from chat: ${socket.user.name}`);
            if (socket.courseId) {
                const clients = io.sockets.adapter.rooms.get(`course_${socket.courseId}`);
                const realCount = clients ? clients.size : 0;
                const onlineCount = getFakeOnlineCount(socket.courseId, realCount);
                io.to(`course_${socket.courseId}`).emit('room_info', {
                    courseId: socket.courseId,
                    onlineCount,
                });
            }
        });
    });
};

module.exports = { initSocket };
