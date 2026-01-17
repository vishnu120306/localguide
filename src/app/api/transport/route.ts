import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Transport from '@/models/transport.model';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');
        const city = searchParams.get('city');
        const limit = parseInt(searchParams.get('limit') || '20');
        const page = parseInt(searchParams.get('page') || '1');

        const query: any = {};

        if (type) {
            query.type = type;
        }

        if (city) {
            query['location.city'] = new RegExp(city, 'i');
        }

        const skip = (page - 1) * limit;

        const transports = await Transport.find(query)
            .sort({ type: 1, name: 1 })
            .limit(limit)
            .skip(skip)
            .lean();

        const total = await Transport.countDocuments(query);

        return NextResponse.json({
            transports,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit),
            },
        });
    } catch (error: any) {
        console.error('Error fetching transports:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch transports' },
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

        const transport = await Transport.create(body);

        return NextResponse.json(
            { message: 'Transport created successfully', transport },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('Error creating transport:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create transport' },
            { status: 500 }
        );
    }
}
