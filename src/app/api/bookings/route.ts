import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Booking from '@/models/booking.model';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth.config'; // Ensure this path is correct based on your project structure

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user || !session.user.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const body = await req.json();

        // Basic validation
        if (!body.item || !body.itemType || !body.date || !body.guests) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Create booking
        // In a real app, we'd lookup the User ID from the email
        // For now, let's assume the frontend sends the user ID or we lookup via email if needed.
        // But better: use session to get user ID.
        // Since we don't have easy access to User ID in session (usually just email/name),
        // we might need to look it up.
        // Let's import User model to find the user by email.
        const User = (await import('@/models/user.model')).default;
        const user = await User.findOne({ email: session.user.email });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const newBooking = await Booking.create({
            ...body,
            user: user._id,
            // Assuming 'guide' field is passed in the body and refers to a User ID
            // If not provided, it will be undefined and not set, or you can set a default.
            // The instruction implies a guide field that references a User.
            // If body.guide is provided, it should be a User._id.
            ...(body.guide && { guide: body.guide }),
            status: body.guide ? 'Pending' : 'Confirmed'
        });

        return NextResponse.json(newBooking, { status: 201 });

    } catch (error: any) {
        console.error('Error creating booking:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user || !session.user.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();

        const User = (await import('@/models/user.model')).default;
        const user = await User.findOne({ email: session.user.email });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        let query = {};
        if (user.role === 'guide') {
            // If user is a guide, find bookings where they are the assigned guide
            // Note: We need to see if the User model has a link to the Guide model or if the User IS the guide.
            // Based on previous files, User has 'role: guide'. But there is also a separate Guide model.
            // The auth system likely links them or uses one.
            // Let's assume for now we look for bookings where 'guide' field matches a guide with this user's email
            // OR if the user ID matches the guide field (if guides are users).
            // Checking Guide model: it has email.
            const guideProfile = await User.findOne({ email: user.email, role: 'guide' });

            if (guideProfile) {
                query = { guide: guideProfile._id };
            } else {
                // Fallback: just show their own bookings
                query = { user: user._id };
            }
        } else {
            // Regular user: show their bookings
            query = { user: user._id };
        }

        const bookings = await Booking.find(query)
            .sort({ date: 1 })
            .populate('user', 'name email profilePicture')
            .populate('guide', 'name email profilePicture')
            .lean();

        return NextResponse.json(bookings);

    } catch (error: any) {
        console.error('Error fetching bookings:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
