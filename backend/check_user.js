const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/serendib-guides';

const UserSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.model('User', UserSchema);

async function checkUser() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const user = await User.findOne({
            $or: [
                { name: { $regex: /nuwan/i } },
                { email: { $regex: /nuwan/i } }
            ]
        });

        if (user) {
            console.log('User found:', JSON.stringify(user, null, 2));
        } else {
            console.log('User Nuwan not found');
            const allUsers = await User.find({}, 'name email role');
            console.log('All users:', allUsers);
        }

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

checkUser();
