'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FaComments, FaCheck, FaTimes } from 'react-icons/fa';
import ChatModal from '@/components/ChatModal';
import BackButton from '@/components/BackButton';

export default function BookingsPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedChat, setSelectedChat] = useState<any>(null);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        } else if (status === 'authenticated') {
            fetchBookings();
        }
    }, [status, router]);

    const fetchBookings = async () => {
        try {
            const response = await fetch('/api/bookings');
            if (response.ok) {
                const data = await response.json();
                setBookings(data || []);
            }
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
                fetchBookings();
            } else {
                alert('Failed to update status');
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    if (status === 'loading' || (loading && status === 'authenticated')) {
        return <div className="min-h-screen pt-28 px-4 flex justify-center"><div className="animate-spin text-4xl text-teal-600">⌛</div></div>;
    }

    return (
        <div className="min-h-screen pt-28 px-4 pb-12 bg-slate-50">
            <div className="container-custom max-w-5xl">
                <BackButton />
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-display font-bold text-teal-900 mb-2">My Bookings</h1>
                    <p className="text-slate-600">Track your upcoming adventures and local guide assignments.</p>
                </div>

                {bookings.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100">
                        <p className="text-slate-500 text-lg">You haven't booked anything yet.</p>
                        <a href="/explore" className="text-teal-600 font-bold hover:underline mt-4 inline-block">Start Exploring</a>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {bookings.map((booking: any) => (
                            <div key={booking._id} className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                                <div className="grid grid-cols-1 lg:grid-cols-10 gap-12">
                                    {/* Trip Details Column */}
                                    <div className="lg:col-span-3 space-y-6 border-r border-slate-100 pr-4">
                                        <h2 className="text-2xl font-display font-bold text-teal-800">Trip Details</h2>
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-slate-800">Date:</span>
                                                <span className="text-slate-600">{new Date(booking.date).toISOString().split('T')[0]}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-slate-800">Guests:</span>
                                                <span className="text-slate-600">{booking.guests}</span>
                                            </div>
                                            {/* Amount Removed as per user request */}
                                            <div>
                                                <span className="font-bold text-slate-800 block mb-2">Status:</span>
                                                <span className={`inline-flex items-center px-4 py-1.5 rounded-full font-bold text-sm ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                    {booking.status}
                                                </span>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="space-y-2 pt-2">
                                                {booking.status !== 'Confirmed' && booking.status !== 'Cancelled' && (
                                                    <button
                                                        onClick={() => handleStatusUpdate(booking._id, 'Confirmed')}
                                                        className="w-full bg-green-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2"
                                                    >
                                                        <FaCheck /> Confirm
                                                    </button>
                                                )}

                                                {booking.status === 'Pending' && (
                                                    <button
                                                        onClick={() => handleStatusUpdate(booking._id, 'Cancelled')}
                                                        className="w-full border-2 border-red-200 text-red-600 px-4 py-2 rounded-xl font-bold hover:bg-red-50 transition-all flex items-center justify-center gap-2"
                                                    >
                                                        <FaTimes /> Cancel
                                                    </button>
                                                )}
                                            </div>

                                            {booking.status === 'Confirmed' && booking.guide && (
                                                <button
                                                    onClick={() => setSelectedChat({
                                                        id: booking._id,
                                                        itemTitle: booking.itemTitle,
                                                        guideId: booking.guide,
                                                        userId: booking.user
                                                    })}
                                                    className="w-full bg-teal-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-teal-700 transition-all flex items-center justify-center gap-2"
                                                >
                                                    <FaComments /> Chat with Guide
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Itinerary Column - Simplified to show just the booked item for now */}
                                    <div className="lg:col-span-7">
                                        <h2 className="text-2xl font-display font-bold text-teal-800 mb-6">Booked Item</h2>
                                        <div className="flex gap-4 p-4 bg-teal-50/50 rounded-2xl border border-teal-100/50 hover:shadow-md transition-all">
                                            <div className="w-20 h-20 flex-shrink-0">
                                                <img
                                                    src={booking.itemImage || '/placeholder.jpg'}
                                                    alt={booking.itemTitle}
                                                    className="w-full h-full object-cover rounded-xl shadow-sm"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-bold text-slate-900 truncate pr-4">{booking.itemTitle}</h3>
                                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                                    {booking.itemType} Booking
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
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
