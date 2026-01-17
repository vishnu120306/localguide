'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { FaMapMarkerAlt, FaStar, FaClock, FaTicketAlt, FaInfoCircle, FaChevronLeft, FaUtensils, FaParking, FaWifi } from 'react-icons/fa';
import BookingModal from '@/components/BookingModal';

interface Attraction {
    _id: string;
    name: string;
    description: string;
    category: string;
    location: {
        address: string;
        city: string;
        state: string;
    };
    images: string[];
    openingHours: { day: string; open: string; close: string }[];
    entryFee: { adult: number; currency: string };
    facilities: string[];
    averageRating: number;
    totalReviews: number;
}

export default function AttractionDetail() {
    const params = useParams();
    const router = useRouter();
    const [attraction, setAttraction] = useState<Attraction | null>(null);
    const [loading, setLoading] = useState(true);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    useEffect(() => {
        if (params.id) {
            fetchAttraction();
        }
    }, [params.id]);

    const fetchAttraction = async () => {
        try {
            const response = await fetch(`/api/attractions/${params.id}`);
            if (response.ok) {
                const data = await response.json();
                setAttraction(data.attraction);
            }
        } catch (error) {
            console.error('Error fetching attraction:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="animate-spin text-4xl text-teal-600">⌛</div></div>;
    }

    if (!attraction) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
                <h1 className="text-2xl font-bold text-slate-800 mb-4">Attraction Not Found</h1>
                <button onClick={() => router.back()} className="bg-teal-600 text-white px-6 py-2 rounded-xl">Go Back</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Hero Image Section */}
            <div className="relative h-[60vh] w-full">
                <Image
                    src={attraction.images[0] || '/placeholder-image.jpg'}
                    alt={attraction.name}
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <button
                    onClick={() => router.back()}
                    className="absolute top-24 left-8 bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/40 transition-all z-10"
                >
                    <FaChevronLeft />
                </button>

                <div className="absolute bottom-8 left-8 right-8 text-white">
                    <div className="container-custom">
                        <span className="bg-teal-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                            {attraction.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">{attraction.name}</h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                                <FaMapMarkerAlt className="text-teal-400" />
                                <span>{attraction.location.address}, {attraction.location.city}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaStar className="text-yellow-400" />
                                <span>{attraction.averageRating.toFixed(1)} ({attraction.totalReviews} reviews)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-custom mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-3xl font-display font-bold text-slate-800 mb-6">About this Attraction</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">{attraction.description}</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-800 mb-6">Facilities & Amenities</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {attraction.facilities.map((facility, index) => (
                                <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-slate-700">
                                    <FaInfoCircle className="text-teal-500 shrink-0" />
                                    <span className="font-medium text-sm">{facility}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-800 mb-6">Opening Hours</h2>
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                {attraction.openingHours.map((oh, index) => (
                                    <div key={index} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                                        <span className="font-bold text-slate-700">{oh.day}</span>
                                        <span className="text-slate-500">{oh.open} - {oh.close}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 sticky top-28">
                        <div className="mb-6">
                            {/* Entry Fee removed as per user request */}
                        </div>

                        {/* Extra details removed as per user request */}

                        <button
                            onClick={() => setIsBookingModalOpen(true)}
                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-teal-600/20 mb-4"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
            </div>

            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                item={{
                    id: attraction._id,
                    title: attraction.name,
                    type: 'Itinerary', // Default for attractions as per schema
                    price: attraction.entryFee.adult,
                    currency: attraction.entryFee.currency,
                    image: attraction.images[0]
                }}
            />
        </div>
    );
}
