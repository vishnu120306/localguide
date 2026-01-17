import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    profilePicture?: string;
    selectedGuide?: mongoose.Types.ObjectId;
    savedAttractions: mongoose.Types.ObjectId[];
    savedEvents: mongoose.Types.ObjectId[];
    role: 'user' | 'guide' | 'admin';
    expertise?: string[];
    languages?: string[];
    experience?: number;
    pricePerDay?: number;
    bio?: string;
    location?: {
        city: string;
        state: string;
        country: string;
    };
    verified?: boolean;
    available?: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            maxlength: [100, 'Name cannot exceed 100 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [6, 'Password must be at least 6 characters'],
            select: false, // Don't return password by default
        },
        profilePicture: {
            type: String,
            default: '',
        },
        selectedGuide: {
            type: Schema.Types.ObjectId,
            ref: 'Guide',
            default: null,
        },
        savedAttractions: [
            {
                type: Schema.Types.ObjectId,
                ref: 'Attraction',
            },
        ],
        savedEvents: [
            {
                type: Schema.Types.ObjectId,
                ref: 'Event',
            },
        ],
        role: {
            type: String,
            enum: ['user', 'guide', 'admin'],
            default: 'user',
        },
        // Guide Profile Fields
        expertise: {
            type: [String],
            default: [],
        },
        languages: {
            type: [String],
            default: ['English'],
        },
        experience: {
            type: Number,
            default: 0,
        },
        pricePerDay: {
            type: Number,
            default: 800,
        },
        bio: {
            type: String,
            default: '',
        },
        location: {
            city: { type: String, default: '' },
            state: { type: String, default: '' },
            country: { type: String, default: 'India' },
        },
        verified: {
            type: Boolean,
            default: false,
        },
        available: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

UserSchema.index({ email: 1 });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
