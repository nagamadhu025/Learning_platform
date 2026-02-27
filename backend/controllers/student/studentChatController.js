const Message = require('../../models/Message');
const Course = require('../../models/Course');

// @desc    Get course messages with pagination
// @route   GET /api/student/chat/:courseId
// @access  Private
const getCourseMessages = async (req, res) => {
    try {
        const { courseId } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const skip = (page - 1) * limit;

        // Check if student is enrolled (BYPASSED FOR MOCK DATA DEMO)
        // if (req.user.role === 'student' && !req.user.enrolledCourses.includes(courseId)) {
        //     return res.status(403).json({ message: 'Not authorized to access this course chat' });
        // }

        const messages = await Message.find({ course: courseId })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .populate('sender', 'name avatar')
            .populate({
                path: 'replyTo',
                select: 'text sender isDeleted',
                populate: { path: 'sender', select: 'name' }
            });

        let returnedMessages = messages.reverse(); // Send oldest first in the batch

        // Inject Fake Data if DB is empty for demo purposes
        if (returnedMessages.length === 0 && page === 1) {
            returnedMessages = [
                {
                    _id: 'mock1',
                    course: courseId,
                    sender: { _id: 'sender1', name: 'Rahul Sharma (Student)', avatar: '' },
                    text: 'Hello! I just joined this course. Does anyone want to form a study group?',
                    type: 'text',
                    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
                },
                {
                    _id: 'mock2',
                    course: courseId,
                    sender: { _id: 'sender2', name: 'Priya Patel (Student)', avatar: '' },
                    text: 'Yes count me in! I am struggling a bit with the latest physics chapter.',
                    type: 'text',
                    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
                },
                {
                    _id: 'mock3',
                    course: courseId,
                    sender: { _id: 'sender1', name: 'Rahul Sharma (Student)', avatar: '' },
                    text: 'Can someone explain how to calculate angular momentum correctly? The formula sheet is confusing.',
                    type: 'question',
                    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
                },
                {
                    _id: 'mock4',
                    course: courseId,
                    sender: { _id: 'inst1', name: 'Dr. HC Verma (Instructor)', avatar: '' },
                    text: 'Hi Rahul, please refer to chapter 3 video at 15:20 where I explain the Right Hand Rule and the L = Iω formula with 3 examples.',
                    type: 'text',
                    replyTo: { text: 'Can someone explain how to calculate angular momentum correctly? The formula sheet is confusing.', sender: { name: 'Rahul Sharma (Student)' } },
                    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
                    likes: ['user1', 'user2', 'user3']
                }
            ];
        }

        res.json({
            messages: returnedMessages,
            page,
            pages: Math.ceil(total / limit) || 1,
            total: total || returnedMessages.length,
        });
    } catch (error) {
        console.error('Error fetching course messages:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get pinned messages for a course
// @route   GET /api/student/chat/:courseId/pinned
// @access  Private
const getPinnedMessages = async (req, res) => {
    try {
        const { courseId } = req.params;

        // Check enrollment (BYPASSED FOR MOCK DATA DEMO)
        // if (req.user.role === 'student' && !req.user.enrolledCourses.includes(courseId)) {
        //     return res.status(403).json({ message: 'Not authorized' });
        // }

        let pinnedMessages = await Message.find({ course: courseId, isPinned: true })
            .sort({ createdAt: -1 })
            .populate('sender', 'name avatar');

        if (pinnedMessages.length === 0) {
            pinnedMessages = [
                {
                    _id: 'mock5',
                    course: courseId,
                    sender: { _id: 'inst1', name: 'Dr. HC Verma (Instructor)', avatar: '' },
                    text: '🚨 EXAM UPDATE: The mock test for chapters 1-3 will be unlocked this Sunday. Please make sure you have submitted all assignments before then!',
                    type: 'text',
                    isPinned: true,
                    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
                }
            ];
        }

        res.json(pinnedMessages);
    } catch (error) {
        console.error('Error fetching pinned messages:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete a message
// @route   DELETE /api/student/chat/:courseId/:messageId
// @access  Private (Admin/Instructor)
const deleteMessage = async (req, res) => {
    try {
        const { courseId, messageId } = req.params;

        if (req.user.role === 'student') {
            return res.status(403).json({ message: 'Students cannot delete messages' });
        }

        const message = await Message.findById(messageId);
        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }

        message.isDeleted = true;
        message.text = 'This message was deleted';
        message.imageUrl = null;
        await message.save();

        res.json({ message: 'Message deleted successfully', deletedMessage: message });
    } catch (error) {
        console.error('Error deleting message:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getCourseMessages,
    getPinnedMessages,
    deleteMessage,
};
