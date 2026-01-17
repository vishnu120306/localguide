import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IItinerary extends Document {
    user: mongoose.Types.ObjectId;
    title: string;
    description?: string;
    startDate: Date;
    endDate: Date;
    days: {
        day: number;
        date: Date;
        activities: {
            time: string;
            type: 'Attraction' | 'Event';
            itemId: mongoose.Types.ObjectId;
            notes?: string;
        }[];
    }[];
    guide?: mongoose.Types.ObjectId;
    budget?: number;
    currency: string;
    status: 'planning' | 'confirmed' | 'completed';
    createdAt: Date;
    updatedAt: Date;
}

const ItinerarySchema = new Schema<IItinerary>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        title: {
            type: String,
            required: [true, 'Itinerary title is required'],
            trim: true,
            maxlength: [150, 'Title cannot exceed 150 characters'],
        },
        description: {
            type: String,
            maxlength: [500, 'Description cannot exceed 500 characters'],
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
            validate: {
                validator: function (this: IItinerary, value: Date) {
                    return value >= this.startDate;
                },
                message: 'End date must be after start date',
            },
        },
        days: [
            {
                day: {
                    type: Number,
                    required: true,
                },
                date: {
                    type: Date,
                    required: true,
                },
                activities: [
                    {
                        time: String,
                        type: {
                            type: String,
                            enum: ['Attraction', 'Event'],
                            required: true,
                        },
                        itemId: {
                            type: Schema.Types.ObjectId,
                            refPath: 'days.activities.type',
                            required: true,
                        },
                        notes: String,
                    },
                ],
            },
        ],
        guide: {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
        budget: Number,
        currency: {
            type: String,
            default: 'INR',
        },
        status: {
            type: String,
            enum: ['planning', 'confirmed', 'completed'],
            default: 'planning',
        },
    },
    {
        timestamps: true,
    }
);

ItinerarySchema.index({ user: 1 });
ItinerarySchema.index({ startDate: 1 });
ItinerarySchema.index({ status: 1 });

const Itinerary: Model<IItinerary> =
    mongoose.models.Itinerary || mongoose.model<IItinerary>('Itinerary', ItinerarySchema);

export default Itinerary;
