# Local Tourism Guide Web Application

A comprehensive web-based tourism guide application built with the MERN stack (MongoDB, Next.js, React, Node.js) that provides centralized, real-time information about local attractions, cultural events, and professional local guides.

## 🌟 Features

- **Attractions Discovery**: Browse and explore local tourist spots with detailed information, images, ratings, and reviews
- **Cultural Events**: Stay updated with upcoming festivals, concerts, exhibitions, and cultural activities
- **Expert Local Guides**: Connect with verified professional guides based on expertise, languages, and availability
- **Guide Selection During Registration**: Users can optionally select a guide when creating an account
- **Interactive Filtering**: Advanced search and filter options for attractions, events, and guides
- **User Authentication**: Secure login and registration with NextAuth.js
- **Itinerary Planning**: Create and manage custom travel itineraries
- **Reviews & Ratings**: Submit and view reviews for attractions and guides
- **Responsive Design**: Beautiful, modern UI with glassmorphism effects and smooth animations
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🛠️ Technology Stack

### Frontend
- **Next.js 14+** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animations
- **React Icons** - Icon library

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **NextAuth.js** - Authentication
- **bcryptjs** - Password hashing

### APIs
- **Google Maps API** - Location and mapping services (optional)

## 📋 Prerequisites

- Node.js 18+ and npm
- MongoDB (local installation or MongoDB Atlas account)
- Google Maps API key (optional, for map features)

## 🚀 Getting Started

### 1. Clone the repository

```bash
cd localguide
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/local-tourism-guide
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/local-tourism-guide

# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Google Maps API (Optional)
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Seed the database (Optional)

To populate the database with sample data:

```bash
npm run seed
```

## 📁 Project Structure

```
localguide/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── attractions/       # Attractions pages
│   │   ├── events/            # Events pages
│   │   ├── guides/            # Guides pages
│   │   ├── login/             # Login page
│   │   ├── register/          # Registration page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/            # React components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── CategoryCard.tsx
│   │   └── GuideCard.tsx
│   ├── lib/                   # Utilities
│   │   ├── mongodb.ts         # Database connection
│   │   └── auth.config.ts     # Auth configuration
│   └── models/                # MongoDB models
│       ├── attraction.model.ts
│       ├── event.model.ts
│       ├── guide.model.ts
│       ├── user.model.ts
│       ├── review.model.ts
│       └── itinerary.model.ts
├── public/                    # Static assets
├── .env.local                 # Environment variables
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🎨 Design Features

- **Modern Aesthetics**: Vibrant gradients, glassmorphism, and smooth animations
- **Custom Color Palette**: Primary (blue), Secondary (purple), Accent (orange)
- **Google Fonts**: Inter for body text, Outfit for headings
- **Responsive**: Mobile-first design that works on all devices
- **Accessibility**: Semantic HTML and ARIA labels

## 🔑 Key Functionalities

### User Registration with Guide Selection
- Users can optionally select a local guide during registration
- Guide selection can be changed later from the user profile
- Guides are displayed with expertise, languages, and ratings

### Attractions Management
- Browse attractions by category, city, and ratings
- View detailed information including location, opening hours, entry fees
- Submit and read reviews

### Events Discovery
- Filter events by category, city, and date
- View upcoming cultural events, festivals, and activities
- Ticket information and booking links

### Guide Profiles
- Filter guides by expertise, languages, city, and availability
- View detailed profiles with experience, certifications, and pricing
- Verified badge for authenticated guides

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Attractions
- `GET /api/attractions` - List attractions (with filters)
- `GET /api/attractions/[id]` - Get single attraction
- `POST /api/attractions` - Create attraction (admin)
- `PUT /api/attractions/[id]` - Update attraction
- `DELETE /api/attractions/[id]` - Delete attraction

### Guides
- `GET /api/guides` - List guides (with filters)
- `GET /api/guides/[id]` - Get single guide
- `POST /api/guides` - Create guide profile
- `PUT /api/guides/[id]` - Update guide
- `DELETE /api/guides/[id]` - Delete guide

### Events
- `GET /api/events` - List events (with filters)
- `GET /api/events/[id]` - Get single event
- `POST /api/events` - Create event
- `PUT /api/events/[id]` - Update event
- `DELETE /api/events/[id]` - Delete event

### Reviews
- `GET /api/reviews` - List reviews
- `POST /api/reviews` - Submit review

### Itineraries
- `GET /api/itineraries` - List user itineraries
- `POST /api/itineraries` - Create itinerary

## 🧪 Testing

1. Start the development server
2. Navigate to different pages (attractions, events, guides)
3. Test registration with guide selection
4. Test login functionality
5. Test filtering and search features

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS
- DigitalOcean

## 📚 Future Enhancements

- Google Maps integration for interactive location viewing
- Real-time chat with guides
- Payment integration for guide bookings
- Mobile app (React Native)
- AI-based recommendations
- Multi-language support
- Social media sharing
- Email notifications

## 👨‍💻 Developer

Created as an MCA project demonstrating full-stack web development using the MERN stack with Next.js.

## 📄 License

This project is created for educational purposes.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- MongoDB for the database
- Tailwind CSS for the styling system
- Google Fonts for typography
