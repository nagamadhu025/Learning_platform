const bcrypt = require('bcryptjs');

const users = [
    {
        name: 'Admin User',
        email: 'admin@learning.com',
        password: 'password123',
        role: 'admin',
        isVerified: true,
    },
    {
        name: 'John Instructor',
        email: 'john@learning.com',
        password: 'password123',
        role: 'instructor',
        isVerified: true,
    },
    {
        name: 'Jane Student',
        email: 'jane@learning.com',
        password: 'password123',
        role: 'student',
        isVerified: true,
    },
    {
        name: 'Mike Smith',
        email: 'mike@learning.com',
        password: 'password123',
        role: 'student',
        isVerified: true,
    },
    {
        name: 'Sarah Connor',
        email: 'sarah@learning.com',
        password: 'password123',
        role: 'student',
        isVerified: true,
    },
];

module.exports = users;
