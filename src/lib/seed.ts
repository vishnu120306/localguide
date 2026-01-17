import connectDB from './mongodb';
import Attraction from '@/models/attraction.model';
import Event from '@/models/event.model';
import User from '@/models/user.model';
import Transport from '@/models/transport.model';

async function seedDatabase() {
    try {
        await connectDB();
        console.log('🌱 Starting database seeding...');

        // Clear existing data
        await Attraction.deleteMany({});
        await Event.deleteMany({});
        await User.deleteMany({ role: 'guide' });
        await Transport.deleteMany({});

        // Kerala Attractions
        const attractions = await Attraction.insertMany([
            {
                name: 'Munnar Tea Gardens',
                description: 'Sprawling tea plantations with breathtaking views of rolling hills covered in lush green tea bushes. Experience the tea-making process and enjoy the cool mountain climate.',
                category: 'Mountain',
                location: {
                    type: 'Point',
                    coordinates: [77.0593, 10.0889],
                    address: 'Munnar',
                    city: 'Munnar',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1593693397690-362fae5f902e?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '08:00', close: '18:00' },
                    { day: 'Tuesday', open: '08:00', close: '18:00' },
                    { day: 'Wednesday', open: '08:00', close: '18:00' },
                    { day: 'Thursday', open: '08:00', close: '18:00' },
                    { day: 'Friday', open: '08:00', close: '18:00' },
                    { day: 'Saturday', open: '08:00', close: '18:00' },
                    { day: 'Sunday', open: '08:00', close: '18:00' },
                ],
                entryFee: { adult: 50, child: 25, senior: 25, currency: 'INR' },
                facilities: ['Parking', 'Restrooms', 'Guided Tours', 'Cafe'],
                averageRating: 4.7,
                totalReviews: 1250,
                featured: true,
            },
            {
                name: 'Alleppey Backwaters',
                description: 'Famous network of lagoons, lakes, and canals. Experience traditional houseboat cruises through serene waterways surrounded by coconut palms and paddy fields.',
                category: 'Beach',
                location: {
                    type: 'Point',
                    coordinates: [76.3388, 9.4981],
                    address: 'Alappuzha',
                    city: 'Alleppey',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1593693411515-c20d616eb9a3?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '06:00', close: '19:00' },
                    { day: 'Tuesday', open: '06:00', close: '19:00' },
                    { day: 'Wednesday', open: '06:00', close: '19:00' },
                    { day: 'Thursday', open: '06:00', close: '19:00' },
                    { day: 'Friday', open: '06:00', close: '19:00' },
                    { day: 'Saturday', open: '06:00', close: '19:00' },
                    { day: 'Sunday', open: '06:00', close: '19:00' },
                ],
                entryFee: { adult: 0, child: 0, senior: 0, currency: 'INR' },
                facilities: ['Houseboat Rentals', 'Restaurants', 'Photography Spots'],
                averageRating: 4.8,
                totalReviews: 2100,
                featured: true,
            },
            {
                name: 'Fort Kochi',
                description: 'Historic coastal town with colonial architecture, Chinese fishing nets, and vibrant art scene. Walk through centuries of history with Portuguese, Dutch, and British influences.',
                category: 'Historical Monument',
                location: {
                    type: 'Point',
                    coordinates: [76.2673, 9.9674],
                    address: 'Fort Kochi',
                    city: 'Kochi',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '00:00', close: '23:59' },
                    { day: 'Tuesday', open: '00:00', close: '23:59' },
                    { day: 'Wednesday', open: '00:00', close: '23:59' },
                    { day: 'Thursday', open: '00:00', close: '23:59' },
                    { day: 'Friday', open: '00:00', close: '23:59' },
                    { day: 'Saturday', open: '00:00', close: '23:59' },
                    { day: 'Sunday', open: '00:00', close: '23:59' },
                ],
                entryFee: { adult: 0, child: 0, senior: 0, currency: 'INR' },
                facilities: ['Walking Tours', 'Art Galleries', 'Cafes', 'Souvenir Shops'],
                averageRating: 4.6,
                totalReviews: 1800,
                featured: true,
            },
            {
                name: 'Periyar Wildlife Sanctuary',
                description: 'Protected area known for elephants, tigers, and diverse wildlife. Enjoy boat safaris on Periyar Lake surrounded by dense forests and rich biodiversity.',
                category: 'Wildlife',
                location: {
                    type: 'Point',
                    coordinates: [77.1600, 9.4647],
                    address: 'Thekkady',
                    city: 'Thekkady',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '06:00', close: '18:00' },
                    { day: 'Tuesday', open: '06:00', close: '18:00' },
                    { day: 'Wednesday', open: '06:00', close: '18:00' },
                    { day: 'Thursday', open: '06:00', close: '18:00' },
                    { day: 'Friday', open: '06:00', close: '18:00' },
                    { day: 'Saturday', open: '06:00', close: '18:00' },
                    { day: 'Sunday', open: '06:00', close: '18:00' },
                ],
                entryFee: { adult: 300, child: 150, senior: 200, currency: 'INR' },
                facilities: ['Boat Safari', 'Nature Walks', 'Parking', 'Visitor Center'],
                averageRating: 4.5,
                totalReviews: 980,
                featured: true,
            },
            {
                name: 'Kovalam Beach',
                description: 'Crescent-shaped beach with golden sands and palm-fringed shores. Popular for swimming, sunbathing, and Ayurvedic treatments.',
                category: 'Beach',
                location: {
                    type: 'Point',
                    coordinates: [76.9786, 8.4004],
                    address: 'Kovalam',
                    city: 'Thiruvananthapuram',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1628065094914-b25c3836d502?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '00:00', close: '23:59' },
                    { day: 'Tuesday', open: '00:00', close: '23:59' },
                    { day: 'Wednesday', open: '00:00', close: '23:59' },
                    { day: 'Thursday', open: '00:00', close: '23:59' },
                    { day: 'Friday', open: '00:00', close: '23:59' },
                    { day: 'Saturday', open: '00:00', close: '23:59' },
                    { day: 'Sunday', open: '00:00', close: '23:59' },
                ],
                entryFee: { adult: 0, child: 0, senior: 0, currency: 'INR' },
                facilities: ['Beach Shacks', 'Water Sports', 'Ayurvedic Centers', 'Restaurants'],
                averageRating: 4.4,
                totalReviews: 1500,
                featured: false,
            },
            {
                name: 'Padmanabhaswamy Temple',
                description: 'Ancient Hindu temple dedicated to Lord Vishnu, known for its intricate Dravidian architecture and spiritual significance.',
                category: 'Religious Site',
                location: {
                    type: 'Point',
                    coordinates: [76.9394, 8.4829],
                    address: 'East Fort',
                    city: 'Thiruvananthapuram',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1621617260533-33306637b08d?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '03:30', close: '12:00' },
                    { day: 'Tuesday', open: '03:30', close: '12:00' },
                    { day: 'Wednesday', open: '03:30', close: '12:00' },
                    { day: 'Thursday', open: '03:30', close: '12:00' },
                    { day: 'Friday', open: '03:30', close: '12:00' },
                    { day: 'Saturday', open: '03:30', close: '12:00' },
                    { day: 'Sunday', open: '03:30', close: '12:00' },
                ],
                entryFee: { adult: 0, child: 0, senior: 0, currency: 'INR' },
                facilities: ['Prayer Hall', 'Shoe Stand', 'Donation Counter'],
                averageRating: 4.7,
                totalReviews: 890,
                featured: false,
            },
            {
                name: 'Varkala Cliff Beach',
                description: 'A stunning coastal gem where red cliffs dip into the Arabian Sea. Known for its therapeutic mineral springs, pristine sands, and vibrant backpacker culture.',
                category: 'Beach',
                location: {
                    type: 'Point',
                    coordinates: [76.7084, 8.7379],
                    address: 'Varkala',
                    city: 'Thiruvananthapuram',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1633512967652-325f096236b2?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '00:00', close: '23:59' },
                    { day: 'Tuesday', open: '00:00', close: '23:59' },
                    { day: 'Wednesday', open: '00:00', close: '23:59' },
                    { day: 'Thursday', open: '00:00', close: '23:59' },
                    { day: 'Friday', open: '00:00', close: '23:59' },
                    { day: 'Saturday', open: '00:00', close: '23:59' },
                    { day: 'Sunday', open: '00:00', close: '23:59' },
                ],
                entryFee: { adult: 0, child: 0, senior: 0, currency: 'INR' },
                facilities: ['Restaurants', 'Shopping', 'Yoga Centers', 'Surfing'],
                averageRating: 4.6,
                totalReviews: 2200,
                featured: true,
            },
            {
                name: 'Athirappilly Waterfalls',
                description: 'Known as the "Niagara of India," this majestic waterfall cascades from a height of 80 feet. A spectacular sight, especially during the monsoon.',
                category: 'Nature',
                location: {
                    type: 'Point',
                    coordinates: [76.5120, 10.2847],
                    address: 'Athirappilly',
                    city: 'Thrissur',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1596306499300-0b7c168e4a44?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '08:00', close: '18:00' },
                    { day: 'Tuesday', open: '08:00', close: '18:00' },
                    { day: 'Wednesday', open: '08:00', close: '18:00' },
                    { day: 'Thursday', open: '08:00', close: '18:00' },
                    { day: 'Friday', open: '08:00', close: '18:00' },
                    { day: 'Saturday', open: '08:00', close: '18:00' },
                    { day: 'Sunday', open: '08:00', close: '18:00' },
                ],
                entryFee: { adult: 40, child: 10, senior: 20, currency: 'INR' },
                facilities: ['Parking', 'Viewing Deck', 'Trekking Trails'],
                averageRating: 4.8,
                totalReviews: 3100,
                featured: true,
            },
            {
                name: 'Wayanad Edakkal Caves',
                description: 'Prehistoric caves featuring stone age carvings dating back to 6000 BC. A significant archaeological site offering panoramic views from the top.',
                category: 'Historical Monument',
                location: {
                    type: 'Point',
                    coordinates: [76.2335, 11.6267],
                    address: 'Nenmeni',
                    city: 'Wayanad',
                    state: 'Kerala',
                },
                images: ['https://images.unsplash.com/photo-1627448833182-d6d76dfbd536?q=80&w=3200&auto=format&fit=crop'],
                openingHours: [
                    { day: 'Monday', open: '09:00', close: '16:00' },
                    { day: 'Tuesday', open: '09:00', close: '16:00' },
                    { day: 'Wednesday', open: '09:00', close: '16:00' },
                    { day: 'Thursday', open: '09:00', close: '16:00' },
                    { day: 'Friday', open: '09:00', close: '16:00' },
                    { day: 'Saturday', open: '09:00', close: '16:00' },
                    { day: 'Sunday', open: '09:00', close: '16:00' },
                ],
                entryFee: { adult: 40, child: 20, senior: 20, currency: 'INR' },
                facilities: ['Parking', 'Guide Service', 'Souvenir Shops'],
                averageRating: 4.4,
                totalReviews: 1200,
                featured: false,
            },
        ]);

        console.log(`✅ Created ${attractions.length} attractions`);

        // Kerala Events
        const events = await Event.insertMany([
            {
                title: 'Theyyam Festival',
                description: 'An 800-year-old ritual dance performed in temples of North Kerala. Performers adorn vivid costumes and face paint to channel deities.',
                category: 'Cultural',
                startDate: new Date('2026-04-15'),
                endDate: new Date('2026-04-30'),
                location: {
                    type: 'Point',
                    coordinates: [75.3704, 11.8745],
                    address: 'Various Temples',
                    city: 'Kannur',
                    state: 'Kerala',
                    venueName: 'North Kerala Temples',
                },
                images: ['https://images.unsplash.com/photo-1603788775013-1b3a375f4633?q=80&w=3200&auto=format&fit=crop'],
                ticketInfo: {
                    available: false,
                    price: 0,
                    currency: 'INR',
                },
                organizer: {
                    name: 'Malabar Devaswom Board',
                    contact: '+91-497-2700500',
                    email: 'info@malabardevaswom.org',
                },
                attendees: 0,
                featured: true,
            },
            {
                title: 'Onam Festival Celebration',
                description: 'Kerala\'s biggest harvest festival featuring traditional Onam Sadya feast, Pookalam flower arrangements, Vallam Kali boat races, and Kathakali performances.',
                category: 'Festival',
                startDate: new Date('2026-08-20'),
                endDate: new Date('2026-08-30'),
                location: {
                    type: 'Point',
                    coordinates: [76.2711, 9.9312],
                    address: 'Various locations',
                    city: 'Kochi',
                    state: 'Kerala',
                    venueName: 'Statewide Celebration',
                },
                images: ['https://images.unsplash.com/photo-1504705574045-87bd5b3a3b54?q=80&w=3200&auto=format&fit=crop'], // Fixed Pookalam image
                ticketInfo: {
                    available: false,
                    price: 0,
                    currency: 'INR',
                },
                organizer: {
                    name: 'Kerala Tourism',
                    contact: '+91-471-2321132',
                    email: 'info@keralatourism.org',
                },
                attendees: 0,
                featured: true,
            },
            {
                title: 'Cochin Carnival',
                description: 'A vibrant New Year celebration in Fort Kochi featuring parades, music, dance, and the burning of the giant Pappanji effigy.',
                category: 'Festival',
                startDate: new Date('2026-12-25'),
                endDate: new Date('2027-01-01'),
                location: {
                    type: 'Point',
                    coordinates: [76.2673, 9.9674],
                    address: 'Fort Kochi',
                    city: 'Kochi',
                    state: 'Kerala',
                    venueName: 'Fort Kochi Grounds',
                },
                images: ['https://images.unsplash.com/photo-1549448833-2a3a0e637175?q=80&w=3200&auto=format&fit=crop'], // Carnival vibes
                ticketInfo: {
                    available: false,
                    price: 0,
                    currency: 'INR',
                },
                organizer: {
                    name: 'District Tourism Promotion Council',
                    contact: '+91-484-2367334',
                    email: 'info@dtpcerwakulam.org',
                },
                attendees: 0,
                featured: false,
            },
            {
                title: 'Thrissur Pooram',
                description: 'Spectacular temple festival with decorated elephants, traditional percussion ensembles, and magnificent fireworks display.',
                category: 'Religious',
                startDate: new Date('2026-04-25'),
                endDate: new Date('2026-04-26'),
                location: {
                    type: 'Point',
                    coordinates: [76.2144, 10.5276],
                    address: 'Vadakkunnathan Temple',
                    city: 'Thrissur',
                    state: 'Kerala',
                    venueName: 'Vadakkunnathan Temple',
                },
                images: ['https://images.unsplash.com/photo-1628065095315-998db65228c2?q=80&w=3200&auto=format&fit=crop'], // Temple festival/Elephant
                ticketInfo: {
                    available: false,
                    price: 0,
                    currency: 'INR',
                },
                organizer: {
                    name: 'Vadakkunnathan Temple',
                    contact: '+91-487-2421452',
                    email: 'pooram@thrissur.com',
                },
                attendees: 0,
                featured: true,
            },
            {
                title: 'Kochi-Muziris Biennale',
                description: 'International contemporary art exhibition showcasing works from artists around the world in historic Fort Kochi.',
                category: 'Exhibition',
                startDate: new Date('2026-12-12'),
                endDate: new Date('2027-03-29'),
                location: {
                    type: 'Point',
                    coordinates: [76.2673, 9.9674],
                    address: 'Fort Kochi',
                    city: 'Kochi',
                    state: 'Kerala',
                    venueName: 'Multiple Venues in Fort Kochi',
                },
                images: ['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=3200&auto=format&fit=crop'], // Art installation
                ticketInfo: {
                    available: true,
                    price: 100,
                    currency: 'INR',
                    bookingUrl: 'https://kochimuzirisbiennale.org',
                },
                organizer: {
                    name: 'Kochi Biennale Foundation',
                    contact: '+91-484-2215151',
                    email: 'info@kochimuzirisbiennale.org',
                },
                capacity: 50000,
                attendees: 0,
                featured: true,
            },
            {
                title: 'Nehru Trophy Boat Race',
                description: 'Famous snake boat race on Punnamada Lake with teams competing in traditional Chundan Vallams.',
                category: 'Sports',
                startDate: new Date('2026-08-15'),
                endDate: new Date('2026-08-15'),
                location: {
                    type: 'Point',
                    coordinates: [76.3388, 9.4981],
                    address: 'Punnamada Lake',
                    city: 'Alleppey',
                    state: 'Kerala',
                    venueName: 'Punnamada Lake',
                },
                images: ['https://images.unsplash.com/photo-1569263979104-565b6341f948?q=80&w=3200&auto=format&fit=crop'], // Boat race
                ticketInfo: {
                    available: true,
                    price: 500,
                    currency: 'INR',
                },
                organizer: {
                    name: 'Nehru Trophy Boat Race Society',
                    contact: '+91-477-2251796',
                    email: 'ntbr@alappuzha.com',
                },
                capacity: 10000,
                attendees: 0,
                featured: true,
            },
            {
                title: 'Kerala Food Festival',
                description: 'Culinary extravaganza featuring traditional Kerala cuisine, cooking demonstrations, and food stalls.',
                category: 'Food & Drink',
                startDate: new Date('2026-02-10'),
                endDate: new Date('2026-02-15'),
                location: {
                    type: 'Point',
                    coordinates: [76.9394, 8.5241],
                    address: 'Kanakakkunnu Palace',
                    city: 'Thiruvananthapuram',
                    state: 'Kerala',
                    venueName: 'Kanakakkunnu Palace Grounds',
                },
                images: ['https://images.unsplash.com/photo-1606491956391-7f8674d81744?q=80&w=3200&auto=format&fit=crop'],
                ticketInfo: {
                    available: true,
                    price: 200,
                    currency: 'INR',
                },
                organizer: {
                    name: 'Kerala Tourism',
                    contact: '+91-471-2321132',
                    email: 'events@keralatourism.org',
                },
                capacity: 5000,
                attendees: 0,
                featured: false,
            },
            {
                title: 'Attukal Pongala',
                description: 'The "Sabarimala of Women," holding the Guinness World Record for the largest gathering of women. Devotees prepare a sweet offering (Pongala) for the Goddess.',
                category: 'Religious',
                startDate: new Date('2026-02-23'),
                endDate: new Date('2026-02-23'),
                location: {
                    type: 'Point',
                    coordinates: [76.9436, 8.4735],
                    address: 'Attukal Devi Temple',
                    city: 'Thiruvananthapuram',
                    state: 'Kerala',
                    venueName: 'Attukal Devi Temple Areas',
                },
                images: ['https://images.unsplash.com/photo-1614798932675-9e67149c470b?q=80&w=3200&auto=format&fit=crop'], // Fire/cooking ritual representation
                ticketInfo: {
                    available: false,
                    price: 0,
                    currency: 'INR',
                },
                organizer: {
                    name: 'Attukal Bhagavathy Temple Trust',
                    contact: '+91-471-2456456',
                    email: 'admin@attukal.org',
                },
                attendees: 4000000,
                featured: true,
            },
            {
                title: 'Nishagandhi Dance Festival',
                description: 'A week-long cultural fiesta in the capital city showcasing classical Indian dance forms like Mohiniyattam, Kathak, and Odissi under the open sky.',
                category: 'Cultural',
                startDate: new Date('2026-01-20'),
                endDate: new Date('2026-01-27'),
                location: {
                    type: 'Point',
                    coordinates: [76.9540, 8.5085],
                    address: 'Nishagandhi Auditorium',
                    city: 'Thiruvananthapuram',
                    state: 'Kerala',
                    venueName: 'Kanakakkunnu Palace Grounds',
                },
                images: ['https://images.unsplash.com/photo-1512640529853-2c13d9642646?q=80&w=3200&auto=format&fit=crop'], // Classical dance
                ticketInfo: {
                    available: false,
                    price: 0,
                    currency: 'INR',
                },
                organizer: {
                    name: 'Kerala Tourism',
                    contact: '+91-471-2321132',
                    email: 'info@keralatourism.org',
                },
                capacity: 3000,
                attendees: 1500,
                featured: true,
            },
            {
                title: 'Chettikulangara Bharani',
                description: "One of the most spectacular temple festivals in Central Kerala, famous for its procession of gigantic 'Kettukazhcha' (decorated chariots and effigies).",
                category: 'Religious',
                startDate: new Date('2026-03-05'),
                endDate: new Date('2026-03-05'),
                location: {
                    type: 'Point',
                    coordinates: [76.5332, 9.2274],
                    address: 'Chettikulangara',
                    city: 'Mavelikkara',
                    state: 'Kerala',
                    venueName: 'Chettikulangara Devi Temple',
                },
                images: ['https://images.unsplash.com/photo-1598444158406-69d9c8c45d31?q=80&w=3200&auto=format&fit=crop'], // Temple festival/colors
                ticketInfo: {
                    available: false,
                    price: 0,
                    currency: 'INR',
                },
                organizer: {
                    name: 'Chettikulangara Devaswom',
                    contact: '+91-479-2348578',
                    email: 'info@chettikulangara.org',
                },
                attendees: 100000,
                featured: true,
            },
        ]);

        console.log(`✅ Created ${events.length} events`);

        console.log(`✅ Guide seeding skipped (only showing registered guides)`);

        // Kerala Public Transportation
        const transports = await Transport.insertMany([
            {
                name: 'KSRTC Swift - Gavi Service',
                type: 'Bus',
                route: 'Pathanamthitta - Gavi - Kumily',
                location: { city: 'Pathanamthitta', state: 'Kerala' },
                schedule: {
                    frequency: 'Twice daily',
                    operatingHours: '06:30 AM & 12:30 PM',
                },
                fare: { amount: 450, currency: 'INR' },
                contact: '+91-468-2222366',
                facilities: ['Jungle Safari View', 'Forest Department Guide'],
                images: ['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=3200&auto=format&fit=crop'],
            },
            {
                name: 'Kochi Water Metro',
                type: 'Ferry',
                route: 'High Court - Vypeen - Bolgatty',
                location: { city: 'Kochi', state: 'Kerala' },
                schedule: {
                    frequency: 'Every 15 minutes',
                    operatingHours: '07:00 AM - 08:00 PM',
                },
                fare: { amount: 20, currency: 'INR' },
                contact: '+91-484-2846700',
                facilities: ['AC Cabins', 'Electric Hybrid', 'Wheelchair Access'],
                images: ['https://images.unsplash.com/photo-1599644810052-70b9704e9c78?q=80&w=3200&auto=format&fit=crop'],
            },
            {
                name: 'Vande Bharat Express',
                type: 'Train',
                route: 'Thiruvananthapuram - Kasaragod',
                location: { city: 'Thiruvananthapuram', state: 'Kerala' },
                schedule: {
                    frequency: 'Daily (except Thursdays)',
                    operatingHours: '05:20 AM - 01:25 PM',
                },
                fare: { amount: 1535, currency: 'INR' },
                contact: '139',
                facilities: ['AC Chair Car', 'Automatic Doors', 'Onboard Catering', 'Bio-Toilets'],
                images: ['https://images.unsplash.com/photo-1506456246067-5fb50495f32a?q=80&w=3200&auto=format&fit=crop'],
            },
            {
                name: 'Alleppey Houseboat (Private)',
                type: 'Boat',
                route: 'Alleppey Round (Punnamada - Vembanad)',
                location: { city: 'Alleppey', state: 'Kerala' },
                schedule: {
                    frequency: 'Private Booking',
                    operatingHours: '12:00 PM (Check-in) - 09:00 AM (Check-out)',
                },
                fare: { amount: 15000, currency: 'INR' },
                contact: '+91-9846000000',
                facilities: ['AC Bedrooms', 'Private Chef', 'Upper Deck', 'TV'],
                images: ['https://images.unsplash.com/photo-1593693411515-c20d616eb9a3?q=80&w=3200&auto=format&fit=crop'],
            },
            {
                name: 'Auto Rickshaw Service',
                type: 'Auto Rickshaw',
                route: 'Last Mile Connectivity',
                location: { city: 'Kochi', state: 'Kerala' },
                schedule: {
                    frequency: 'On-demand',
                    operatingHours: '24/7',
                },
                fare: { amount: 30, currency: 'INR' },
                contact: 'Uber / Local Stand',
                facilities: ['Open Air', 'City Views', 'Quick Travel'],
                images: ['https://images.unsplash.com/photo-1596500954005-09ee596181db?q=80&w=3200&auto=format&fit=crop'],
            },
        ]);

        console.log(`✅ Created ${transports.length} transport options`);

        console.log('\n🎉 Database seeding completed successfully!');
        console.log(`\nSummary:`);
        console.log(`- ${attractions.length} Attractions`);
        console.log(`- ${events.length} Events`);
        console.log(`- ${transports.length} Transport Options`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
