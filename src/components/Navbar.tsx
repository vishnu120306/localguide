'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { data: session } = useSession();
    const pathname = usePathname();
    const isLoginPage = pathname === '/login';

    useEffect(() => {
        setMounted(true);
    }, []);

    const navLinks = [
        { name: 'Explore', href: '/explore' },
        { name: 'Sample Trips', href: '/sample-trips' },
        { name: 'Meet Our Guides', href: '/guides' },
        { name: 'My Itinerary', href: '/itinerary' },
    ];

    if (session) {
        navLinks.push({ name: 'My Bookings', href: '/bookings' });
        navLinks.push({ name: 'Messages', href: '/messages' });
    }

    if ((session?.user as any)?.role === 'guide') {
        // Add Guide Portal as the next to last link or custom position
        navLinks.push({ name: 'Guide Portal', href: '/guide-portal' });
        navLinks.push({ name: 'Add Places', href: '/add-places' });
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-slate-100">
            <div className="container-custom">
                <div className="flex items-center justify-between h-20 px-4">
                    {/* Logo (Text Only per screenshot, keeping it simple) */}
                    <Link href="/" className="text-2xl font-display font-bold text-teal-800">
                        Local Tourist Guide
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`font-semibold transition-colors duration-300 ${link.name === 'Explore'
                                    ? 'bg-teal-50 text-teal-700 px-4 py-2 rounded-full'
                                    : 'text-slate-600 hover:text-teal-700'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Auth / Profile */}
                    <div className="hidden md:flex items-center gap-4">
                        {mounted && (session ? (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-slate-700">Hi, {session.user?.name}</span>
                                    {(session.user as any).role === 'guide' && (
                                        <span className="bg-teal-50 text-teal-700 text-xs px-2 py-0.5 rounded-full font-bold border border-teal-200">
                                            Guide
                                        </span>
                                    )}
                                </div>
                                <button
                                    onClick={() => signOut()}
                                    className="border border-teal-700 text-teal-700 hover:bg-teal-700 hover:text-white px-5 py-2 rounded-full font-semibold transition-all"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link href="/login" className="text-slate-700 font-semibold hover:text-teal-700">
                                    Login
                                </Link>
                                <Link href="/register" className="bg-teal-700 text-white px-5 py-2 rounded-full font-semibold hover:bg-teal-800 transition-all">
                                    Sign Up
                                </Link>
                            </>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-slate-700 text-2xl"
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden py-4 px-4 space-y-4 animate-slide-down bg-white border-t border-slate-100">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block text-slate-700 hover:text-teal-700 font-semibold py-2"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-slate-100 space-y-3">
                            {mounted && (session ? (
                                <>
                                    <div className="flex items-center justify-center gap-2 mb-2">
                                        <div className="text-center font-semibold text-slate-700">Hi, {session.user?.name}</div>
                                        {(session.user as any).role === 'guide' && (
                                            <span className="bg-teal-50 text-teal-700 text-xs px-2 py-0.5 rounded-full font-bold border border-teal-200">
                                                Guide
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => {
                                            signOut();
                                            setIsOpen(false);
                                        }}
                                        className="w-full border border-teal-700 text-teal-700 py-2 rounded-full font-semibold hover:bg-teal-50"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        onClick={() => setIsOpen(false)}
                                        className="block text-center text-slate-700 font-semibold py-2"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href="/register"
                                        onClick={() => setIsOpen(false)}
                                        className="block text-center bg-teal-700 text-white py-2 rounded-full font-semibold"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
