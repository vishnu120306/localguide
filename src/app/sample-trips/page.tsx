'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaClock, FaMapMarkerAlt, FaRupeeSign, FaCalendarAlt, FaStar } from 'react-icons/fa';

import { useState } from 'react';
import BookingModal from '@/components/BookingModal';
import BackButton from '@/components/BackButton';
import { trips } from '@/data/sampleTrips';

export default function SampleTripsPage() {
    const [selectedTrip, setSelectedTrip] = useState<any>(null);

    return (
        <div className="min-h-screen py-28 px-4 bg-slate-50">
            <BookingModal
                isOpen={!!selectedTrip}
                onClose={() => setSelectedTrip(null)}
                item={selectedTrip}
            />
            <div className="container-custom">
                <BackButton />
                {/* Header Removed */}

                {/* Filters (Mock) */}
                <div className="flex flex-wrap justify-center gap-4 mb-12 pointer-events-none opacity-60">
                    {['All Trips', 'Weekend Getaways', 'Nature & Wildlife', 'Culture & Heritage', 'Honeymoon'].map((filter) => (
                        <button key={filter} className={`px-5 py-2 rounded-full font-semibold border ${filter === 'All Trips' ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-slate-600 border-slate-200'}`}>
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {trips.map((trip) => (
                        <div key={trip.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-slate-100">
                            {/* Image */}
                            <div className="relative h-56 overflow-hidden">
                                <Image
                                    src={trip.image}
                                    alt={trip.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1">
                                    <FaStar className="text-yellow-400" />
                                    {trip.rating}
                                </div>
                                {trip.featured && (
                                    <div className="absolute top-3 left-3 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                                        Bestseller
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-display font-bold text-xl text-slate-800 group-hover:text-primary-600 transition-colors">
                                        {trip.title}
                                    </h3>
                                </div>

                                <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                                    {trip.description}
                                </p>

                                {/* Meta Info */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-2 text-sm text-slate-700 font-medium bg-slate-50 p-2 rounded-lg">
                                        <FaClock className="text-primary-500 shrink-0" />
                                        <span>{trip.duration}</span>
                                    </div>
                                    <div className="flex items-start gap-2 text-sm text-slate-700 font-medium bg-slate-50 p-2 rounded-lg">
                                        <FaMapMarkerAlt className="text-secondary-500 shrink-0 mt-1" />
                                        <span className="leading-tight">
                                            {trip.locations.join(' → ')}
                                        </span>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="border-t border-slate-100 my-4"></div>

                                {/* Footer */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-xs text-slate-400 block mb-0.5">Starting from</span>
                                        <div className="flex items-center font-bold text-lg text-slate-800">
                                            <FaRupeeSign className="text-sm" />
                                            {trip.budget.toLocaleString()}
                                            <span className="text-xs font-normal text-slate-400 ml-1">/ person</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Link
                                            href={`/sample-trips/${trip.id}`}
                                            className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                                        >
                                            View Details
                                        </Link>
                                        <button
                                            onClick={() => setSelectedTrip({
                                                id: trip.id.toString(),
                                                title: trip.title,
                                                type: 'SampleTrip',
                                                price: trip.budget,
                                                currency: trip.currency,
                                                image: trip.image,
                                                description: trip.description,
                                                features: [
                                                    { label: 'Duration', value: trip.duration },
                                                    { label: 'Locations', value: trip.locations.join(', ') },
                                                    { label: 'Rating', value: `${trip.rating} (${trip.reviews})` }
                                                ]
                                            })}
                                            className="btn-primary py-2 px-4 resize rounded-xl text-sm shadow-primary-200"
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
