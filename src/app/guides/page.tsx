'use client';

import { useState, useEffect } from 'react';
import GuideCard from '@/components/GuideCard';
import { FaFilter, FaSearch, FaSpinner } from 'react-icons/fa';

export default function GuidesPage() {
    const [guides, setGuides] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        expertise: '',
        language: '',
        city: '',
        available: 'true',
    });

    const expertiseAreas = [
        'All',
        'Historical Sites',
        'Adventure Tourism',
        'Cultural Tours',
        'Wildlife & Nature',
        'Religious Sites',
        'Food Tours',
        'Photography Tours',
        'Trekking & Hiking',
        'City Tours',
        'Beach & Coastal',
        'Mountain Tours',
        'Heritage Walks',
    ];

    useEffect(() => {
        fetchGuides();
    }, [filters]);

    const fetchGuides = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.expertise && filters.expertise !== 'All') params.append('expertise', filters.expertise);
            if (filters.language) params.append('language', filters.language);
            if (filters.city) params.append('city', filters.city);
            if (filters.available) params.append('available', filters.available);

            const response = await fetch(`/api/guides?${params.toString()}`);
            const data = await response.json();
            setGuides(data.guides || []);
        } catch (error) {
            console.error('Error fetching guides:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-32 px-4">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-display font-bold gradient-text mb-4">
                        Expert Local Guides
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Connect with verified professionals for authentic local experiences
                    </p>
                </div>

                {/* Filters */}
                <div className="card p-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Expertise Filter */}
                        <div className="relative">
                            <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                            <select
                                value={filters.expertise}
                                onChange={(e) => setFilters({ ...filters, expertise: e.target.value })}
                                className="input pl-12"
                            >
                                {expertiseAreas.map((exp) => (
                                    <option key={exp} value={exp === 'All' ? '' : exp}>
                                        {exp}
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

                        {/* Availability Filter */}
                        <select
                            value={filters.available}
                            onChange={(e) => setFilters({ ...filters, available: e.target.value })}
                            className="input"
                        >
                            <option value="">All Guides</option>
                            <option value="true">Available Only</option>
                        </select>
                    </div>
                </div>

                {/* Results */}
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <FaSpinner className="animate-spin text-4xl text-primary-500" />
                    </div>
                ) : guides.length > 0 ? (
                    <>
                        <p className="text-slate-600 mb-6">
                            Found {guides.length} guide{guides.length !== 1 ? 's' : ''}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {guides.map((guide: any) => (
                                <GuideCard key={guide._id} {...guide} id={guide._id} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-slate-500 text-lg">
                            No guides found. Try adjusting your filters.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
