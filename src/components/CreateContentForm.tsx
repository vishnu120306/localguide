'use client';

import { useState } from 'react';
import { FaPlus, FaMapMarkerAlt, FaCalendarAlt, FaBus, FaImages, FaHeading, FaTag } from 'react-icons/fa';

type ContentType = 'attraction' | 'event' | 'transport';

export default function CreateContentForm() {
    const [activeTab, setActiveTab] = useState<ContentType>('attraction');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Shared Form State (Simplified)
    const [formData, setFormData] = useState({
        // Common
        name: '',
        title: '',
        description: '',
        category: '',
        city: 'Kochi',
        address: '',
        image: '',

        // Attraction specific
        price: '0',

        // Event specific
        startDate: '',
        endDate: '',
        venue: '',

        // Transport specific
        type: 'Bus',
        route: '',
        fare: '0'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        let endpoint = '';
        let body: any = {};

        try {
            if (activeTab === 'attraction') {
                endpoint = '/api/attractions';
                body = {
                    name: formData.name,
                    description: formData.description,
                    category: formData.category || 'Other',
                    location: {
                        type: 'Point',
                        coordinates: [76.2673, 9.9674], // Default Kochi coords
                        address: formData.address || formData.city,
                        city: formData.city,
                        state: 'Kerala'
                    },
                    images: [formData.image || 'https://images.unsplash.com/photo-1593693397690-362fae5f902e'],
                    entryFee: { adult: Number(formData.price), currency: 'INR' }
                };
            } else if (activeTab === 'event') {
                endpoint = '/api/events';
                body = {
                    title: formData.title,
                    description: formData.description,
                    category: formData.category || 'Other',
                    startDate: new Date(formData.startDate),
                    endDate: new Date(formData.endDate || formData.startDate),
                    location: {
                        type: 'Point',
                        coordinates: [76.2673, 9.9674],
                        address: formData.address || formData.city,
                        city: formData.city,
                        state: 'Kerala',
                        venueName: formData.venue
                    },
                    images: [formData.image || 'https://images.unsplash.com/photo-1545959828-00d984180dcc'],
                    ticketInfo: { available: true, price: Number(formData.price), currency: 'INR' },
                    organizer: { name: 'Local Guide', contact: 'N/A', email: 'guide@local.com' }
                };
            } else if (activeTab === 'transport') {
                endpoint = '/api/transport';
                body = {
                    name: formData.name,
                    type: formData.type,
                    route: formData.route,
                    location: { city: formData.city, state: 'Kerala' },
                    fare: { amount: Number(formData.fare), currency: 'INR' },
                    images: [formData.image || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957']
                };
            }

            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            if (res.ok) {
                setMessage({ type: 'success', text: `${activeTab} created successfully!` });
                setFormData({
                    name: '', title: '', description: '', category: '', city: 'Kochi', address: '', image: '',
                    price: '0', startDate: '', endDate: '', venue: '', type: 'Bus', route: '', fare: '0'
                });
            } else {
                const err = await res.json();
                setMessage({ type: 'error', text: err.error || 'Check fields and try again' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Something went wrong' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-12">
            {/* Tabs - Pill Style based on screenshot */}
            <div className="flex gap-4 p-6 border-b border-slate-50 bg-slate-50/30">
                {(['attraction', 'event', 'transport'] as const).map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-full text-sm font-bold capitalize transition-all border ${activeTab === tab
                            ? 'bg-teal-50 text-teal-700 border-teal-200 shadow-sm'
                            : 'bg-white text-slate-500 border-slate-200 hover:text-slate-800 hover:border-slate-300'
                            }`}
                    >
                        {tab}s
                    </button>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="p-8">
                {message.text && (
                    <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                        }`}>
                        {message.text}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Common Fields */}
                    <div className="md:col-span-2 space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaHeading className="text-[10px]" /> Name
                        </label>
                        <input
                            required
                            name={activeTab === 'event' ? 'title' : 'name'}
                            value={activeTab === 'event' ? formData.title : formData.name}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                            placeholder={activeTab === 'event' ? 'Title' : 'Name'}
                        />
                    </div>


                    <div className="md:col-span-2 space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            Description
                        </label>
                        <textarea
                            required
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                            placeholder="Brief details about this..."
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaMapMarkerAlt className="text-[10px]" /> City
                        </label>
                        <input
                            required
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaImages className="text-[10px]" /> Image URL
                        </label>
                        <input
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                            placeholder="https://..."
                        />
                    </div>

                    {/* Conditional Fields */}
                    {activeTab === 'event' && (
                        <>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                                    <FaCalendarAlt className="text-[10px]" /> Start Date
                                </label>
                                <input
                                    type="date"
                                    required
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                                    Venue Name
                                </label>
                                <input
                                    name="venue"
                                    value={formData.venue}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                                    placeholder="Fort Kochi Grounds"
                                />
                            </div>
                        </>
                    )}

                    {activeTab === 'transport' && (
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                                <FaBus className="text-[10px]" /> Route
                            </label>
                            <input
                                required
                                name="route"
                                value={formData.route}
                                onChange={handleChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                                placeholder="Kochi to Munnar"
                            />
                        </div>
                    )}

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            Price / Fare (INR)
                        </label>
                        <input
                            type="number"
                            name={activeTab === 'transport' ? 'fare' : 'price'}
                            value={activeTab === 'transport' ? formData.fare : formData.price}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                        />
                    </div>
                </div>

                <div className="mt-8">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-slate-300 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-100 transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? 'Creating...' : <><FaPlus /> Create {activeTab}</>}
                    </button>
                </div>
            </form>
        </div>
    );
}
