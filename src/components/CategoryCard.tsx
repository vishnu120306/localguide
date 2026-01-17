'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaStar, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

interface CategoryCardProps {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
    location: string;
    rating?: number;
    totalReviews?: number;
    type: 'attraction' | 'event';
    additionalInfo?: string;
    onBook?: () => void;
}

export default function CategoryCard({
    id,
    title,
    description,
    image,
    category,
    location,
    rating = 0,
    totalReviews = 0,
    type,
    additionalInfo,
    onBook,
}: CategoryCardProps) {
    const href = type === 'attraction' ? `/attractions/${id}` : `/events/${id}`;

    return (
        <Link href={href}>
            <div className="card card-hover overflow-hidden h-full">
                {/* Image */}
                <div className="relative h-48 w-full overflow-hidden">
                    <Image
                        src={image || '/placeholder.jpg'}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-primary-600">
                        {category}
                    </div>
                </div>

                {/* Content */}
                <div className="p-5">
                    <h3 className="font-display font-bold text-xl mb-2 line-clamp-1">{title}</h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">{description}</p>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                        <FaMapMarkerAlt className="text-primary-500" />
                        <span className="line-clamp-1">{location}</span>
                    </div>

                    {/* Rating and Additional Info */}
                    <div className="flex items-center justify-between">
                        {rating > 0 && (
                            <div className="flex items-center gap-2">
                                <div className="star-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-slate-300'}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-slate-600">
                                    {rating.toFixed(1)} ({totalReviews})
                                </span>
                            </div>
                        )}


                        {additionalInfo && (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1 text-sm text-slate-600">
                                    <FaClock className="text-primary-500" />
                                    <span>{additionalInfo}</span>
                                </div>
                                {type === 'event' && (
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            if (onBook) onBook();
                                        }}
                                        className="bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors z-10 relative"
                                    >
                                        Book
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}
