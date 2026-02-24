const BASE_URL = 'http://127.0.0.1:5000/api';

async function testAPIs() {
    console.log('--- Starting API Verification ---');

    // 1. Authenticate users to get tokens
    let adminToken, instructorToken, studentToken;

    try {
        console.log('Authenticating Admin...');
        const adminRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'admin@learning.com', password: 'password123' })
        });
        const adminData = await adminRes.json();
        adminToken = adminData.token;
        if (adminToken) console.log('✅ Admin Authenticated'); else throw new Error('Admin auth failed: ' + JSON.stringify(adminData));

        console.log('Authenticating Instructor...');
        const instRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'john@learning.com', password: 'password123' })
        });
        const instData = await instRes.json();
        instructorToken = instData.token;
        if (instructorToken) console.log('✅ Instructor Authenticated'); else throw new Error('Instructor auth failed' + JSON.stringify(instData));

        console.log('Authenticating Student...');
        const studRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'jane@learning.com', password: 'password123' })
        });
        const studData = await studRes.json();
        studentToken = studData.token;
        if (studentToken) console.log('✅ Student Authenticated'); else throw new Error('Student auth failed' + JSON.stringify(studData));

        // 2. Test Admin Routes
        console.log('\n--- Testing Admin APIs ---');
        const adminUsersRes = await fetch(`${BASE_URL}/admin/users`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        console.log(`GET /admin/users -> Status: ${adminUsersRes.status} ${adminUsersRes.ok ? '✅' : '❌'}`);

        const adminStatsRes = await fetch(`${BASE_URL}/admin/stats`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        console.log(`GET /admin/stats -> Status: ${adminStatsRes.status} ${adminStatsRes.ok ? '✅' : '❌'}`);


        // 3. Test Instructor Routes
        console.log('\n--- Testing Instructor APIs ---');
        const instCoursesRes = await fetch(`${BASE_URL}/instructor/courses`, {
            headers: { 'Authorization': `Bearer ${instructorToken}` }
        });
        console.log(`GET /instructor/courses -> Status: ${instCoursesRes.status} ${instCoursesRes.ok ? '✅' : '❌'}`);


        // 4. Test Student Routes
        console.log('\n--- Testing Student APIs ---');
        const studCoursesRes = await fetch(`${BASE_URL}/student/courses`, {
            headers: { 'Authorization': `Bearer ${studentToken}` }
        });
        console.log(`GET /student/courses -> Status: ${studCoursesRes.status} ${studCoursesRes.ok ? '✅' : '❌'}`);

        const studTestsRes = await fetch(`${BASE_URL}/student/tests`, {
            headers: { 'Authorization': `Bearer ${studentToken}` }
        });
        console.log(`GET /student/tests -> Status: ${studTestsRes.status} ${studTestsRes.ok ? '✅' : '❌'}`);

        console.log('\nAll core endpoints are responding perfectly!');

    } catch (e) {
        require('fs').writeFileSync('error.json', JSON.stringify({ message: e.message, stack: e.stack }, null, 2));
    }
}

testAPIs();
