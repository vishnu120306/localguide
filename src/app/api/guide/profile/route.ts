import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth.config';
import connectDB from '@/lib/mongodb';
import User from '@/models/user.model';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any).role !== 'guide') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const guide = await User.findById((session.user as any).id).select('-password');

        if (!guide) {
            return NextResponse.json({ error: 'Guide not found' }, { status: 404 });
        }

        return NextResponse.json(guide);
    } catch (error: any) {
        console.error('Error fetching guide profile:', error);
        return NextResponse.json({ error: error.message || 'Failed to fetch profile' }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || (session.user as any).role !== 'guide') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { bio, expertise, languages, experience, pricePerDay, city, available } = body;

        await connectDB();
        const guide = await User.findByIdAndUpdate(
            (session.user as any).id,
            {
                $set: {
                    bio,
                    expertise,
                    languages,
                    experience,
                    pricePerDay,
                    'location.city': city,
                    available
                }
            },
            { new: true, runValidators: true }
        ).select('-password');

        if (!guide) {
            return NextResponse.json({ error: 'Guide not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Profile updated successfully', guide });
    } catch (error: any) {
        console.error('Error updating guide profile:', error);
        return NextResponse.json({ error: error.message || 'Failed to update profile' }, { status: 500 });
    }
}
