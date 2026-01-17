'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { FaCalendarAlt, FaUser, FaTimes, FaSpinner } from 'react-icons/fa';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    item: {
        id: string;
        title: string;
        type: 'Event' | 'SampleTrip' | 'Itinerary';
        price?: number;
        currency?: string;
        image?: string;
        description?: string;
        features?: { label: string; value: string | number }[];
    } | null;
}

export default function BookingModal({ isOpen, onClose, item }: BookingModalProps) {
    const router = useRouter();
    const { data: session } = useSession();
    const [guests, setGuests] = useState(1);
    const [date, setDate] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const [guides, setGuides] = useState([]);
    const [selectedGuide, setSelectedGuide] = useState('');

    useEffect(() => {
        if (isOpen) {
            fetchGuides();
        }
    }, [isOpen]);

    const fetchGuides = async () => {
        try {
            const res = await fetch('/api/guides');
            const data = await res.json();
            if (data.guides) {
                setGuides(data.guides);
            }
        } catch (err) {
            console.error('Failed to fetch guides', err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!session) {
            router.push('/login');
            return;
        }

        if (!item) return;
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    item: item.id,
                    itemType: item.type,
                    itemTitle: item.title,
                    itemImage: item.image,
                    date: date || new Date().toISOString(), // Default to today if not picked
                    guests,
                    totalAmount: (item.price || 0) * guests,
                    currency: item.currency || 'INR',
                    guide: selectedGuide || undefined,
                    status: selectedGuide ? 'Pending' : 'Confirmed' // Pending if guide involved
                }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to book');
            }

            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onClose();
            }, 2000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen || !item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl w-full max-w-md h-[90vh] overflow-y-auto shadow-2xl animate-fade-in relative flex flex-col">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white hover:text-white/80 transition-colors z-10 bg-black/20 p-2 rounded-full"
                >
                    <FaTimes />
                </button>

                {/* Header */}
                <div className="bg-gradient-to-r from-primary-600 to-teal-600 p-6 text-white shrink-0 relative overflow-hidden">
                    {item.image && (
                        <div className="absolute inset-0 opacity-20">
                            <img src={item.image} alt="" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div className="relative z-10">
                        <h2 className="text-2xl font-display font-bold">{item.title}</h2>
                        <p className="text-white/80 text-sm mt-1">{item.type} Booking</p>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto flex-grow">
                    {/* Item Details (Optional) */}
                    {(item.description || item.features) && (
                        <div className="mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            {item.description && (
                                <p className="text-slate-600 text-sm mb-4 leading-relaxed">{item.description}</p>
                            )}
                            {item.features && (
                                <div className="grid grid-cols-2 gap-3">
                                    {item.features.map((feat, idx) => (
                                        <div key={idx} className="bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                                            <span className="block text-xs text-slate-400 font-bold uppercase">{feat.label}</span>
                                            <span className="block text-sm font-semibold text-slate-800 truncate">{feat.value}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {success ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                                <FaCalendarAlt />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Booking Request Sent!</h3>
                            <p className="text-slate-600">
                                {selectedGuide ? 'Your guide has been notified.' : 'You are all set!'}
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                                    {error}
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Select Guide (Optional)</label>
                                <select
                                    value={selectedGuide}
                                    onChange={(e) => setSelectedGuide(e.target.value)}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                                >
                                    <option value="">No specific guide</option>
                                    {guides.map((guide: any) => (
                                        <option key={guide._id} value={guide._id}>
                                            {guide.name} ({guide.location?.city})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Select Date</label>
                                <div className="relative">
                                    <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="date"
                                        required
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Number of Guests</label>
                                <div className="relative">
                                    <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="number"
                                        min="1"
                                        required
                                        value={guests}
                                        onChange={(e) => setGuests(parseInt(e.target.value))}
                                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-primary-500/30 flex items-center justify-center gap-2"
                                >
                                    {loading ? <FaSpinner className="animate-spin" /> :
                                        (!session ? 'Login to Book' : (selectedGuide ? 'Request Booking' : 'Confirm Booking'))
                                    }
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
