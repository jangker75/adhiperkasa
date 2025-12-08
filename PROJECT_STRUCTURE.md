# Project Structure - Adhiperkasa CMS

Penjelasan struktur folder dan file dalam project.

## 📁 Direktori Utama

```
adhiperkasa/
├── app/                          # Next.js pages dan API routes
│   ├── (main)/                   # Layout group untuk public pages
│   │   ├── page.tsx              # Homepage
│   │   └── layout.tsx            # Layout public pages
│   ├── admin/                    # Admin dashboard (protected)
│   │   ├── page.tsx              # Admin dashboard main
│   │   ├── inquiries/            # Kelola inquiry/contact form
│   │   ├── products/             # Kelola produk
│   │   ├── categories/           # Kelola kategori
│   │   ├── media/                # Media library
│   │   ├── pages/                # Kelola halaman
│   │   ├── settings/             # Pengaturan site
│   │   └── layout.tsx            # Admin layout
│   ├── api/                      # API endpoints
│   │   ├── auth/                 # Authentication endpoints
│   │   │   ├── login/            # POST login
│   │   │   ├── logout/           # POST logout
│   │   │   └── me/               # GET current user
│   │   ├── inquiries/            # Inquiry management
│   │   ├── products/             # Product management
│   │   ├── categories/           # Category management
│   │   ├── media/                # Media upload/delete
│   │   ├── pages/                # Page management
│   │   └── settings/             # Settings management
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Root page
│   └── globals.css               # Global CSS
│
├── components/                   # React components
│   ├── admin/                    # Admin-specific components
│   │   ├── media-picker-dialog.tsx
│   │   ├── product-images-manager.tsx
│   │   └── new-product-images-manager.tsx
│   ├── ui/                       # Shadcn/UI components (24 components)
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── alert-dialog.tsx
│   │   └── ... (20+ more)
│   ├── HeroSection.tsx           # Homepage hero
│   └── Sections.tsx              # Content sections
│
├── lib/                          # Business logic dan utilities
│   ├── auth/                     # Authentication
│   │   └── utils.ts              # JWT utilities
│   ├── services/                 # API service functions
│   │   ├── inquiries.ts
│   │   ├── products.ts
│   │   ├── categories.ts
│   │   ├── media.ts
│   │   ├── pages.ts
│   │   └── settings.ts
│   ├── utils/                    # Helper functions
│   │   ├── validators.ts         # Input validation
│   │   ├── constants.ts          # App constants
│   │   └── helpers.ts            # General helpers
│   └── db.ts                     # Prisma client
│
├── hooks/                        # React hooks
│   └── use-toast.ts              # Toast notifications hook
│
├── prisma/                       # Database ORM
│   ├── schema.prisma             # Database schema
│   ├── seed.ts                   # Database seeding
│   ├── migrations/               # Migration files
│   └── client.ts                 # Prisma client
│
├── public/                       # Static files
│   ├── images/                   # Images
│   ├── icons/                    # Icons
│   └── uploads/                  # User uploaded files (runtime)
│
├── styles/                       # Global styles
│   └── globals.css
│
├── types/                        # TypeScript types
│   └── index.ts                  # Type definitions
│
├── scripts/                      # Utility scripts
│   └── seed.ts                   # Database seeding script
│
├── content/                      # Static content
│   └── home.json                 # Homepage content
│
├── .github/                      # GitHub configuration
│   └── copilot-instructions.md  # Copilot instructions
│
├── Dockerfile                    # Docker image config
├── docker-compose.yml            # Docker Compose config
├── nginx.conf                    # Nginx reverse proxy config
├── .dockerignore                 # Docker build ignore patterns
│
├── .env.example                  # Environment variables template
├── .env                          # Environment variables (secret!)
├── .env.local                    # Local overrides
├── .gitignore                    # Git ignore patterns
│
├── next.config.mjs               # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── postcss.config.mjs            # PostCSS configuration
├── components.json               # Shadcn/UI configuration
│
├── package.json                  # Node dependencies
├── package-lock.json             # Dependency lock file
│
├── README.md                     # Project overview
└── DOCKER_DEPLOY.md              # Docker deployment guide

```

---

## 🔑 File Penting

### Configuration Files

| File | Fungsi |
|------|--------|
| `.env` | Environment variables (database, secrets) |
| `.env.example` | Template untuk .env |
| `Dockerfile` | Docker image configuration |
| `docker-compose.yml` | Container orchestration |
| `next.config.mjs` | Next.js settings |
| `tsconfig.json` | TypeScript settings |
| `tailwind.config.ts` | Tailwind CSS settings |

### Folder Penting

| Folder | Gunakan Untuk |
|--------|--------------|
| `app/` | Pages dan API routes (Next.js 13+ App Router) |
| `components/` | React components |
| `lib/` | Business logic, services, utilities |
| `prisma/` | Database schema dan migrations |
| `public/` | Static files (images, icons) |

---

## 📊 Database Schema

### Main Tables

```
User (admin accounts)
├─ id
├─ email
├─ password_hash
├─ name
└─ role

Product
├─ id
├─ name
├─ description
├─ slug
├─ price
├─ category_id → Category
└─ ProductImage[] → ProductImage

ProductImage
├─ id
├─ product_id → Product
├─ image_url
├─ order
└─ is_primary

Category
├─ id
├─ name
├─ image_url
└─ Product[]

Inquiry (contact form submissions)
├─ id
├─ name
├─ email
├─ phone
├─ subject
├─ message
├─ status (NEW, READ, REPLIED, ARCHIVED)
└─ created_at

Page
├─ id
├─ title
├─ slug
├─ content
└─ Section[]

Section
├─ id
├─ page_id → Page
├─ title
├─ content
└─ order

Media (image library)
├─ id
├─ filename
├─ url
├─ size
└─ created_at

Setting (site configuration)
├─ key
├─ value
└─ description
```

---

## 🔗 API Routes Overview

### Authentication
```
POST   /api/auth/login              # Login dengan email & password
POST   /api/auth/logout             # Logout
GET    /api/auth/me                 # Get current user info
```

### Products
```
GET    /api/products                # List all products
POST   /api/products                # Create product
GET    /api/products/[id]           # Get single product
PUT    /api/products/[id]           # Update product
DELETE /api/products/[id]           # Delete product
```

### Product Images
```
GET    /api/products/[id]/images    # Get product images
POST   /api/products/[id]/images    # Upload image
PUT    /api/products/[id]/images    # Reorder images
DELETE /api/products/[id]/images/[imgId]  # Delete image
```

### Categories
```
GET    /api/categories              # List all categories
POST   /api/categories              # Create category
GET    /api/categories/[id]         # Get single category
PUT    /api/categories/[id]         # Update category
DELETE /api/categories/[id]         # Delete category
```

### Inquiries
```
GET    /api/inquiries               # List all inquiries
POST   /api/inquiries               # Create inquiry (from contact form)
GET    /api/inquiries/[id]          # Get single inquiry
PATCH  /api/inquiries/[id]          # Update inquiry status
DELETE /api/inquiries/[id]          # Delete inquiry
```

### Media
```
GET    /api/media                   # List all media files
POST   /api/media                   # Upload media file
DELETE /api/media/[id]              # Delete media file
```

### Pages
```
GET    /api/pages                   # List all pages
POST   /api/pages                   # Create page
GET    /api/pages/[id]              # Get single page
PUT    /api/pages/[id]              # Update page
DELETE /api/pages/[id]              # Delete page
```

### Settings
```
GET    /api/settings                # Get all settings
PUT    /api/settings                # Update settings
```

---

## 👤 Authentication & Authorization

### Default Admin Credentials (Development)
```
Email: admin@adhiperkasa.com
Password: admin123
```

⚠️ **CHANGE IN PRODUCTION!**

### JWT Implementation
- Generated at login
- Stored in `localStorage` (browser)
- Sent in header: `Authorization: Bearer <token>`
- Verified on protected API routes

### Protected Routes
- All routes under `/admin/*` require JWT token
- All API routes except `/api/auth/login` require JWT token
- Public routes: `/`, `/products`, `/contact`

---

## 🔧 Environment Variables

Copy `.env.example` ke `.env` dan edit:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/adhiperkasa

# Authentication
NEXTAUTH_SECRET=your_secret_key_here
NEXTAUTH_URL=http://localhost:3000

# Optional
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

---

## 🚀 Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database migrations
npx prisma migrate dev           # Create migration
npx prisma migrate deploy        # Deploy migration
npx prisma db seed              # Seed database

# Open Prisma Studio (database GUI)
npx prisma studio

# Type checking
npm run type-check

# Linting
npm run lint
```

---

## 📝 Important Notes

- **Database:** PostgreSQL 16
- **ORM:** Prisma 5.22.0
- **Frontend:** Next.js 15.5.6, React 18, TypeScript
- **Styling:** Tailwind CSS 3.4.14
- **UI Components:** Shadcn/UI (24 components)
- **State Management:** React Query + Zustand
- **Authentication:** JWT + bcryptjs
- **Max Product Images:** 8 per product

---

## 🔒 Security

- Passwords hashed with bcrypt
- JWT tokens for authentication
- Environment variables for secrets
- CORS protection (configurable)
- Rate limiting on login endpoint
- Input validation on all API endpoints
- SQL injection prevention (Prisma ORM)

---

**Last Updated:** 2025-12-08
