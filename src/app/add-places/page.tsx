'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import BackButton from '@/components/BackButton';
import CreateContentForm from '@/components/CreateContentForm';
import { FaMapMarkedAlt } from 'react-icons/fa';

export default function AddPlacesPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    if (status === 'loading') {
        return <div className="min-h-screen flex items-center justify-center text-primary-600">Loading...</div>;
    }

    if (status === 'unauthenticated' || (session?.user as any).role !== 'guide') {
        router.push('/');
        return null;
    }

    return (
        <div className="min-h-screen bg-slate-50 py-24 px-4">
            <div className="max-w-4xl mx-auto">
                <BackButton />

                <div className="mb-12">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-teal-100">
                            <FaMapMarkedAlt />
                        </div>
                        <div>
                            <h1 className="text-4xl font-display font-bold text-slate-800">Add New Places</h1>
                            <p className="text-slate-600 mt-1 font-medium">Expand the map by adding new attractions, events, or transport options.</p>
                        </div>
                    </div>
                </div>

                <CreateContentForm />
            </div>
        </div>
    );
}
