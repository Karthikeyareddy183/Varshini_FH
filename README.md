# Varshini Farm House - Full Stack Website

A modern, responsive website for Varshini Farm House featuring farm stays, events, tours, and organic produce services. Built with React, Node.js, and Supabase.

![Varshini Farm House](https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200&q=80)

## Features

- **Public Website**
  - Modern, responsive design with luxury aesthetic
  - Home page with hero, services, gallery, and testimonials
  - About page with company story and values
  - Services listing with detailed individual pages
  - Gallery with category filtering and lightbox
  - Contact form with inquiry submission
  - SEO optimized with meta tags and structured data
  - Google Analytics integration ready

- **Admin Dashboard**
  - Secure authentication via Clerk
  - Dashboard with inquiry statistics
  - Inquiry management (view, update status, delete)
  - Services content management
  - Gallery image management

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express |
| Database | Supabase (PostgreSQL) |
| Auth | Clerk |
| Deployment | Vercel (Frontend), Render/Railway (Backend) |

## Project Structure

```
varshini-farmhouse/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── layout/       # Layout components
│   │   │   └── ui/           # UI components
│   │   ├── lib/              # Utilities and API client
│   │   ├── pages/            # Page components
│   │   │   ├── admin/        # Admin pages
│   │   │   └── auth/         # Auth pages
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx          # Entry point
│   └── package.json
├── backend/                  # Node.js backend
│   ├── src/
│   │   ├── config/           # Configuration
│   │   ├── middleware/       # Express middleware
│   │   ├── routes/           # API routes
│   │   └── index.js          # Server entry point
│   └── package.json
├── database/
│   └── schema.sql            # Supabase schema
└── package.json              # Root package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier works)
- Clerk account (free tier works)

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd varshini-farmhouse

# Install all dependencies
npm run install:all
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `database/schema.sql`
3. Get your credentials from Settings > API:
   - Project URL
   - anon/public key
   - service_role key (for backend)

### 3. Set Up Clerk

1. Create a new application at [clerk.com](https://clerk.com)
2. Configure sign-in methods (email, Google, etc.)
3. Get your keys from API Keys:
   - Publishable Key (for frontend)
   - Secret Key (for backend)

### 4. Configure Environment Variables

**Frontend** (`frontend/.env`):
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxx
VITE_API_URL=http://localhost:5000
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Backend** (`backend/.env`):
```env
PORT=5000
NODE_ENV=development

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

CLERK_SECRET_KEY=sk_test_xxx

FRONTEND_URL=http://localhost:3000
```

### 5. Run Development Servers

```bash
# Run both frontend and backend
npm run dev

# Or run separately:
npm run dev:frontend   # http://localhost:3000
npm run dev:backend    # http://localhost:5000
```

## API Documentation

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/services` | List all active services |
| GET | `/api/services/:slug` | Get service by slug |
| GET | `/api/gallery` | List all gallery images |
| POST | `/api/inquiries` | Submit contact inquiry |

### Protected Endpoints (Admin Only)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/inquiries` | List all inquiries |
| GET | `/api/inquiries/:id` | Get inquiry details |
| PATCH | `/api/inquiries/:id/status` | Update inquiry status |
| DELETE | `/api/inquiries/:id` | Delete inquiry |
| POST | `/api/services` | Create new service |
| PUT | `/api/services/:id` | Update service |
| DELETE | `/api/services/:id` | Delete service |
| POST | `/api/gallery` | Add gallery image |
| PUT | `/api/gallery/:id` | Update gallery image |
| DELETE | `/api/gallery/:id` | Delete gallery image |
| GET | `/api/stats/dashboard` | Get dashboard stats |

## Deployment

### Frontend (Vercel)

1. Connect your GitHub repo to Vercel
2. Set root directory to `frontend`
3. Add environment variables:
   ```
   VITE_CLERK_PUBLISHABLE_KEY=pk_live_xxx
   VITE_API_URL=https://your-backend-url.com
   VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
4. Deploy!

### Backend (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repo
3. Set root directory to `backend`
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variables:
   ```
   NODE_ENV=production
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=xxx
   CLERK_SECRET_KEY=sk_live_xxx
   FRONTEND_URL=https://your-frontend-url.vercel.app
   ```
7. Deploy!

### Alternative: Railway

1. Create new project on Railway
2. Add service from GitHub
3. Set root directory to `backend`
4. Add environment variables
5. Railway auto-detects Node.js and deploys

## Customization

### Colors

Edit `frontend/tailwind.config.js`:
```js
colors: {
  primary: {
    500: '#2D5A3D',  // Main green
  },
  secondary: {
    400: '#D4A853',  // Gold accent
  },
}
```

### Content

- Update `frontend/src/lib/constants.js` for default content
- Update contact info, testimonials, and service details
- Replace placeholder images with your own

### Google Analytics

1. Create GA4 property at analytics.google.com
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to `frontend/index.html` and `.env`

## Support

For issues or questions:
- Create an issue on GitHub
- Email: support@varshinifarmhouse.com

## License

MIT License - feel free to use for your own projects!

---

Built with React, Node.js, and Supabase
