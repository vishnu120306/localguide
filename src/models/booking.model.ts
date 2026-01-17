import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBooking extends Document {
    user: mongoose.Types.ObjectId;
    guide?: mongoose.Types.ObjectId;
    item: mongoose.Types.ObjectId;
    itemType: 'Event' | 'SampleTrip' | 'Itinerary';
    itemTitle: string; // Store title for easier display
    itemImage: string; // Store image for easier display
    date: Date;
    guests: number;
    status: 'Pending' | 'Confirmed' | 'Cancelled';
    totalAmount: number;
    currency: string;
    createdAt: Date;
    updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        guide: {
            type: Schema.Types.ObjectId,
            ref: 'User',
        },
        item: {
            type: Schema.Types.ObjectId,
            required: true,
            refPath: 'itemType',
        },
        itemType: {
            type: String,
            required: true,
            enum: ['Event', 'SampleTrip', 'Itinerary'],
        },
        itemTitle: {
            type: String,
            required: true,
        },
        itemImage: {
            type: String,
            required: true,
        },
        date: {
            type: Date,
            required: true,
        },
        guests: {
            type: Number,
            required: true,
            min: 1,
        },
        status: {
            type: String,
            enum: ['Pending', 'Confirmed', 'Cancelled'],
            default: 'Confirmed', // Default to confirmed for this demo
        },
        totalAmount: {
            type: Number,
            default: 0,
        },
        currency: {
            type: String,
            default: 'INR',
        },
    },
    {
        timestamps: true,
    }
);

BookingSchema.index({ user: 1 });
BookingSchema.index({ guide: 1 });
BookingSchema.index({ status: 1 });

const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
