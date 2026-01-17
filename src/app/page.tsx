import Hero from '@/components/Hero';
import Link from 'next/link';
import CategoryCard from '@/components/CategoryCard';
import GuideCard from '@/components/GuideCard';
import { FaArrowRight } from 'react-icons/fa';
import connectDB from '@/lib/mongodb';
import Attraction from '@/models/attraction.model';
import User from '@/models/user.model';
import Event from '@/models/event.model';

// This would normally fetch from API
async function getFeaturedAttractions() {
    await connectDB();
    return Attraction.find({ featured: true }).limit(6).lean();
}

async function getFeaturedGuides() {
    await connectDB();
    return User.find({ role: 'guide' }).limit(4).lean();
}

async function getUpcomingEvents() {
    await connectDB();
    return Event.find({ featured: true }).sort({ startDate: 1 }).limit(6).lean();
}

export default async function Home() {
    const attractions = await getFeaturedAttractions();
    const guides = await getFeaturedGuides();
    const events = await getUpcomingEvents();

    return (
        <>
            <Hero />

            {/* Featured Attractions */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-4xl font-display font-bold mb-2">Featured Attractions</h2>
                            <p className="text-slate-600">Discover the most popular destinations</p>
                        </div>
                        <Link
                            href="/attractions"
                            className="flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all"
                        >
                            View All <FaArrowRight />
                        </Link>
                    </div>

                    {attractions.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {attractions.slice(0, 6).map((attraction: any) => (
                                <CategoryCard
                                    key={attraction._id}
                                    id={attraction._id}
                                    title={attraction.name}
                                    description={attraction.description}
                                    image={attraction.images[0]}
                                    category={attraction.category}
                                    location={`${attraction.location.city}, ${attraction.location.state}`}
                                    rating={attraction.averageRating}
                                    totalReviews={attraction.totalReviews}
                                    type="attraction"
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-slate-500 text-lg">No attractions available yet. Check back soon!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Top Guides */}
            <section className="section bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-4xl font-display font-bold mb-2">Expert Local Guides</h2>
                            <p className="text-slate-600">Connect with verified professional guides</p>
                        </div>
                        <Link
                            href="/guides"
                            className="flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all"
                        >
                            View All <FaArrowRight />
                        </Link>
                    </div>

                    {guides.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {guides.slice(0, 4).map((guide: any) => (
                                <GuideCard key={guide._id} {...guide} id={guide._id} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-slate-500 text-lg">No guides available yet. Check back soon!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-4xl font-display font-bold mb-2">Upcoming Events</h2>
                            <p className="text-slate-600">Don't miss these cultural experiences</p>
                        </div>
                    </div>

                    {events.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {events.slice(0, 6).map((event: any) => (
                                <CategoryCard
                                    key={event._id}
                                    id={event._id}
                                    title={event.title}
                                    description={event.description}
                                    image={event.images[0]}
                                    category={event.category}
                                    location={`${event.location.city}, ${event.location.state}`}
                                    type="event"
                                    additionalInfo={new Date(event.startDate).toISOString().split('T')[0]}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-slate-500 text-lg">No upcoming events. Check back soon!</p>
                        </div>
                    )}
                </div>
            </section>


        </>
    );
}
