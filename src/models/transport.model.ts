import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITransport extends Document {
    name: string;
    type: string;
    route: string;
    location: {
        city: string;
        state: string;
    };
    schedule: {
        frequency: string;
        operatingHours: string;
    };
    fare: {
        amount: number;
        currency: string;
    };
    contact?: string;
    facilities: string[];
    images: string[];
    createdAt: Date;
    updatedAt: Date;
}

const TransportSchema = new Schema<ITransport>(
    {
        name: {
            type: String,
            required: [true, 'Transport name is required'],
            trim: true,
        },
        type: {
            type: String,
            required: true,
            enum: ['Bus', 'Train', 'Metro', 'Ferry', 'Auto Rickshaw', 'Taxi', 'Boat'],
        },
        route: {
            type: String,
            required: true,
        },
        location: {
            city: {
                type: String,
                required: true,
            },
            state: {
                type: String,
                required: true,
            },
        },
        schedule: {
            frequency: String,
            operatingHours: String,
        },
        fare: {
            amount: {
                type: Number,
                required: true,
            },
            currency: {
                type: String,
                default: 'INR',
            },
        },
        contact: String,
        facilities: {
            type: [String],
            default: [],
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

TransportSchema.index({ 'location.city': 1 });
TransportSchema.index({ type: 1 });

const Transport: Model<ITransport> =
    mongoose.models.Transport || mongoose.model<ITransport>('Transport', TransportSchema);

export default Transport;
