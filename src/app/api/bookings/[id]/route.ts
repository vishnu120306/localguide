import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Booking from '@/models/booking.model';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth.config';

export async function PUT(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = params;
        const body = await req.json();

        await connectDB();

        // Find the booking
        const booking = await Booking.findById(id);

        if (!booking) {
            return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
        }

        // Logic to verify if the user CAN update this booking
        // 1. User is the assigned guide
        // 2. User is the creator (maybe creator can cancel?)
        // 3. Admin (not implemented yet)

        // Ideally we check against session.user.id. Since session usually has email, lookup user.
        const User = (await import('@/models/user.model')).default;
        const currentUser = await User.findOne({ email: session.user.email });

        if (!currentUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const isGuide = booking.guide && booking.guide.toString() === currentUser._id.toString();
        const isOwner = booking.user.toString() === currentUser._id.toString();

        if (!isGuide && !isOwner) {
            return NextResponse.json({ error: 'Not authorized to modify this booking' }, { status: 403 });
        }

        // Update fields allowed
        if (body.status) {
            booking.status = body.status;
        }

        await booking.save();

        return NextResponse.json(booking);
    } catch (error: any) {
        console.error('Error updating booking:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
