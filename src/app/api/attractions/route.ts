import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Attraction from '@/models/attraction.model';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const city = searchParams.get('city');
        const featured = searchParams.get('featured');
        const limit = parseInt(searchParams.get('limit') || '20');
        const page = parseInt(searchParams.get('page') || '1');

        const query: any = {};

        if (category) {
            query.category = category;
        }

        if (city) {
            query['location.city'] = new RegExp(city, 'i');
        }

        if (featured === 'true') {
            query.featured = true;
        }

        const skip = (page - 1) * limit;

        const attractions = await Attraction.find(query)
            .sort({ averageRating: -1, createdAt: -1 })
            .limit(limit)
            .skip(skip)
            .lean();

        const total = await Attraction.countDocuments(query);

        return NextResponse.json({
            attractions,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit),
            },
        });
    } catch (error: any) {
        console.error('Error fetching attractions:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch attractions' },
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

        const attraction = await Attraction.create(body);

        return NextResponse.json(
            { message: 'Attraction created successfully', attraction },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('Error creating attraction:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create attraction' },
            { status: 500 }
        );
    }
}
