import connectDB from '../lib/mongodb';
import User from '../models/user.model';

async function deleteTestGuide() {
    try {
        await connectDB();

        const result = await User.deleteOne({ email: 'test.guide@localguide.com' });

        if (result.deletedCount === 1) {
            console.log('✅ Test guide (Vikram Singh) deleted successfully.');
        } else {
            console.log('⚠️ Test guide not found or already deleted.');
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Error deleting test guide:', error);
        process.exit(1);
    }
}

deleteTestGuide();
