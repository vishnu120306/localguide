'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FaStar, FaMapMarkerAlt, FaCheckCircle, FaLanguage, FaBriefcase } from 'react-icons/fa';

interface GuideCardProps {
    id: string;
    name: string;
    bio: string;
    profilePicture?: string;
    expertise: string[];
    languages: string[];
    location: {
        city: string;
        state: string;
    };
    experience: number;
    rating?: number;
    totalReviews?: number;
    verified: boolean;
    pricePerDay: number;
    currency: string;
    availability: boolean;
}

export default function GuideCard({
    id,
    name,
    bio,
    profilePicture,
    expertise,
    languages,
    location,
    experience,
    rating = 0,
    totalReviews = 0,
    verified,
    pricePerDay,
    currency,
    availability,
}: GuideCardProps) {
    const router = useRouter();

    return (
        <div
            onClick={() => router.push(`/guides/${id}`)}
            className="cursor-pointer"
        >
            <div className="card card-hover overflow-hidden h-full">
                {/* Header with Image */}
                <div className="relative h-32 bg-gradient-to-br from-primary-500 to-secondary-500">
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-primary-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                        <FaBriefcase className="text-xs" />
                        <span>Guide</span>
                    </div>

                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden bg-white">
                                <Image
                                    src={profilePicture || '/default-avatar.png'}
                                    alt={name}
                                    width={96}
                                    height={96}
                                    className="object-cover"
                                />
                            </div>
                            {verified && (
                                <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1 border-2 border-white">
                                    <FaCheckCircle className="text-white text-sm" />
                                </div>
                            )}
                        </div>
                    </div>
                    {!availability && (
                        <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                            Unavailable
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-5 pt-16">
                    <h3 className="font-display font-bold text-xl text-center mb-1">{name}</h3>

                    {/* Location */}
                    <div className="flex items-center justify-center gap-1 text-slate-500 text-sm mb-3">
                        <FaMapMarkerAlt className="text-primary-500" />
                        <span>{location.city}, {location.state}</span>
                    </div>

                    {/* Rating */}
                    {rating > 0 && (
                        <div className="flex items-center justify-center gap-2 mb-4">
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

                    {/* Bio */}
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2 text-center">{bio}</p>

                    {/* Experience */}
                    <div className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-3">
                        <FaBriefcase className="text-primary-500" />
                        <span>{experience} years experience</span>
                    </div>

                    {/* Expertise Tags */}
                    <div className="flex flex-wrap gap-2 mb-3 justify-center">
                        {expertise.slice(0, 2).map((skill, index) => (
                            <span
                                key={index}
                                className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-xs font-semibold"
                            >
                                {skill}
                            </span>
                        ))}
                        {expertise.length > 2 && (
                            <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">
                                +{expertise.length - 2} more
                            </span>
                        )}
                    </div>

                    {/* Languages */}
                    <div className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-4">
                        <FaLanguage className="text-secondary-500" />
                        <span className="line-clamp-1">{languages.slice(0, 3).join(', ')}</span>
                    </div>

                    {/* Price */}
                    <div className="text-center pt-4 border-t border-slate-200">
                        <span className="text-2xl font-bold text-primary-600">
                            {currency} {pricePerDay}
                        </span>
                        <span className="text-slate-500 text-sm"> / day</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
