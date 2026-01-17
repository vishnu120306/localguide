import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Event from '@/models/event.model';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const city = searchParams.get('city');
        const upcoming = searchParams.get('upcoming');
        const limit = parseInt(searchParams.get('limit') || '20');
        const page = parseInt(searchParams.get('page') || '1');

        const query: any = {};

        if (category) {
            query.category = category;
        }

        if (city) {
            query['location.city'] = new RegExp(city, 'i');
        }

        if (upcoming === 'true') {
            query.startDate = { $gte: new Date() };
        }

        const skip = (page - 1) * limit;

        const events = await Event.find(query)
            .sort({ startDate: 1 })
            .limit(limit)
            .skip(skip)
            .lean();

        const total = await Event.countDocuments(query);

        return NextResponse.json({
            events,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit),
            },
        });
    } catch (error: any) {
        console.error('Error fetching events:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch events' },
            { status: 500 }
        );
    }
}

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth.config';

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || (session.user as any).role !== 'guide') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();

        const body = await request.json();

        const event = await Event.create(body);

        return NextResponse.json(
            { message: 'Event created successfully', event },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('Error creating event:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create event' },
            { status: 500 }
        );
    }
}
