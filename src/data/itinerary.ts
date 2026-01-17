export const itineraryItems = [
    {
        id: 1,
        title: 'Munnar Hill Station Retreat',
        date: 'March 15, 2026 - March 17, 2026',
        status: 'Upcoming',
        price: 15000,
        currency: 'INR',
        image: 'https://images.unsplash.com/photo-1593693397690-362fae5f902e?q=80&w=3200&auto=format&fit=crop',
        desc: 'A refreshing escape to the tea gardens.',
        activities: [
            {
                day: 'Day 1',
                date: 'March 15',
                events: [
                    { time: '09:00 AM', title: 'Arrival & Check-in', description: 'Check-in at Tea Valley Resort' },
                    { time: '11:00 AM', title: 'Tea Museum Visit', description: 'Guided tour of the Tata Tea Museum' },
                    { time: '02:00 PM', title: 'Lunch at Saravana Bhavan', description: 'Traditional South Indian lunch' },
                    { time: '04:00 PM', title: 'Sunset at Pothamedu Viewpoint', description: 'Scenic views of tea plantations' }
                ]
            },
            {
                day: 'Day 2',
                date: 'March 16',
                events: [
                    { time: '05:30 AM', title: 'Sunrise Trek to Lakshmi Hills', description: 'Moderate trek with guide' },
                    { time: '10:00 AM', title: 'Breakfast', description: 'Local Kerala breakfast' },
                    { time: '11:30 AM', title: 'Mattupetty Dam Boating', description: 'Speed boat ride on the lake' },
                    { time: '03:00 PM', title: 'Echo Point Visit', description: 'Popular scenic spot' }
                ]
            }
        ]
    },
    {
        id: 2,
        title: 'Alleppey Backwater Cruise',
        date: 'April 05, 2026',
        status: 'Planned',
        price: 9000,
        currency: 'INR',
        image: 'https://images.unsplash.com/photo-1593693411515-c20d616eb9a3?q=80&w=3200&auto=format&fit=crop',
        desc: 'Relaxing houseboat experience.',
        activities: [
            {
                day: 'Day 1',
                date: 'April 05',
                events: [
                    { time: '11:00 AM', title: 'Houseboat Boarding', description: 'Welcome drink and briefing' },
                    { time: '01:00 PM', title: 'Traditional Lunch', description: 'Kerala Sadya served on board' },
                    { time: '04:00 PM', title: 'Village Walk', description: 'Explore local village life along the canals' },
                    { time: '07:00 PM', title: 'Dinner & Stay', description: 'Overnight stay in the houseboat' }
                ]
            }
        ]
    },
    {
        id: 3,
        title: 'Wayanad Wildlife Expedition',
        date: 'May 10, 2026 - May 13, 2026',
        status: 'Upcoming',
        price: 18000,
        currency: 'INR',
        image: 'https://images.unsplash.com/photo-1627448833182-d6d76dfbd536?q=80&w=3200&auto=format&fit=crop',
        desc: 'Deep dive into the forests and caves.',
        activities: [
            {
                day: 'Day 1',
                date: 'May 10',
                events: [
                    { time: '10:00 AM', title: 'Edakkal Caves', description: 'Explore ancient petroglyphs' },
                    { time: '02:00 PM', title: 'Lunch', description: 'Local Malabar cuisine' },
                    { time: '04:00 PM', title: 'Muthanga Wildlife Sanctuary', description: 'Jeep safari to spot elephants' }
                ]
            },
            {
                day: 'Day 2',
                date: 'May 11',
                events: [
                    { time: '09:00 AM', title: 'Banasura Sagar Dam', description: 'Boating in India\'s largest earth dam' },
                    { time: '02:00 PM', title: 'Pookode Lake', description: 'Relaxing boat ride and freshwater aquarium' }
                ]
            }
        ]
    },
    {
        id: 4,
        title: 'Fort Kochi Heritage Walk',
        date: 'June 01, 2026',
        status: 'Draft',
        price: 2500,
        currency: 'INR',
        image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=3200&auto=format&fit=crop',
        desc: 'Exploring the colonial history of Cochin.',
        activities: [
            {
                day: 'Day 1',
                date: 'June 01',
                events: [
                    { time: '08:00 AM', title: 'Chinese Fishing Nets', description: 'Watch fishermen operatre the cantilevered nets' },
                    { time: '10:00 AM', title: 'St. Francis Church', description: 'Visit the oldest European church in India' },
                    { time: '12:00 PM', title: 'Jew Town & Synagogue', description: 'Shopping for antiques and visiting the synagogue' },
                    { time: '01:30 PM', title: 'Cafe Lunch', description: 'Lunch at Kashi Art Cafe' }
                ]
            }
        ]
    },
    {
        id: 5,
        title: 'Varkala Beach & Yoga Retreat',
        date: 'July 15, 2026 - July 17, 2026',
        status: 'Upcoming',
        price: 11000,
        currency: 'INR',
        image: 'https://images.unsplash.com/photo-1633512967652-325f096236b2?q=80&w=3200&auto=format&fit=crop',
        desc: 'Rejuvenate your mind and body by the cliffs.',
        activities: [
            {
                day: 'Day 1',
                date: 'July 15',
                events: [
                    { time: '07:00 AM', title: 'Sunrise Yoga', description: 'Yoga session on the cliff top' },
                    { time: '10:00 AM', title: 'Sea Bathing', description: 'Dip in the mineral-rich springs' },
                    { time: '05:00 PM', title: 'Sunset from Cliff', description: 'Breathtaking views of the Arabian Sea' }
                ]
            },
            {
                day: 'Day 2',
                date: 'July 16',
                events: [
                    { time: '09:00 AM', title: 'Janardanaswamy Temple', description: 'Visit the 2000-year-old temple' },
                    { time: '04:00 PM', title: 'Surfing Lesson', description: 'Beginner surfing class at Black Sand Beach' }
                ]
            }
        ]
    }
];
