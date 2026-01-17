'use client';

import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FaPaperPlane, FaSpinner, FaUser, FaComments, FaCalendarAlt, FaChevronRight } from 'react-icons/fa';
import BackButton from '@/components/BackButton';

interface UserProfile {
    _id: string;
    name: string;
    email: string;
    profilePicture?: string;
}

interface Booking {
    _id: string;
    itemTitle: string;
    itemImage: string;
    guide?: UserProfile | string;
    user: UserProfile | string;
    status: string;
    date: string;
}

interface Message {
    _id: string;
    sender: string;
    content: string;
    createdAt: string;
}

export default function MessagesPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [bookings, setBookings] = useState<Booking[]>([]);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [loadingBookings, setLoadingBookings] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [sending, setSending] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        } else if (status === 'authenticated') {
            fetchBookings();
        }
    }, [status]);

    useEffect(() => {
        if (selectedBooking) {
            fetchMessages(selectedBooking._id);
            const interval = setInterval(() => fetchMessages(selectedBooking._id), 5000);
            return () => clearInterval(interval);
        }
    }, [selectedBooking]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchBookings = async () => {
        try {
            const response = await fetch('/api/bookings');
            if (response.ok) {
                const data = await response.json();
                // Only show confirmed bookings for chat
                const confirmed = data.filter((b: Booking) => b.status === 'Confirmed');
                setBookings(confirmed);
            }
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoadingBookings(false);
        }
    };

    const fetchMessages = async (bookingId: string) => {
        try {
            const response = await fetch(`/api/messages?bookingId=${bookingId}`);
            if (response.ok) {
                const data = await response.json();
                setMessages(data);
            }
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    };

    const getPartner = (booking: Booking) => {
        const isGuide = (session?.user as any)?.role === 'guide';

        // If I am the guide, partner is the user.
        // If I am the user, partner is the guide.

        if (isGuide) {
            return typeof booking.user === 'object' ? booking.user : { name: 'Traveler', profilePicture: '' };
        } else {
            return typeof booking.guide === 'object' ? booking.guide : { name: 'Guide', profilePicture: '' };
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedBooking || sending) return;

        setSending(true);
        try {
            const isGuide = (session as any)?.user?.role === 'guide';
            // Extract IDs safely
            const userId = typeof selectedBooking.user === 'object' ? selectedBooking.user._id : selectedBooking.user;
            const guideId = typeof selectedBooking.guide === 'object' ? (selectedBooking.guide as any)._id : selectedBooking.guide;

            const recipientId = isGuide ? userId : guideId;

            if (!recipientId) throw new Error('Recipient not found');

            const response = await fetch('/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    bookingId: selectedBooking._id,
                    recipientId,
                    content: newMessage,
                }),
            });

            if (response.ok) {
                setNewMessage('');
                fetchMessages(selectedBooking._id);
            }
        } catch (error) {
            console.error('Error sending message:', error);
        } finally {
            setSending(false);
        }
    };

    if (status === 'loading' || loadingBookings) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <FaSpinner className="animate-spin text-4xl text-teal-600" />
            </div>
        );
    }

    const currentPartner = selectedBooking ? getPartner(selectedBooking) : null;

    return (
        <div className="min-h-screen pt-24 pb-8 bg-slate-50">
            <div className="container-custom max-w-6xl h-[calc(100vh-140px)]">
                <div className="mb-4">
                    <BackButton />
                </div>
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden h-full flex">

                    {/* Sidebar: Conversations List */}
                    <div className="w-full md:w-80 border-r border-slate-100 flex flex-col">
                        <div className="p-6 border-b border-slate-100">
                            <h1 className="text-2xl font-display font-bold text-teal-900">Messages</h1>
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            {bookings.length === 0 ? (
                                <div className="p-8 text-center text-slate-400">
                                    <FaComments className="text-4xl mx-auto mb-4 opacity-20" />
                                    <p>No active chats found.</p>
                                    <p className="text-sm mt-2">Book a guide to start chatting!</p>
                                </div>
                            ) : (
                                bookings.map((booking) => {
                                    const partner = getPartner(booking);
                                    return (
                                        <button
                                            key={booking._id}
                                            onClick={() => setSelectedBooking(booking)}
                                            className={`w-full text-left p-4 hover:bg-slate-50 transition-colors flex items-center gap-3 border-b border-slate-50/50 ${selectedBooking?._id === booking._id ? 'bg-teal-50 border-l-4 border-l-teal-600' : ''
                                                }`}
                                        >
                                            <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 flex-shrink-0 border-2 border-white shadow-sm">
                                                {partner.profilePicture ? (
                                                    <img src={partner.profilePicture} alt={partner.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-teal-100 text-teal-600 font-bold text-lg">
                                                        {partner.name?.charAt(0) || <FaUser />}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-bold text-slate-800 truncate">{partner.name}</h3>
                                                <p className="text-xs text-slate-500 truncate mt-0.5">
                                                    {booking.itemTitle}
                                                </p>
                                            </div>
                                            <FaChevronRight className="text-slate-300 text-xs" />
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Chat Area */}
                    <div className="hidden md:flex flex-1 flex-col relative bg-slate-50/30">
                        {selectedBooking && currentPartner ? (
                            <>
                                {/* Chat Header */}
                                <div className="bg-white p-4 border-b border-slate-100 flex items-center justify-between shadow-sm z-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 border-2 border-slate-100">
                                            {currentPartner.profilePicture ? (
                                                <img src={currentPartner.profilePicture} alt={currentPartner.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-teal-100 text-teal-600 font-bold text-xl">
                                                    {currentPartner.name?.charAt(0) || <FaUser />}
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <h2 className="font-bold text-lg text-slate-900">{currentPartner.name}</h2>
                                            <p className="text-xs text-slate-500 flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                Online regarding {selectedBooking.itemTitle}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Messages Container */}
                                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                    {messages.length === 0 ? (
                                        <div className="h-full flex flex-col items-center justify-center text-slate-400">
                                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                                                <FaComments className="text-2xl text-teal-500" />
                                            </div>
                                            <p className="font-medium">No messages yet</p>
                                            <p className="text-sm">Say hello to {currentPartner.name}!</p>
                                        </div>
                                    ) : (
                                        messages.map((msg) => {
                                            const currentUserId = (session?.user as any)?.id;
                                            const isMe = currentUserId && msg.sender === currentUserId;
                                            return (
                                                <div
                                                    key={msg._id}
                                                    className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                                                >
                                                    <div
                                                        className={`max-w-[70%] rounded-2xl p-4 shadow-sm ${isMe
                                                            ? 'bg-teal-600 text-white rounded-tr-none'
                                                            : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                                                            }`}
                                                    >
                                                        <p className="text-sm leading-relaxed">{msg.content}</p>
                                                        <p className={`text-[10px] mt-2 ${isMe ? 'text-teal-100' : 'text-slate-400'}`}>
                                                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Message Input */}
                                <div className="p-6 bg-white border-t border-slate-100">
                                    <form onSubmit={handleSendMessage} className="flex gap-3">
                                        <input
                                            type="text"
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            placeholder="Type your message here..."
                                            className="flex-1 px-6 py-3 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                                        />
                                        <button
                                            type="submit"
                                            disabled={sending || !newMessage.trim()}
                                            className="bg-teal-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-700 transition-all disabled:opacity-50 disabled:hover:scale-100 active:scale-95 shadow-lg shadow-teal-600/20"
                                        >
                                            {sending ? <FaSpinner className="animate-spin" /> : <FaPaperPlane />}
                                            <span className="hidden sm:inline">Send</span>
                                        </button>
                                    </form>
                                </div>
                            </>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-400">
                                <FaComments className="text-6xl mb-6 opacity-10" />
                                <h2 className="text-xl font-display font-bold text-slate-600 mb-2">Your Conversations</h2>
                                <p>Select a chat from the sidebar to view messages.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
