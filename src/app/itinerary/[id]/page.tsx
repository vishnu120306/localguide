'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { itineraryItems } from '@/data/itinerary';
import BackButton from '@/components/BackButton';
import BookingModal from '@/components/BookingModal';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaDownload, FaEdit, FaCheckCircle } from 'react-icons/fa';

export default function ItineraryDetailPage() {
    const params = useParams();
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const item = itineraryItems.find(i => i.id.toString() === params.id);

    if (!item) {
        return (
            <div className="min-h-screen pt-32 px-4 text-center">
                <BackButton />
                <h1 className="text-2xl font-bold text-slate-800 mt-4">Itinerary Not Found</h1>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-20 bg-slate-50">
            <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                item={{
                    id: item.id.toString(),
                    title: item.title,
                    type: 'Itinerary',
                    price: item.price,
                    currency: item.currency,
                    image: item.image,
                    description: item.desc
                }}
            />

            {/* Hero Header */}
            <div className="relative h-[40vh] w-full">
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 pt-28 px-4 container-custom flex flex-col justify-end pb-8">
                    <BackButton className="text-white/80 hover:text-white mb-auto" />

                    <div className="flex flex-wrap items-center gap-4 mb-3">
                        <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${item.status === 'Upcoming' ? 'bg-teal-500 text-white' : 'bg-blue-500 text-white'}`}>
                            {item.status}
                        </span>
                        {item.price && (
                            <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-white/20 text-white backdrop-blur-md border border-white/20">
                                {item.currency} {item.price.toLocaleString()}
                            </span>
                        )}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                        {item.title}
                    </h1>
                    <div className="flex items-center gap-2 text-white/90 text-lg">
                        <FaCalendarAlt /> {item.date}
                    </div>
                </div>
            </div>

            <div className="container-custom px-4 -mt-8 relative z-10">
                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                    {/* Toolbar */}
                    <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-end gap-3 sticky top-0 z-20">
                        <button className="px-4 py-2 rounded-lg text-slate-600 font-semibold hover:bg-slate-200 transition-all flex items-center gap-2 text-sm">
                            <FaEdit /> Edit
                        </button>
                        <button className="px-4 py-2 rounded-lg text-slate-600 font-semibold hover:bg-slate-200 transition-all flex items-center gap-2 text-sm">
                            <FaDownload /> PDF
                        </button>
                        <button
                            onClick={() => setIsBookingOpen(true)}
                            className="px-4 py-2 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700 shadow-sm transition-all flex items-center gap-2 text-sm"
                        >
                            <FaCheckCircle /> Book Itinerary
                        </button>
                    </div>

                    {/* Timeline Content */}
                    <div className="p-8 md:p-12">
                        <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
                            <FaMapMarkerAlt className="text-primary-600" /> Daily Plan
                        </h3>

                        <div className="space-y-12 max-w-4xl">
                            {item.activities.map((day, dayIdx) => (
                                <div key={dayIdx} className="relative pl-8 md:pl-12 border-l-2 border-primary-100">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-500 border-4 border-white shadow-sm ring-1 ring-primary-100"></div>

                                    <div className="mb-6">
                                        <span className="text-xs font-bold text-primary-600 uppercase tracking-wider bg-primary-50 px-2 py-1 rounded mb-2 inline-block">
                                            {day.date}
                                        </span>
                                        <h4 className="text-2xl font-display font-bold text-slate-800">{day.day}</h4>
                                    </div>

                                    <div className="space-y-4">
                                        {day.events.map((event, eventIdx) => (
                                            <div key={eventIdx} className="group bg-white p-5 rounded-2xl border border-slate-100 hover:border-primary-200 hover:shadow-lg transition-all duration-300 flex gap-4 md:gap-6">
                                                <div className="min-w-[80px] pt-1">
                                                    <div className="text-sm font-bold text-slate-400 group-hover:text-primary-600 transition-colors flex items-center gap-1.5">
                                                        <FaClock className="text-xs" /> {event.time}
                                                    </div>
                                                </div>
                                                <div>
                                                    <h5 className="font-bold text-lg text-slate-800 mb-1">{event.title}</h5>
                                                    <p className="text-slate-600 text-sm leading-relaxed">{event.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
