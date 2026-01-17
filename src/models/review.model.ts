import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReview extends Document {
    user: mongoose.Types.ObjectId;
    targetType: 'Attraction' | 'Guide';
    targetId: mongoose.Types.ObjectId;
    rating: number;
    comment: string;
    helpful: number;
    images?: string[];
    createdAt: Date;
    updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        targetType: {
            type: String,
            required: true,
            enum: ['Attraction', 'User'],
        },
        targetId: {
            type: Schema.Types.ObjectId,
            required: true,
            refPath: 'targetType',
        },
        rating: {
            type: Number,
            required: [true, 'Rating is required'],
            min: [1, 'Rating must be at least 1'],
            max: [5, 'Rating cannot exceed 5'],
        },
        comment: {
            type: String,
            required: [true, 'Comment is required'],
            maxlength: [1000, 'Comment cannot exceed 1000 characters'],
        },
        helpful: {
            type: Number,
            default: 0,
        },
        images: {
            type: [String],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

ReviewSchema.index({ targetType: 1, targetId: 1 });
ReviewSchema.index({ user: 1 });
ReviewSchema.index({ rating: -1 });

const Review: Model<IReview> = mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);

export default Review;
