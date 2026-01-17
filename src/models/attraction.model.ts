import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAttraction extends Document {
    name: string;
    description: string;
    category: string;
    location: {
        type: string;
        coordinates: [number, number]; // [longitude, latitude]
        address: string;
        city: string;
        state: string;
    };
    images: string[];
    openingHours: {
        day: string;
        open: string;
        close: string;
    }[];
    entryFee: {
        adult: number;
        child: number;
        senior: number;
        currency: string;
    };
    facilities: string[];
    averageRating: number;
    totalReviews: number;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const AttractionSchema = new Schema<IAttraction>(
    {
        name: {
            type: String,
            required: [true, 'Attraction name is required'],
            trim: true,
            maxlength: [100, 'Name cannot exceed 100 characters'],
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
                'Historical Monument',
                'Museum',
                'Park & Garden',
                'Religious Site',
                'Beach',
                'Mountain',
                'Wildlife',
                'Adventure',
                'Cultural',
                'Entertainment',
                'Nature',
                'Other',
            ],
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
                validate: {
                    validator: function (v: number[]) {
                        return v.length === 2 && v[0] >= -180 && v[0] <= 180 && v[1] >= -90 && v[1] <= 90;
                    },
                    message: 'Invalid coordinates',
                },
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
        },
        images: {
            type: [String],
            default: [],
        },
        openingHours: [
            {
                day: {
                    type: String,
                    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                },
                open: String,
                close: String,
            },
        ],
        entryFee: {
            adult: {
                type: Number,
                default: 0,
            },
            child: {
                type: Number,
                default: 0,
            },
            senior: {
                type: Number,
                default: 0,
            },
            currency: {
                type: String,
                default: 'INR',
            },
        },
        facilities: {
            type: [String],
            default: [],
        },
        averageRating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        totalReviews: {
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

// Create geospatial index for location-based queries
AttractionSchema.index({ 'location.coordinates': '2dsphere' });
AttractionSchema.index({ category: 1 });
AttractionSchema.index({ averageRating: -1 });

const Attraction: Model<IAttraction> =
    mongoose.models.Attraction || mongoose.model<IAttraction>('Attraction', AttractionSchema);

export default Attraction;
