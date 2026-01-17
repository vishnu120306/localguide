'use client';

import { useState, useEffect } from 'react';
import CategoryCard from '@/components/CategoryCard';
import BookingModal from '@/components/BookingModal';
import { FaFilter, FaCalendarAlt, FaSpinner } from 'react-icons/fa';

export default function EventsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: '',
        city: '',
        upcoming: 'true',
    });

    const categories = [
        'All',
        'Festival',
        'Concert',
        'Exhibition',
        'Workshop',
        'Cultural',
        'Sports',
        'Food & Drink',
        'Religious',
        'Conference',
    ];

    useEffect(() => {
        fetchEvents();
    }, [filters]);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.category && filters.category !== 'All') params.append('category', filters.category);
            if (filters.city) params.append('city', filters.city);
            if (filters.upcoming) params.append('upcoming', filters.upcoming);

            const response = await fetch(`/api/events?${params.toString()}`);
            const data = await response.json();
            setEvents(data.events || []);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    const [selectedEvent, setSelectedEvent] = useState<any>(null);

    return (
        <div className="min-h-screen py-32 px-4">
            <BookingModal
                isOpen={!!selectedEvent}
                onClose={() => setSelectedEvent(null)}
                item={selectedEvent}
            />
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-display font-bold gradient-text mb-4">
                        Cultural Events
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Immerse yourself in local culture and traditions
                    </p>
                </div>

                {/* Filters */}
                <div className="card p-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Category Filter */}
                        <div className="relative">
                            <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                            <select
                                value={filters.category}
                                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                                className="input pl-12"
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat === 'All' ? '' : cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* City Filter */}
                        <input
                            type="text"
                            placeholder="Filter by city..."
                            value={filters.city}
                            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                            className="input"
                        />

                        {/* Time Filter */}
                        <div className="relative">
                            <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                            <select
                                value={filters.upcoming}
                                onChange={(e) => setFilters({ ...filters, upcoming: e.target.value })}
                                className="input pl-12"
                            >
                                <option value="true">Upcoming Events</option>
                                <option value="">All Events</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Results */}
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <FaSpinner className="animate-spin text-4xl text-primary-500" />
                    </div>
                ) : events.length > 0 ? (
                    <>
                        <p className="text-slate-600 mb-6">
                            Found {events.length} event{events.length !== 1 ? 's' : ''}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {events.map((event: any) => (
                                <CategoryCard
                                    key={event._id}
                                    id={event._id}
                                    title={event.title}
                                    description={event.description}
                                    image={event.images?.[0] || '/placeholder.jpg'}
                                    category={event.category}
                                    location={`${event.location.city}, ${event.location.state}`}
                                    type="event"
                                    additionalInfo={new Date(event.startDate).toLocaleDateString()}
                                    onBook={() => setSelectedEvent({
                                        id: event._id,
                                        title: event.title,
                                        type: 'Event',
                                        price: event.ticketInfo?.price || 0,
                                        currency: event.ticketInfo?.currency || 'INR',
                                        image: event.images?.[0],
                                    })}
                                />
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-slate-500 text-lg">
                            No events found. Try adjusting your filters.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
