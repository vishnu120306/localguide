'use client';

import { useRouter, usePathname } from 'next/navigation';
import { FaArrowLeft } from 'react-icons/fa';

export default function BackButton({ className = '' }: { className?: string }) {
    const router = useRouter();
    const pathname = usePathname();

    // Don't show on home page or login
    if (pathname === '/' || pathname === '/login') return null;

    return (
        <button
            onClick={() => router.back()}
            className={`flex items-center gap-2 text-slate-600 hover:text-teal-600 transition-colors font-medium mb-4 ${className}`}
        >
            <FaArrowLeft /> Back
        </button>
    );
}
