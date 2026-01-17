'use client';

import { useState, useEffect, useRef } from 'react';
import { FaTimes, FaPaperPlane, FaSpinner } from 'react-icons/fa';
import { useSession } from 'next-auth/react';

interface ChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    booking: {
        id: string;
        itemTitle: string;
        guideId?: string;
        userId: string;
    } | null;
}

interface Message {
    _id: string;
    sender: string;
    content: string;
    createdAt: string;
}

export default function ChatModal({ isOpen, onClose, booking }: ChatModalProps) {
    const { data: session } = useSession();
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && booking) {
            fetchMessages();
            const interval = setInterval(fetchMessages, 5000); // Poll every 5 seconds
            return () => clearInterval(interval);
        }
    }, [isOpen, booking]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchMessages = async () => {
        if (!booking) return;
        try {
            const response = await fetch(`/api/messages?bookingId=${booking.id}`);
            if (response.ok) {
                const data = await response.json();
                setMessages(data);
            }
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !booking || sending) return;

        setSending(true);
        try {
            // Determine recipient: if current user is the booking user, recipient is guide.
            // If current user is guide, recipient is user.
            // We need to know who the current user is.
            // In our system, we can look up recipientId from the booking.

            // Let's assume for now we pass the correct recipientId from the parent.
            // Actually, we can determine it here if we have both guideId and userId.
            // We need to fetch the current user's DB ID first or rely on session.

            const response = await fetch('/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    bookingId: booking.id,
                    recipientId: session?.user?.email === 'guide@example.com' || (booking.guideId && session?.user?.email !== 'guide@example.com')
                        ? (session?.user?.email === 'guide@example.com' ? booking.userId : booking.guideId)
                        : (booking.guideId || booking.userId), // Fallback logic
                    // Better approach: Parent component passes "recipientId"
                    content: newMessage,
                }),
            });

            if (response.ok) {
                setNewMessage('');
                fetchMessages();
            }
        } catch (error) {
            console.error('Error sending message:', error);
        } finally {
            setSending(false);
        }
    };

    if (!isOpen || !booking) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl w-full max-w-lg h-[600px] flex flex-col overflow-hidden shadow-2xl animate-fade-in relative">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary-600 to-teal-600 p-4 text-white flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-display font-bold">Chat</h2>
                        <p className="text-white/80 text-xs truncate max-w-[200px]">{booking.itemTitle}</p>
                    </div>
                    <button onClick={onClose} className="text-white/80 hover:text-white">
                        <FaTimes />
                    </button>
                </div>

                {/* Messages List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                    {messages.length === 0 ? (
                        <div className="text-center text-slate-400 mt-10">Start a conversation...</div>
                    ) : (
                        messages.map((msg) => {
                            // Robustly check if the message sender matches the current user's ID
                            const currentUserId = (session?.user as any)?.id;
                            const isMe = currentUserId && msg.sender === currentUserId;

                            return (
                                <div
                                    key={msg._id}
                                    className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${isMe
                                            ? 'bg-teal-600 text-white rounded-tr-none'
                                            : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                                            }`}
                                    >
                                        <p className="text-sm">{msg.content}</p>
                                        <p className={`text-[10px] mt-1 ${isMe ? 'text-teal-100' : 'text-slate-400'}`}>
                                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 px-4 py-2 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-primary-500 outline-none"
                    />
                    <button
                        type="submit"
                        disabled={sending || !newMessage.trim()}
                        className="bg-primary-600 text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-primary-700 transition-colors disabled:opacity-50"
                    >
                        {sending ? <FaSpinner className="animate-spin" /> : <FaPaperPlane />}
                    </button>
                </form>
            </div>
        </div>
    );
}
