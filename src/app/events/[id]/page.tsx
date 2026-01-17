'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { FaMapMarkerAlt, FaCalendarAlt, FaTicketAlt, FaInfoCircle, FaChevronLeft, FaUsers, FaEnvelope, FaPhone } from 'react-icons/fa';
import BookingModal from '@/components/BookingModal';

interface Event {
    _id: string;
    title: string;
    description: string;
    category: string;
    startDate: string;
    endDate: string;
    location: {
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
}

export default function EventDetail() {
    const params = useParams();
    const router = useRouter();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    useEffect(() => {
        if (params.id) {
            fetchEvent();
        }
    }, [params.id]);

    const fetchEvent = async () => {
        try {
            const response = await fetch(`/api/events/${params.id}`);
            if (response.ok) {
                const data = await response.json();
                setEvent(data.event);
            }
        } catch (error) {
            console.error('Error fetching event:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="animate-spin text-4xl text-teal-600">⌛</div></div>;
    }

    if (!event) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
                <h1 className="text-2xl font-bold text-slate-800 mb-4">Event Not Found</h1>
                <button onClick={() => router.back()} className="bg-teal-600 text-white px-6 py-2 rounded-xl">Go Back</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Hero Image Section */}
            <div className="relative h-[60vh] w-full">
                <Image
                    src={event.images[0] || '/placeholder-image.jpg'}
                    alt={event.title}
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
                        <span className="bg-primary-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                            {event.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">{event.title}</h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                                <FaCalendarAlt className="text-primary-400" />
                                <span>{new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaMapMarkerAlt className="text-primary-400" />
                                <span>{event.location.venueName ? `${event.location.venueName}, ` : ''}{event.location.city}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-custom mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-3xl font-display font-bold text-slate-800 mb-6">Event Overview</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">{event.description}</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-800 mb-6">Location Details</h2>
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex items-start gap-6">
                            <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center shrink-0 text-2xl">
                                <FaMapMarkerAlt />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 text-xl mb-2">{event.location.venueName || 'Venue'}</h3>
                                <p className="text-slate-500">{event.location.address}</p>
                                <p className="text-slate-500">{event.location.city}, {event.location.state}</p>
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location.address + ' ' + event.location.city)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary-600 font-bold mt-4 inline-block hover:underline"
                                >
                                    View on Google Maps
                                </a>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-display font-bold text-slate-800 mb-6">Organizer Information</h2>
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center shrink-0">
                                    <FaUsers />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Organized By</p>
                                    <p className="font-bold text-slate-800">{event.organizer.name}</p>
                                </div>
                            </div>
                            <div className="space-y-3 pt-4 md:pt-0">
                                <div className="flex items-center gap-3 text-slate-600">
                                    <FaEnvelope className="text-primary-500" />
                                    <span>{event.organizer.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-600">
                                    <FaPhone className="text-primary-500" />
                                    <span>{event.organizer.contact}</span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 sticky top-28">
                        <div className="mb-6">
                            {/* Ticket info removed as per user request */}
                        </div>

                        <div className={`p-4 rounded-2xl mb-8 flex items-center gap-3 ${event.ticketInfo.available ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            <div className={`w-3 h-3 rounded-full ${event.ticketInfo.available ? 'bg-green-500' : 'bg-red-500'}`} />
                            <span className="font-bold text-sm">{event.ticketInfo.available ? 'Tickets Available' : 'Sold Out'}</span>
                        </div>

                        {event.ticketInfo.available && (
                            <button
                                onClick={() => setIsBookingModalOpen(true)}
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-primary-600/20 mb-4"
                            >
                                Get Tickets
                            </button>
                        )}

                        <p className="text-center text-xs text-slate-400 mt-4 px-4">
                            By booking, you agree to the event's terms and conditions.
                        </p>
                    </div>
                </div>
            </div>

            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                item={{
                    id: event._id,
                    title: event.title,
                    type: 'Event',
                    price: event.ticketInfo.price,
                    currency: event.ticketInfo.currency,
                    image: event.images[0]
                }}
            />
        </div>
    );
}
