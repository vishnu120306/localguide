'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';
import { FaClock, FaMapMarkerAlt, FaStar, FaRupeeSign, FaCheck } from 'react-icons/fa';
import { trips } from '@/data/sampleTrips';
import BackButton from '@/components/BackButton';
import BookingModal from '@/components/BookingModal';

export default function SampleTripDetailPage() {
    const params = useParams();
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    // Find the trip based on ID
    const trip = trips.find(t => t.id.toString() === params.id);

    if (!trip) {
        return (
            <div className="min-h-screen pt-32 px-4 text-center">
                <h1 className="text-2xl font-bold text-slate-800">Trip Not Found</h1>
                <p className="text-slate-600 mt-2">The trip you are looking for does not exist.</p>
                <div className="mt-6">
                    <BackButton />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                item={{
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
                }}
            />

            {/* Hero Image */}
            <div className="relative h-[50vh] w-full">
                <Image
                    src={trip.image}
                    alt={trip.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white">
                    <div className="container-custom">
                        <BackButton className="text-white/80 hover:text-white mb-6" />
                        <div className="flex items-center gap-2 text-yellow-400 mb-2 text-sm font-bold">
                            <FaStar />
                            <span>{trip.rating} ({trip.reviews} reviews)</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{trip.title}</h1>
                        <div className="flex flex-wrap gap-6 text-white/90">
                            <div className="flex items-center gap-2">
                                <FaClock className="text-primary-400" />
                                <span>{trip.duration}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaMapMarkerAlt className="text-secondary-400" />
                                <span>{trip.locations.join(' → ')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-custom py-12 px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Content */}
                <div className="lg:col-span-2 space-y-10">
                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-800 mb-4">Overview</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">
                            {trip.description}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-800 mb-6">Trip Highlights</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {trip.highlights?.map((highlight, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <div className="w-8 h-8 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center shrink-0">
                                        <FaCheck className="text-sm" />
                                    </div>
                                    <span className="text-slate-700 font-medium">{highlight}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-28 bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
                        <div className="mb-6">
                            <span className="text-slate-500 text-sm block mb-1">Starting from</span>
                            <div className="flex items-center gap-1 text-3xl font-display font-bold text-slate-800">
                                <FaRupeeSign className="text-2xl" />
                                {trip.budget.toLocaleString()}
                            </div>
                            <span className="text-slate-400 text-sm">per person</span>
                        </div>

                        <button
                            onClick={() => setIsBookingOpen(true)}
                            className="w-full btn-primary py-4 rounded-xl text-lg font-bold shadow-lg shadow-primary-200 mb-4"
                        >
                            Book This Trip
                        </button>

                        <div className="text-center text-xs text-slate-400">
                            Free cancellation up to 48 hours before the trip.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
