'use client';

import Link from 'next/link';
import { FaSearch, FaMapMarkedAlt, FaCalendarAlt, FaUserTie } from 'react-icons/fa';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=3200&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container-custom px-4 py-20 mt-16 text-center">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 drop-shadow-lg animate-slide-up">
                        Discover the World's <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-primary-100">
                            Most Extraordinary Places
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-200 mb-12 max-w-3xl mx-auto animate-slide-up animation-delay-200 font-light">
                        Explore authentic local attractions, cultural events, and connect with expert guides for an unforgettable experience.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-6 justify-center mb-20 animate-slide-up animation-delay-400">
                        <Link href="/attractions" className="bg-primary-600 hover:bg-primary-500 text-white text-lg font-bold px-10 py-4 rounded-full shadow-lg hover:shadow-primary-500/30 transition-all transform hover:-translate-y-1">
                            Start Exploring 🌴
                        </Link>
                    </div>


                </div>
            </div>
        </section>
    );
}
