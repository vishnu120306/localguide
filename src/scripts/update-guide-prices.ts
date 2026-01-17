import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

// Manual env parsing
let MONGODB_URI = 'mongodb://localhost:27017/local-tourism-guide';
try {
    const envLocal = fs.readFileSync(path.join(process.cwd(), '.env.local'), 'utf8');
    const found = envLocal.split('\n').find(line => line.startsWith('MONGODB_URI='))?.split('=')[1]?.trim();
    if (found) MONGODB_URI = found;
} catch (e) { }

if (!MONGODB_URI) {
    console.error('MONGODB_URI is not defined in .env.local');
    process.exit(1);
}

// Minimal User Schema for updating
const UserSchema = new mongoose.Schema({
    role: String,
    pricePerDay: Number
}, { strict: false });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function updateGuidePrices() {
    try {
        await mongoose.connect(MONGODB_URI as string);
        console.log('Connected to MongoDB');

        const result = await User.updateMany(
            { role: 'guide' },
            { $set: { pricePerDay: 800 } }
        );

        console.log(`Successfully updated ${result.modifiedCount} guides to 800/day.`);
        process.exit(0);
    } catch (error) {
        console.error('Error updating guide prices:', error);
        process.exit(1);
    }
}

updateGuidePrices();
