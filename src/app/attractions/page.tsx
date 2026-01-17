'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import CategoryCard from '@/components/CategoryCard';
import { FaFilter, FaSearch, FaSpinner, FaMapMarkedAlt } from 'react-icons/fa';

export default function AttractionsPage() {
    const [attractions, setAttractions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchAttractions();
    }, []);

    const fetchAttractions = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/attractions');
            const data = await response.json();
            setAttractions(data.attractions || []);
        } catch (error) {
            console.error('Error fetching attractions:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredAttractions = attractions.filter((attr: any) =>
        attr.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen py-28 px-4 bg-slate-50">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-800 mb-6">
                        Explore Local Spots
                    </h1>

                    {/* Tabs */}
                    <div className="inline-flex bg-white p-1.5 rounded-full shadow-sm border border-slate-200 mb-8">
                        <Link href="/" className="px-6 py-2 rounded-full text-slate-600 font-semibold hover:text-primary-600 transition-all">
                            All
                        </Link>
                        <button className="px-6 py-2 rounded-full bg-primary-600 text-white font-semibold shadow-md transition-all">
                            Attraction
                        </button>
                        <Link href="/events" className="px-6 py-2 rounded-full text-slate-600 font-semibold hover:text-primary-600 transition-all">
                            Event
                        </Link>
                        <Link href="/transport" className="px-6 py-2 rounded-full text-slate-600 font-semibold hover:text-primary-600 transition-all">
                            Transport
                        </Link>
                    </div>
                </div>

                {/* Map View Placeholder (Visual Match) */}
                <div className="w-full h-64 bg-slate-200 rounded-3xl mb-12 relative overflow-hidden group cursor-pointer shadow-inner">
                    <div className="absolute inset-0 bg-[url('https://mt1.google.com/vt/lyrs=m&x=1310&y=3166&z=13')] bg-cover opacity-60 group-hover:opacity-80 transition-all"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <button className="bg-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 text-primary-600 hover:scale-105 transition-transform">
                            <FaMapMarkedAlt /> View on Map
                        </button>
                    </div>
                </div>

                {/* Search */}
                <div className="max-w-md mx-auto mb-12 relative">
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search attractions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-400 outline-none shadow-sm"
                    />
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <FaSpinner className="animate-spin text-4xl text-primary-500" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredAttractions.map((attraction: any) => (
                            <CategoryCard
                                key={attraction._id}
                                id={attraction._id}
                                title={attraction.name}
                                description={attraction.description}
                                image={attraction.images?.[0] || '/placeholder.jpg'}
                                category={attraction.category}
                                location={`${attraction.location.city}, ${attraction.location.state}`}
                                rating={attraction.averageRating}
                                totalReviews={attraction.totalReviews}
                                type="attraction"
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
