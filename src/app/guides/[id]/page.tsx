'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { FaStar, FaMapMarkerAlt, FaCheckCircle, FaLanguage, FaBriefcase, FaCalendarAlt, FaQuoteLeft, FaSpinner } from 'react-icons/fa';
import BackButton from '@/components/BackButton';
import BookingModal from '@/components/BookingModal';

export default function GuideDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [guide, setGuide] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    useEffect(() => {
        if (params.id) {
            fetchGuide();
        }
    }, [params.id]);

    const fetchGuide = async () => {
        try {
            const response = await fetch(`/api/guides/${params.id}`);
            if (response.ok) {
                const data = await response.json();
                setGuide(data.guide);
            } else {
                console.error('Failed to fetch guide');
            }
        } catch (error) {
            console.error('Error fetching guide:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <FaSpinner className="animate-spin text-4xl text-teal-600" />
            </div>
        );
    }

    if (!guide) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-slate-500">
                <p className="text-xl mb-4">Guide not found</p>
                <button onClick={() => router.push('/guides')} className="btn btn-primary">Back to Guides</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-20 pt-28">
            <div className="container-custom max-w-5xl">
                <BackButton />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left Column: Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden sticky top-32">
                            <div className="h-32 bg-gradient-to-br from-teal-500 to-emerald-500 relative">
                                {guide.verified && (
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-teal-700 flex items-center gap-1 shadow-sm">
                                        <FaCheckCircle /> Verified
                                    </div>
                                )}
                            </div>
                            <div className="px-8 pb-8">
                                <div className="relative -mt-16 mb-6">
                                    <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-white shadow-lg mx-auto">
                                        <Image
                                            src={guide.profilePicture || '/default-avatar.png'}
                                            alt={guide.name}
                                            width={128}
                                            height={128}
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                <div className="text-center mb-6">
                                    <h1 className="text-2xl font-display font-bold text-slate-900">{guide.name}</h1>
                                    <div className="flex items-center justify-center gap-1 text-slate-500 text-sm mt-1">
                                        <FaMapMarkerAlt className="text-teal-500" />
                                        <span>{guide.location?.city || 'Local'}, {guide.location?.state || 'Kerala'}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center gap-2 mb-8 p-3 bg-slate-50 rounded-2xl">
                                    <div className="text-center px-4 border-r border-slate-200">
                                        <div className="text-lg font-bold text-slate-900">{guide.experience || 0}</div>
                                        <div className="text-[10px] uppercase font-bold text-slate-400">Exp. Years</div>
                                    </div>
                                    <div className="text-center px-4">
                                        <div className="text-lg font-bold text-slate-900">{guide.rating || 4.8}</div>
                                        <div className="text-[10px] uppercase font-bold text-slate-400">Rating</div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setIsBookingOpen(true)}
                                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-teal-100 transition-all flex items-center justify-center gap-2 mb-4"
                                >
                                    Book to a Guide
                                </button>

                                <div className="text-center">
                                    <span className="text-2xl font-bold text-teal-700">₹{guide.pricePerDay || 0}</span>
                                    <span className="text-slate-400 text-sm"> / day</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Bio */}
                        <section className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <FaQuoteLeft className="text-teal-500 text-sm" /> About Me
                            </h2>
                            <p className="text-slate-600 leading-relaxed italic">
                                "{guide.bio || 'Welcome! I am a passionate local guide dedicated to showing you the true essence of our region. Let\'s explore hidden gems and create unforgettable memories together.'}"
                            </p>
                        </section>

                        {/* Expertise & Languages */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <section className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <FaStar className="text-teal-500" /> Expertise
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {(guide.expertise || ['Local Culture', 'Heritage Sites', 'Food Tours']).map((item: string, idx: number) => (
                                        <span key={idx} className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-bold border border-teal-100">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </section>

                            <section className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <FaLanguage className="text-teal-500" /> Languages
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {(guide.languages || ['English', 'Malayalam']).map((lang: string, idx: number) => (
                                        <span key={idx} className="px-3 py-1 bg-slate-50 text-slate-700 rounded-full text-xs font-bold border border-slate-100">
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Additional Info */}
                        <section className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <FaBriefcase className="text-teal-500" /> Professional Details
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-center border-b border-slate-50 pb-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-teal-600 mr-4">
                                        <FaCalendarAlt />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-400 uppercase">Operating Since</p>
                                        <p className="font-semibold text-slate-800">{new Date(guide.createdAt).getFullYear()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-teal-600 mr-4">
                                        <FaCheckCircle />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-400 uppercase">Availability</p>
                                        <p className="font-semibold text-slate-800">{guide.available ? 'Available Now' : 'Currently Busy'}</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                item={{
                    id: guide._id,
                    title: `Expert Guidance with ${guide.name}`,
                    type: 'Guide',
                    price: guide.pricePerDay,
                    currency: 'INR',
                    image: guide.profilePicture,
                    description: guide.bio,
                    guideId: guide._id
                }}
            />
        </div>
    );
}
