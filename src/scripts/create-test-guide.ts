import connectDB from '../lib/mongodb';
import User from '../models/user.model';
import bcrypt from 'bcryptjs';

async function createTestGuide() {
    try {
        await connectDB();

        // Check if guide already exists
        const existing = await User.findOne({ email: 'test.guide@localguide.com' });
        if (existing) {
            console.log('Test guide already exists');
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash('password123', 10);

        const guide = await User.create({
            name: 'Vikram Singh',
            email: 'test.guide@localguide.com',
            password: hashedPassword,
            role: 'guide',
            bio: 'I am a passionate local guide with 5 years of experience in heritage and mountain tours. I love sharing the hidden gems of my city.',
            profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=3200&auto=format&fit=crop',
            expertise: ['Heritage Walks', 'Mountain Trekking'],
            languages: ['English', 'Hindi'],
            location: {
                city: 'Munnar',
                state: 'Kerala',
                country: 'India'
            },
            experience: 5,
            pricePerDay: 1500,
            verified: true,
            available: true
        });

        console.log('✅ Test guide created successfully:', guide.name);
        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating test guide:', error);
        process.exit(1);
    }
}

createTestGuide();
