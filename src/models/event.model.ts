import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEvent extends Document {
    title: string;
    description: string;
    category: string;
    startDate: Date;
    endDate: Date;
    location: {
        type: string;
        coordinates: [number, number];
        address: string;
        city: string;
        state: string;
        venueName?: string;
    };
    images: string[];
    ticketInfo: {
        available: boolean;
        price: number;
        currency: string;
        bookingUrl?: string;
    };
    organizer: {
        name: string;
        contact: string;
        email: string;
    };
    capacity?: number;
    attendees: number;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
    {
        title: {
            type: String,
            required: [true, 'Event title is required'],
            trim: true,
            maxlength: [150, 'Title cannot exceed 150 characters'],
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            maxlength: [2000, 'Description cannot exceed 2000 characters'],
        },
        category: {
            type: String,
            required: true,
            enum: [
                'Festival',
                'Concert',
                'Exhibition',
                'Workshop',
                'Cultural',
                'Sports',
                'Food & Drink',
                'Religious',
                'Conference',
                'Other',
            ],
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
            validate: {
                validator: function (this: IEvent, value: Date) {
                    return value >= this.startDate;
                },
                message: 'End date must be after start date',
            },
        },
        location: {
            type: {
                type: String,
                enum: ['Point'],
                default: 'Point',
            },
            coordinates: {
                type: [Number],
                required: true,
            },
            address: {
                type: String,
                required: true,
            },
            city: {
                type: String,
                required: true,
            },
            state: {
                type: String,
                required: true,
            },
            venueName: String,
        },
        images: {
            type: [String],
            default: [],
        },
        ticketInfo: {
            available: {
                type: Boolean,
                default: true,
            },
            price: {
                type: Number,
                default: 0,
            },
            currency: {
                type: String,
                default: 'INR',
            },
            bookingUrl: String,
        },
        organizer: {
            name: {
                type: String,
                required: true,
            },
            contact: {
                type: String,
                required: true,
            },
            email: {
                type: String,
                required: true,
            },
        },
        capacity: Number,
        attendees: {
            type: Number,
            default: 0,
        },
        featured: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

EventSchema.index({ 'location.coordinates': '2dsphere' });
EventSchema.index({ startDate: 1 });
EventSchema.index({ category: 1 });

const Event: Model<IEvent> = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

export default Event;
