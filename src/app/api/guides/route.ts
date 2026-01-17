import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/user.model';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const expertise = searchParams.get('expertise');
        const language = searchParams.get('language');
        const city = searchParams.get('city');
        const available = searchParams.get('available');
        const limit = parseInt(searchParams.get('limit') || '20');
        const page = parseInt(searchParams.get('page') || '1');

        const query: any = { role: 'guide' };
        const count = await User.countDocuments(query);

        if (expertise) {
            query.expertise = expertise;
        }

        if (language) {
            query.languages = language;
        }

        if (city) {
            query['location.city'] = new RegExp(city, 'i');
        }

        if (available === 'true') {
            query.available = true;
        }

        const skip = (page - 1) * limit;

        const guides = await User.find(query)
            .select('-password') // Exclude password
            .sort({ verified: -1, createdAt: -1 })
            .limit(limit)
            .skip(skip)
            .lean();

        const total = await User.countDocuments(query);

        return NextResponse.json({
            guides,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit),
            },
        });
    } catch (error: any) {
        console.error('Error fetching guides:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch guides' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();

        const body = await request.json();

        const guide = await User.create({ ...body, role: 'guide' });

        return NextResponse.json(
            { message: 'Guide created successfully', guide },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('Error creating guide:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create guide' },
            { status: 500 }
        );
    }
}
