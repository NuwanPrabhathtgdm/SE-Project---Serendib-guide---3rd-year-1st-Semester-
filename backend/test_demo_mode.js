const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

async function testDemoMode() {
    const API_URL = 'http://localhost:5001/api';

    console.log('--- Testing Drivers API (Demo Mode) ---');

    try {
        // 1. Get initial drivers
        let res = await axios.get(`${API_URL}/drivers`);
        const initialCount = res.data.length;
        console.log(`Initial drivers count: ${initialCount}`);

        // 2. Login (mock) to get token
        res = await axios.post(`${API_URL}/auth/login`, {
            email: 'test@example.com',
            password: 'password123'
        });
        const token = res.data.token;
        console.log('Got mock token:', token);

        // 3. Add new driver
        const form = new FormData();
        form.append('name', 'Test Driver');
        form.append('location', 'Test City');
        form.append('vehicleType', 'Car');
        form.append('vehicleModel', 'Tesla');
        form.append('pricePerDay', 100);

        // Use a dummy file or skip file for now (logic handles optional file)
        // form.append('image', fs.createReadStream('path/to/image.jpg')); 

        res = await axios.post(`${API_URL}/drivers`, form, {
            headers: {
                ...form.getHeaders(),
                'x-auth-token': token
            }
        });
        console.log('Added driver:', res.data.name);

        // 4. Get drivers again
        res = await axios.get(`${API_URL}/drivers`);
        const newCount = res.data.length;
        console.log(`New drivers count: ${newCount}`);

        if (newCount === initialCount + 1) {
            console.log('SUCCESS: Driver added and persisted in memory.');
        } else {
            console.error('FAILURE: Driver count did not increment.');
        }

    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

testDemoMode();
