# CV. Adhi Perkasa Alumindo - Company Profile & Admin CMS

Website company profile fullstack dengan admin panel untuk content management.

## Tech Stack

- **Frontend**: Next.js 15+, React 18, TypeScript
- **Styling**: Tailwind CSS, Shadcn/UI
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **State Management**: Zustand, React Query
- **Forms**: React Hook Form, Zod validation
- **Auth**: JWT-based authentication

## Features

### Public Website (SSG/SSR, SEO Optimized)
- Company profile pages
- Product catalog
- Contact form
- SEO friendly with structured data (JSON-LD)
- Responsive design

### Admin Panel (`/admin`)
- Dashboard with statistics
- Pages management (CRUD)
- Products management (CRUD)
- Categories management
- Media library with drag & drop upload
- Contact inquiries management
- Site settings

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database

### Installation

1. Clone repository:
```bash
git clone <repository-url>
cd adhiperkasa
```

2. Install dependencies:
```bash
npm install
```

3. Setup environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/adhiperkasa"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

4. Setup database:
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (development)
npm run db:push

# Or run migrations (production)
npm run db:migrate

# Seed initial data (admin user, categories, etc.)
npm run db:seed
```

5. Run development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public website.
Open [http://localhost:3000/admin](http://localhost:3000/admin) for admin panel.

### Default Admin Credentials
After running seed:
- **Email**: admin@adhiperkasa.com
- **Password**: admin123

## Project Structure

```
├── app/
│   ├── api/                # API Routes (Backend)
│   │   ├── auth/
│   │   ├── categories/
│   │   ├── inquiries/
│   │   ├── media/
│   │   ├── pages/
│   │   ├── products/
│   │   └── settings/
│   ├── admin/              # Admin panel pages
│   │   ├── categories/
│   │   ├── inquiries/
│   │   ├── login/
│   │   ├── media/
│   │   ├── pages/
│   │   ├── products/
│   │   ├── settings/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Homepage
├── components/
│   ├── admin/              # Admin components
│   ├── ui/                 # Shadcn/UI components
│   └── providers.tsx       # React Query & Auth providers
├── lib/
│   ├── api/                # API client & services
│   │   ├── services/       # API service modules
│   │   ├── client.ts       # Axios client
│   │   ├── endpoints.ts    # API endpoints
│   │   └── index.ts
│   ├── auth/               # Authentication context & utils
│   ├── db/                 # Prisma client
│   ├── seo/                # SEO utilities
│   ├── store/              # Zustand stores
│   └── utils.ts            # Utility functions
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Seed script
├── types/
│   └── api.ts              # TypeScript type definitions
├── content/                # Static content (JSON)
├── public/                 # Static assets
└── styles/
    └── globals.css         # Global styles
```

## Database Schema

The application uses PostgreSQL with the following models:
- **User** - Admin users with roles (ADMIN, EDITOR)
- **Page** - Website pages with SEO
- **Section** - Page sections (Hero, About, Services, etc.)
- **Category** - Product categories (hierarchical)
- **Product** - Products with images and specifications
- **Media** - Uploaded files (images, documents)
- **Inquiry** - Contact form submissions
- **Setting** - Site configuration (key-value)
- **SEO** - Page-specific SEO settings

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run db:generate # Generate Prisma client
npm run db:push    # Push schema to database
npm run db:migrate # Run database migrations
npm run db:studio  # Open Prisma Studio (database GUI)
npm run db:seed    # Seed initial data
```

## SEO Features

- Dynamic metadata for each page
- Open Graph tags
- Twitter cards
- JSON-LD structured data (Organization, LocalBusiness, Product, Breadcrumb)
- Sitemap generation (to be implemented)
- robots.txt configuration

## Admin Authentication

Admin panel uses JWT token-based authentication:
1. Login at `/admin/login`
2. Token stored in localStorage
3. Auto-redirect to login if unauthorized

## Content Management

### Static Content (JSON)
For simple content updates, edit files in `/content/` directory.

### Dynamic Content (API)
For full CMS functionality, use the admin panel which communicates with the Go backend.

## Customization

### Theme
Shadcn/UI components use CSS variables. Modify in `styles/globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  /* ... */
}
```

### Brand Colors
Custom colors defined in `tailwind.config.ts`:
```typescript
colors: {
  brandBlue: "#0074c7",
  brandOrange: "#ffb347",
}
```

## License

MIT
