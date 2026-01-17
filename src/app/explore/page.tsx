'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { FaSpinner, FaSearch } from 'react-icons/fa';
import CategoryCard from '@/components/CategoryCard';
import BackButton from '@/components/BackButton';

// Dynamically import Map to avoid SSR issues with Leaflet
const Map = dynamic(() => import('@/components/Map'), {
    ssr: false,
    loading: () => <div className="w-full h-[400px] bg-slate-100 rounded-xl animate-pulse flex items-center justify-center text-slate-400">Loading Interactive Map...</div>
});

export default function ExplorePage() {
    const [activeTab, setActiveTab] = useState('All');
    const [allItems, setAllItems] = useState<{ attractions: any[], events: any[], transports: any[] }>({
        attractions: [],
        events: [],
        transports: []
    });
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [markers, setMarkers] = useState<any[]>([]);

    useEffect(() => {
        fetchAllData();
    }, []);

    useEffect(() => {
        filterData();
    }, [activeTab, allItems]);

    const fetchAllData = async () => {
        setLoading(true);
        try {
            const [attractionsRes, eventsRes, transportRes] = await Promise.all([
                fetch('/api/attractions'),
                fetch('/api/events'),
                fetch('/api/transport')
            ]);

            const attractionsData = await attractionsRes.json();
            const eventsData = await eventsRes.json();
            const transportData = await transportRes.json();

            setAllItems({
                attractions: attractionsData.attractions || [],
                events: eventsData.events || [],
                transports: transportData.transports || []
            });
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterData = () => {
        let filteredItems: any[] = [];
        let mapMarkers: any[] = [];

        if (activeTab === 'All' || activeTab === 'Attraction') {
            const attrs = allItems.attractions;
            filteredItems = [...filteredItems, ...attrs.map((a: any) => ({ ...a, type: 'Attraction' }))];
            mapMarkers = [...mapMarkers, ...attrs.map((a: any) => ({
                lat: a.location.coordinates[1],
                lng: a.location.coordinates[0],
                title: a.name,
                type: 'Attraction'
            }))];
        }

        if (activeTab === 'All' || activeTab === 'Event') {
            const events = allItems.events;
            filteredItems = [...filteredItems, ...events.map((e: any) => ({ ...e, type: 'Event' }))];
            mapMarkers = [...mapMarkers, ...events.map((e: any) => ({
                lat: e.location.coordinates[1],
                lng: e.location.coordinates[0],
                title: e.name,
                type: 'Event'
            }))];
        }

        if (activeTab === 'All' || activeTab === 'Transport') {
            const transports = allItems.transports;
            filteredItems = [...filteredItems, ...transports.map((t: any) => ({ ...t, type: 'Transport' }))];
        }

        setData(filteredItems);
        setMarkers(mapMarkers);
    };

    const tabs = ['All', 'Attraction', 'Event', 'Transport'];

    return (
        <div className="min-h-screen pt-28 pb-12 px-4 bg-white">
            <div className="container-custom">
                <BackButton />
                {/* Header Section */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-teal-900 mb-8">
                        Explore Local Spots
                    </h1>

                    {/* Tabs */}
                    <div className="inline-flex bg-white shadow-lg rounded-full padding-1 mb-8">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === tab
                                    ? 'bg-teal-700 text-white shadow-md'
                                    : 'text-slate-500 hover:text-teal-700 hover:bg-slate-50'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Map Section */}
                <div className="mb-12 rounded-3xl overflow-hidden border border-slate-200 shadow-2xl">
                    <Map markers={markers} zoom={9} />
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <FaSpinner className="animate-spin text-4xl text-teal-600" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {data.map((item: any, idx) => (
                            item.type === 'Transport' ? (
                                // Transport Card
                                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100">
                                    {item.images?.[0] && (
                                        <div className="h-48 mb-4 rounded-xl overflow-hidden">
                                            <img
                                                src={item.images[0]}
                                                alt={item.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    )}
                                    <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
                                    <p className="text-sm text-slate-500 capitalize">{item.type} Service</p>
                                    <div className="mt-4 text-sm text-slate-600">
                                        <p><strong>Route:</strong> {item.route}</p>
                                        <p><strong>Schedule:</strong> {item.schedule?.frequency} ({item.schedule?.operatingHours})</p>
                                    </div>
                                </div>
                            ) : (
                                // Standard Card
                                <CategoryCard
                                    key={item._id}
                                    id={item._id}
                                    title={item.name}
                                    description={item.description}
                                    image={item.images?.[0] || '/placeholder.jpg'}
                                    category={item.category}
                                    location={`${item.location.city}, ${item.location.state}`}
                                    rating={item.averageRating || 4.5}
                                    totalReviews={item.totalReviews || 10}
                                    type={item.type.toLowerCase()}
                                />
                            )
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
