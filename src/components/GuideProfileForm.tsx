'use client';

import { useState, useEffect } from 'react';
import { FaUser, FaQuoteLeft, FaCheckCircle, FaGlobe, FaStar, FaRupeeSign, FaMapMarkerAlt, FaSave } from 'react-icons/fa';

export default function GuideProfileForm() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [formData, setFormData] = useState({
        bio: '',
        expertise: '',
        languages: '',
        experience: 0,
        pricePerDay: 800,
        city: '',
        available: true
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await fetch('/api/guide/profile');
            if (res.ok) {
                const data = await res.json();
                setFormData({
                    bio: data.bio || '',
                    expertise: data.expertise?.join(', ') || '',
                    languages: data.languages?.join(', ') || '',
                    experience: data.experience || 0,
                    pricePerDay: data.pricePerDay || 800,
                    city: data.location?.city || '',
                    available: data.available ?? true
                });
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target as any;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as any).checked : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            const res = await fetch('/api/guide/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    expertise: formData.expertise.split(',').map(s => s.trim()).filter(Boolean),
                    languages: formData.languages.split(',').map(s => s.trim()).filter(Boolean),
                    experience: Number(formData.experience),
                    pricePerDay: Number(formData.pricePerDay),
                }),
            });

            if (res.ok) {
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
            } else {
                const err = await res.json();
                setMessage({ type: 'error', text: err.error || 'Failed to update profile' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Something went wrong' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading profile...</div>;

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8">
                {message.text && (
                    <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {message.text}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Bio Section - Full Width */}
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaQuoteLeft className="text-[10px]" /> Professional Bio
                        </label>
                        <textarea
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            rows={4}
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500/20 transition-all resize-none"
                            placeholder="Tell travelers about yourself, your style, and why they should choose you..."
                        />
                    </div>

                    {/* Expertise */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaStar className="text-[10px]" /> Expertise (comma separated)
                        </label>
                        <input
                            name="expertise"
                            value={formData.expertise}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
                            placeholder="History, Culture, Food, Nature..."
                        />
                    </div>

                    {/* Languages */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaGlobe className="text-[10px]" /> Languages (comma separated)
                        </label>
                        <input
                            name="languages"
                            value={formData.languages}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
                            placeholder="English, Malayalam, Hindi..."
                        />
                    </div>

                    {/* Experience */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaUser className="text-[10px]" /> Experience (Years)
                        </label>
                        <input
                            type="number"
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
                        />
                    </div>

                    {/* Price Per Day */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaRupeeSign className="text-[10px]" /> Price per Day (INR)
                        </label>
                        <input
                            type="number"
                            name="pricePerDay"
                            value={formData.pricePerDay}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
                        />
                    </div>

                    {/* City */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 ml-1">
                            <FaMapMarkerAlt className="text-[10px]" /> Base City
                        </label>
                        <input
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
                            placeholder="Kochi"
                        />
                    </div>

                    {/* Availability Toggle */}
                    <div className="flex items-center justify-between p-4 bg-teal-50/50 rounded-2xl border border-teal-100">
                        <div>
                            <span className="block font-bold text-teal-900 text-sm">Profile Status</span>
                            <span className="text-xs text-teal-700">Set yourself as active to receive bookings</span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                name="available"
                                checked={formData.available}
                                onChange={handleChange}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
                        </label>
                    </div>
                </div>

                <div className="mt-10">
                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white font-bold py-4 rounded-2xl shadow-lg shadow-teal-100 transition-all flex items-center justify-center gap-2"
                    >
                        {saving ? 'Saving Changes...' : <><FaSave /> Save Profile Settings</>}
                    </button>
                </div>
            </div>
        </form>
    );
}
