const fs = require('fs');
const path = require('path');

// Ensure fetch is available (Node 18+)
if (!global.fetch) {
    console.error("Fetch API not found. Please use Node 18+");
    process.exit(1);
}

const BASE_URL = 'http://localhost:5001/api';
const EMAIL = `verify_${Date.now()}@test.com`;
const PASSWORD = 'password123';
let TOKEN = '';

async function runVerification() {
    try {
        console.log("1. Registering User...");
        const regRes = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: "Verify", email: EMAIL, password: PASSWORD })
        });
        const regData = await regRes.json();
        if (!regRes.ok) throw new Error(`Registration failed: ${regData.message || JSON.stringify(regData)}`);

        // Login to get token
        console.log("2. Logging in...");
        const loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: EMAIL, password: PASSWORD })
        });
        const loginData = await loginRes.json();
        if (!loginRes.ok) throw new Error(`Login failed: ${loginData.message}`);
        TOKEN = loginData.token;
        console.log("   Token acquired.");

        // Create dummy image file
        const imagePath = path.join(__dirname, 'test_img.jpg');
        fs.writeFileSync(imagePath, 'dummy image content');
        // Note: Multer might reject this if it checks magic numbers, but our middleware only checks extension and mime type (mapped from ext usually or header). 
        // Actually our middleware checks: fileTypes.test(path.extname(file.originalname).toLowerCase()) AND fileTypes.test(file.mimetype).
        // Standard client fetch/form-data sets mimetype based on extension if not provided.
        // But simply writing text might fail magic number checks if any real validation library is used. 
        // Our middleware:
        /*
        const fileFilter = (req, file, cb) => {
            const fileTypes = /jpeg|jpg|png|webp/;
            const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
            const mimetype = fileTypes.test(file.mimetype);
            if (extname && mimetype) cb(null, true); ...
        };
        */
        // This relies on req mimetype which is set by the sender.

        // We need a proper FormData implementation.
        // In Node 20+, FormData is global.
        console.log("3. Preparing Upload...");
        const formData = new FormData();
        formData.append('name', "Verified Hotel");
        formData.append('location', "Test City");
        formData.append('type', "Hotel");
        formData.append('rooms', "10");
        formData.append('pricePerNight', "150");
        formData.append('description', "Verification description");

        // Create a Blob/File from the dummy content
        // Note: We need a real image if we want to be safe, but let's try with a blob of text named .jpg
        const fileContent = fs.readFileSync(imagePath);
        const file = new Blob([fileContent], { type: 'image/jpeg' });
        formData.append('images', file, 'test_img.jpg');

        console.log("4. Uploading to /hotels...");
        const uploadRes = await fetch(`${BASE_URL}/hotels`, {
            method: 'POST',
            headers: {
                'x-auth-token': TOKEN
            },
            body: formData
        });

        const uploadData = await uploadRes.json();

        if (!uploadRes.ok) {
            // If it fails, it might be the mimetype check or Multer not processing Blob correctly from Node fetch
            console.log("Upload response status:", uploadRes.status);
            console.log("Upload response body:", uploadData);
            throw new Error(`Upload failed: ${uploadData.message || JSON.stringify(uploadData)}`);
        }

        console.log("   Upload successful!");
        console.log("   Response:", uploadData);

        if (uploadData.images && uploadData.images.length > 0) {
            console.log(`   Image saved at: ${uploadData.images[0]}`);

            // 5. Verify Static File Access
            const imgUrl = `http://localhost:5001${uploadData.images[0]}`;
            console.log(`5. Verifying Static Access at ${imgUrl}...`);
            const staticRes = await fetch(imgUrl);
            if (staticRes.ok) {
                console.log("   Static file verified!");
            } else {
                console.error("   Failed to access static file:", staticRes.status);
            }
        } else {
            console.error("   No images returned in response.");
        }

    } catch (err) {
        console.error("Verification Failed:", err);
    } finally {
        // Clean up
        if (fs.existsSync('test_img.jpg')) fs.unlinkSync('test_img.jpg');
    }
}

runVerification();
