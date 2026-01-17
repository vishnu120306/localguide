import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Review from '@/models/review.model';
import Attraction from '@/models/attraction.model';
import User from '@/models/user.model';

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const targetType = searchParams.get('targetType');
        const targetId = searchParams.get('targetId');
        const limit = parseInt(searchParams.get('limit') || '20');
        const page = parseInt(searchParams.get('page') || '1');

        const query: any = {};

        if (targetType) {
            query.targetType = targetType;
        }

        if (targetId) {
            query.targetId = targetId;
        }

        const skip = (page - 1) * limit;

        const reviews = await Review.find(query)
            .populate('user', 'name profilePicture')
            .sort({ createdAt: -1 })
            .limit(limit)
            .skip(skip)
            .lean();

        const total = await Review.countDocuments(query);

        return NextResponse.json({
            reviews,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit),
            },
        });
    } catch (error: any) {
        console.error('Error fetching reviews:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch reviews' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();

        const body = await request.json();
        const { user, targetType, targetId, rating, comment, images } = body;

        // Validation
        if (!user || !targetType || !targetId || !rating || !comment) {
            return NextResponse.json(
                { error: 'Please provide all required fields' },
                { status: 400 }
            );
        }

        // Create review
        const review = await Review.create({
            user,
            targetType,
            targetId,
            rating,
            comment,
            images: images || [],
        });

        // Update average rating and total reviews
        const reviews = await Review.find({ targetType, targetId });
        const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        const totalReviews = reviews.length;

        if (targetType === 'Attraction') {
            await Attraction.findByIdAndUpdate(targetId, {
                averageRating: parseFloat(averageRating.toFixed(1)),
                totalReviews,
            });
        } else if (targetType === 'User') {
            await User.findByIdAndUpdate(targetId, {
                averageRating: parseFloat(averageRating.toFixed(1)),
                totalReviews,
            });
        }

        const populatedReview = await Review.findById(review._id).populate('user', 'name profilePicture');

        return NextResponse.json(
            { message: 'Review submitted successfully', review: populatedReview },
            { status: 201 }
        );
    } catch (error: any) {
        console.error('Error creating review:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create review' },
            { status: 500 }
        );
    }
}
