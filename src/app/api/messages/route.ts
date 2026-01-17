import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Message from '@/models/message.model';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth.config';
import User from '@/models/user.model';

export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const bookingId = searchParams.get('bookingId');

        if (!bookingId) {
            return NextResponse.json({ error: 'Booking ID is required' }, { status: 400 });
        }

        await connectDB();

        // Fetch messages for the specified booking
        const messages = await Message.find({ booking: bookingId })
            .sort({ createdAt: 1 })
            .lean();

        return NextResponse.json(messages);
    } catch (error: any) {
        console.error('Error fetching messages:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch messages' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { bookingId, recipientId, content } = body;

        if (!bookingId || !recipientId || !content) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        await connectDB();

        // Get current user's ID
        const currentUser = await User.findOne({ email: session.user.email });
        if (!currentUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const message = await Message.create({
            booking: bookingId,
            sender: currentUser._id,
            recipient: recipientId,
            content,
        });

        return NextResponse.json(message, { status: 201 });
    } catch (error: any) {
        console.error('Error creating message:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create message' },
            { status: 500 }
        );
    }
}
