import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Attraction from '@/models/attraction.model';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectDB();

        const attraction = await Attraction.findById(params.id).lean();

        if (!attraction) {
            return NextResponse.json({ error: 'Attraction not found' }, { status: 404 });
        }

        return NextResponse.json({ attraction });
    } catch (error: any) {
        console.error('Error fetching attraction:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch attraction' },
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

        const attraction = await Attraction.findByIdAndUpdate(params.id, body, {
            new: true,
            runValidators: true,
        });

        if (!attraction) {
            return NextResponse.json({ error: 'Attraction not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Attraction updated successfully', attraction });
    } catch (error: any) {
        console.error('Error updating attraction:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to update attraction' },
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

        const attraction = await Attraction.findByIdAndDelete(params.id);

        if (!attraction) {
            return NextResponse.json({ error: 'Attraction not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Attraction deleted successfully' });
    } catch (error: any) {
        console.error('Error deleting attraction:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to delete attraction' },
            { status: 500 }
        );
    }
}
