const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/serendib-guides';
const UserSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.model('User', UserSchema);

async function fixNuwanRole() {
    try {
        await mongoose.connect(MONGODB_URI);
        const res = await User.updateOne(
            { name: /nuwan/i },
            { $set: { role: 'tourist' } }
        );
        console.log('Modified:', res.modifiedCount);
    } catch (e) { console.error(e); } finally { await mongoose.disconnect(); }
}
fixNuwanRole();
