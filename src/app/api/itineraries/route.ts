import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Itinerary from '@/models/itinerary.model';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const status = searchParams.get('status');

        const query: any = {};

        if (userId) {
            query.user = userId;
        }

        if (status) {
            query.status = status;
        }

        const itineraries = await Itinerary.find(query)
            .populate('guide', 'name profilePicture expertise')
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({ itineraries });
    } catch (error: any) {
        console.error('Error fetching itineraries:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch itineraries' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();

        const body = await request.json();

        const itinerary = await Itinerary.create(body);

        const populatedItinerary = await Itinerary.findById(itinerary._id)
            .populate('guide', 'name profilePicture expertise');

        return NextResponse.json(
            { message: 'Itinerary created successfully', itinerary: populatedItinerary },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('Error creating itinerary:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create itinerary' },
            { status: 500 }
        );
    }
}
