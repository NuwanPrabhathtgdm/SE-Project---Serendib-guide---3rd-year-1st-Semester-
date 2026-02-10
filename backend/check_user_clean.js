const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/serendib-guides';

const UserSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.model('User', UserSchema);

async function checkUser() {
    try {
        await mongoose.connect(MONGODB_URI);
        const user = await User.findOne({ name: /nuwan/i });
        if (user) {
            console.log('Name:', user.name);
            console.log('Email:', user.email);
            console.log('Role:', user.role);
        } else {
            console.log('User not found');
        }
    } catch (e) { console.error(e); } finally { await mongoose.disconnect(); }
}
checkUser();
