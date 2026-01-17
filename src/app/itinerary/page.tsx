'use client';

import { FaCalendarAlt, FaMapMarkerAlt, FaPlus } from 'react-icons/fa';
import Link from 'next/link';
import { itineraryItems } from '@/data/itinerary';
import BackButton from '@/components/BackButton';

export default function ItineraryPage() {
    return (
        <div className="min-h-screen py-28 px-4 bg-slate-50">
            <div className="container-custom">
                <BackButton />

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-display font-bold text-slate-800 mb-2">
                            My Itineraries
                        </h1>
                        <p className="text-slate-600">
                            See your upcoming trips at a glance or plan a new one.
                        </p>
                    </div>
                    <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary-200 transition-all">
                        <FaPlus /> Plan New Trip
                    </button>
                </div>

                {/* Itinerary List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {itineraryItems.map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col h-full">
                            {/* Image */}
                            <div className="relative h-48">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 right-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Upcoming' ? 'bg-teal-500 text-white' : 'bg-blue-500 text-white'
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex-grow flex flex-col">
                                <h2 className="text-xl font-display font-bold text-slate-800 mb-2">
                                    {item.title}
                                </h2>
                                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                                    <FaCalendarAlt className="text-primary-500" />
                                    <span>{item.date}</span>
                                </div>
                                <p className="text-slate-600 text-sm mb-6 flex-grow">
                                    {item.desc}
                                </p>

                                <div className="pt-4 border-t border-slate-50 mt-auto">
                                    <Link
                                        href={`/itinerary/${item.id}`}
                                        className="w-full block text-center bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold py-3 rounded-xl transition-colors border border-slate-200"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
