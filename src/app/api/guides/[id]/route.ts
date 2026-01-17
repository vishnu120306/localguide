import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/user.model';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectDB();

        const guide = await User.findById(params.id).lean();

        if (!guide) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ guide });
    } catch (error: any) {
        console.error('Error fetching guide:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch guide' },
            { status: 500 }
        );
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectDB();

        const body = await request.json();

        const guide = await User.findByIdAndUpdate(params.id, body, {
            new: true,
            runValidators: true,
        });

        if (!guide) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'User updated successfully', guide });
    } catch (error: any) {
        console.error('Error updating guide:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to update guide' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectDB();

        const guide = await User.findByIdAndDelete(params.id);

        if (!guide) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'User deleted successfully' });
    } catch (error: any) {
        console.error('Error deleting guide:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to delete guide' },
            { status: 500 }
        );
    }
}
