'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaFilter, FaSearch, FaSpinner, FaMapMarkedAlt, FaBus, FaTaxi, FaTrain, FaShip } from 'react-icons/fa';
import BackButton from '@/components/BackButton';

export default function TransportPage() {
    const [transports, setTransports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchTransports();
    }, []);

    const fetchTransports = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/transport');
            const data = await response.json();
            setTransports(data.transports || []);
        } catch (error) {
            console.error('Error fetching transport:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredTransports = transports.filter((item: any) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getIcon = (type: string) => {
        switch (type.toLowerCase()) {
            case 'bus': return <FaBus />;
            case 'taxi': return <FaTaxi />;
            case 'train': return <FaTrain />;
            case 'ferry': return <FaShip />;
            default: return <FaBus />;
        }
    };

    return (
        <div className="min-h-screen py-28 px-4 bg-slate-50">
            <div className="container-custom">
                <BackButton className="mb-0" />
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
                        <Link href="/attractions" className="px-6 py-2 rounded-full text-slate-600 font-semibold hover:text-primary-600 transition-all">
                            Attraction
                        </Link>
                        <Link href="/events" className="px-6 py-2 rounded-full text-slate-600 font-semibold hover:text-primary-600 transition-all">
                            Event
                        </Link>
                        <button className="px-6 py-2 rounded-full bg-primary-600 text-white font-semibold shadow-md transition-all">
                            Transport
                        </button>
                    </div>
                </div>

                {/* Map View Placeholder */}
                <div className="w-full h-64 bg-slate-200 rounded-3xl mb-12 relative overflow-hidden group cursor-pointer shadow-inner">
                    <div className="absolute inset-0 bg-[url('https://mt1.google.com/vt/lyrs=m&x=1310&y=3166&z=13')] bg-cover opacity-60 group-hover:opacity-80 transition-all"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <button className="bg-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 text-primary-600 hover:scale-105 transition-transform">
                            <FaMapMarkedAlt /> View Route Map
                        </button>
                    </div>
                </div>

                {/* Search */}
                <div className="max-w-md mx-auto mb-12 relative">
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search transport..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-400 outline-none shadow-sm"
                    />
                </div>

                {/* List */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <FaSpinner className="animate-spin text-4xl text-primary-500" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTransports.map((item: any) => (
                            <div key={item._id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100">
                                {item.images?.[0] && (
                                    <div className="h-48 mb-4 rounded-xl overflow-hidden">
                                        <img
                                            src={item.images[0]}
                                            alt={item.name}
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                )}
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center text-xl">
                                        {getIcon(item.type)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
                                        <p className="text-sm text-slate-500 capitalize">{item.type} Service</p>
                                    </div>
                                </div>
                                <div className="space-y-2 text-sm text-slate-600">
                                    <div className="flex justify-between">
                                        <span>Route:</span>
                                        <span className="font-medium text-slate-800">{item.route}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Fare:</span>
                                        <span className="font-medium text-slate-800">{item.fare?.amount} {item.fare?.currency}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Schedule:</span>
                                        <span className="font-medium text-slate-800">{item.schedule?.frequency} ({item.schedule?.operatingHours})</span>
                                    </div>
                                </div>
                                <button className="w-full mt-4 btn-outline text-sm py-2">
                                    View Details
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
