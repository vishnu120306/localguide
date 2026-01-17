'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FaUser, FaCalendar, FaUsers, FaComments, FaCheck, FaTimes, FaPlus, FaBriefcase } from 'react-icons/fa';
import ChatModal from '@/components/ChatModal';
import BackButton from '@/components/BackButton';
import CreateContentForm from '@/components/CreateContentForm';
import GuideProfileForm from '@/components/GuideProfileForm';

export default function GuidePortal() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedChat, setSelectedChat] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<'bookings' | 'profile'>('bookings');

    useEffect(() => {
        if (session) {
            fetchBookings();
        }
    }, [session]);

    const fetchBookings = async () => {
        try {
            const response = await fetch('/api/bookings');
            const data = await response.json();
            setBookings(Array.isArray(data) ? data : (data.bookings || []));
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        try {
            const response = await fetch(`/api/bookings/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });

            if (response.ok) {
                // Refresh bookings
                fetchBookings();
            } else {
                alert('Failed to update status');
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    if (status === 'loading' || loading) {
        return <div className="min-h-screen flex items-center justify-center text-primary-600">Loading portal...</div>;
    }

    if (status === 'unauthenticated') {
        router.push('/login');
        return null;
    }

    if (session?.user && (session.user as any).role !== 'guide') {
        router.push('/');
        return null;
    }

    return (
        <div className="min-h-screen bg-slate-50 py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <BackButton />
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-4xl font-display font-bold text-slate-800">Guide Portal</h1>
                            <span className="bg-teal-50 text-teal-700 text-sm px-3 py-1 rounded-full font-bold border border-teal-200">
                                Guide
                            </span>
                        </div>
                        <p className="text-slate-600">Welcome back. Manage your bookings and contribute to the community.</p>
                    </div>
                </div>

                {/* Tab Switcher */}
                <div className="flex gap-4 mb-8 p-1 bg-slate-100 rounded-2xl w-fit">
                    <button
                        onClick={() => setActiveTab('bookings')}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === 'bookings' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <FaBriefcase /> Manage Bookings
                    </button>
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${activeTab === 'profile' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <FaUser /> Profile Settings
                    </button>
                </div>

                {activeTab === 'profile' ? (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center text-sm">
                                <FaUser />
                            </span>
                            Profile Management
                        </h2>
                        <GuideProfileForm />
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center text-sm">
                                <FaCalendar />
                            </span>
                            Manage Bookings
                        </h2>

                        {bookings.length === 0 ? (
                            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 text-center">
                                <p className="text-slate-500">No active bookings found.</p>
                            </div>
                        ) : (
                            bookings.map((booking: any) => (
                                <div key={booking._id} className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 mb-8">
                                    <div className="grid lg:grid-cols-3 gap-12">
                                        {/* Left Column: Traveler Info */}
                                        <div className="lg:col-span-1 space-y-6">
                                            <h2 className="text-2xl font-display font-bold text-primary-800">Booking Info</h2>

                                            <div className="space-y-4 text-slate-700">
                                                <div>
                                                    <label className="block text-sm font-bold text-slate-900">Type:</label>
                                                    <div className="flex items-center gap-2">
                                                        {booking.itemType}
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-bold text-slate-900">Date:</label>
                                                    <div className="flex items-center gap-2">
                                                        <FaCalendar className="text-slate-400" /> {new Date(booking.date).toISOString().split('T')[0]}
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-bold text-slate-900">Guests:</label>
                                                    <div className="flex items-center gap-2">
                                                        <FaUsers className="text-slate-400" /> {booking.guests}
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-bold text-slate-900 mb-2">Status:</label>
                                                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                    {booking.status}
                                                </span>
                                            </div>

                                            <div className="pt-6 space-y-3">
                                                <button
                                                    onClick={() => setSelectedChat({
                                                        id: booking._id,
                                                        itemTitle: booking.itemTitle,
                                                        guideId: booking.guide,
                                                        userId: booking.user
                                                    })}
                                                    className="w-full border-2 border-primary-600 text-primary-700 px-4 py-2 rounded-lg font-bold hover:bg-primary-50 transition-colors flex items-center justify-center gap-2"
                                                >
                                                    <FaComments /> Chat with User
                                                </button>
                                                <div className="flex gap-3">
                                                    {booking.status === 'Pending' && (
                                                        <button
                                                            onClick={() => handleStatusUpdate(booking._id, 'Confirmed')}
                                                            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                                                        >
                                                            <FaCheck /> Accept
                                                        </button>
                                                    )}
                                                    {booking.status === 'Confirmed' && (
                                                        <button
                                                            onClick={() => handleStatusUpdate(booking._id, 'Completed')}
                                                            className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                                                        >
                                                            <FaCheck /> Complete
                                                        </button>
                                                    )}
                                                    {booking.status === 'Pending' && (
                                                        <button
                                                            onClick={() => handleStatusUpdate(booking._id, 'Cancelled')}
                                                            className="flex-1 border-2 border-red-200 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                                                        >
                                                            <FaTimes /> Cancel
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Column: Planned Itinerary */}
                                        <div className="lg:col-span-2">
                                            <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Itinerary Item</h2>

                                            <div className="space-y-4">
                                                <div className="flex gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors border border-slate-100">
                                                    <img
                                                        src={booking.itemImage || '/placeholder.jpg'}
                                                        alt={booking.itemTitle}
                                                        className="w-24 h-24 rounded-xl object-cover shadow-sm"
                                                    />
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start">
                                                            <h3 className="font-bold text-lg text-slate-800 uppercase tracking-wide">{booking.itemTitle}</h3>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            <ChatModal
                isOpen={!!selectedChat}
                onClose={() => setSelectedChat(null)}
                booking={selectedChat}
            />
        </div>
    );
}
