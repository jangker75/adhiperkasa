# GitHub Copilot Instructions for Adhiperkasa Project

## Project Status

- [x] Verify that the copilot-instructions.md file in the .github directory is created.
- [x] Clarify Project Requirements
- [x] Scaffold the Project
- [x] Customize the Project
- [x] Install Required Extensions
- [x] Compile the Project
- [x] Create and Run Task
- [x] Launch the Project
- [x] Ensure Documentation is Complete

## Project Overview

**Adhiperkasa** is a Next.js 15 fullstack CMS application with company profile, product catalog, admin dashboard, and Docker deployment.

**Tech Stack:**
- Frontend: Next.js 15.5.6, React 18, TypeScript, Tailwind CSS 3.4.14, Shadcn/UI (24 components)
- Backend: Next.js API Routes, Prisma 5.22.0 ORM
- Database: PostgreSQL 16
- Authentication: JWT + bcryptjs
- Deployment: Docker with Node.js 20-slim, Nginx reverse proxy
- State Management: React Query + Zustand

## Project Structure

```
adhiperkasa/
├── app/
│   ├── (main)/                 # Public pages
│   ├── admin/                  # Admin dashboard
│   ├── api/                    # API endpoints
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── admin/                  # Admin components
│   │   ├── media-picker-dialog.tsx
│   │   ├── product-images-manager.tsx
│   │   └── new-product-images-manager.tsx
│   └── ui/                     # Shadcn/UI components (24 total)
├── lib/
│   ├── services/               # Business logic
│   ├── utils/                  # Utility functions
│   └── db.ts                   # Prisma client
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.ts                 # Database seeding
├── Docker files
│   ├── Dockerfile              # Multi-stage build (Node.js 20-slim)
│   ├── Dockerfile.distroless   # Ultra-minimal production image
│   ├── docker-compose.yml      # Development compose
│   ├── docker-compose.prod.yml # Production compose
│   ├── nginx.conf              # Nginx configuration
│   └── .dockerignore           # Docker build ignores
├── Documentation
│   ├── README.md               # Project overview
│   ├── DOCKER.md               # Docker detailed guide
│   ├── DOCKER_OPTIMIZATION.md  # Size optimization
│   ├── DOCKER_QUICKSTART.md    # Quick Docker commands
│   └── .env.example            # Environment variables
└── Configuration
    ├── next.config.mjs         # Next.js config
    ├── tsconfig.json           # TypeScript config
    ├── tailwind.config.ts      # Tailwind config
    └── package.json            # Dependencies
```

## Completed Features

✅ **Core Features:**
- Complete authentication system (JWT + bcryptjs)
- Admin dashboard with role-based access
- Full CRUD operations for all resources
- Media library with file upload
- Product management with up to 8 images per product
- Category management with image selection
- Page management with sections
- Inquiry system with contact form
- Site settings and configuration

✅ **Image Management:**
- ProductImagesManager component for editing
- NewProductImagesManager for creation
- MediaPickerDialog for selection from library
- Drag-drop reordering
- Primary image selection
- Max 8 images per product (API validated)
- Image deletion and updates

✅ **Infrastructure:**
- Docker containerization (Node.js 20-slim)
- Multi-stage builds for optimization
- docker-compose for development
- docker-compose.prod.yml with Nginx
- Production-grade Nginx configuration
- Security headers and rate limiting
- Health checks and monitoring

## Code Style & Conventions

### TypeScript
- Strict mode enabled
- Interfaces for object shapes
- Types exported from dedicated files
- `as const` for string literals

### React Components
- Functional components with hooks only
- PascalCase for components
- TypeScript for all props
- Shadcn/UI for UI components
- Organized in appropriate folders

### API Routes
- `/app/api/` following resource structure
- Named handlers: GET, POST, PUT, DELETE
- JWT authentication on protected routes
- Response format: `{ data: T | null, error: string | null }`

### Database
- Prisma for all database access
- Models in `/prisma/schema.prisma`
- Use `include` for relations

## Database Models & Relationships

```
User (admin accounts)
Page → Section
Category → Product → ProductImage (max 8)
Media (image library)
Inquiry (contact submissions)
Setting (site configuration)
SEO (metadata)
```

**Key Rules:**
- Max 8 images per product (validated at API)
- One primary image per product
- Images ordered via `order` field
- Cascade delete for product images

## Important Constants & Credentials

### Limits
- Max product images: 8 per product
- Max media file size: 10MB
- Rate limit (API): 100 req/min
- Rate limit (Login): 5 req/min

### Admin Credentials (Dev Only)
- Email: `admin@adhiperkasa.com`
- Password: `admin123`
- **CHANGE IN PRODUCTION!**

### Routes
- Admin (protected): `/admin/*`
- Public: `/`, `/products`, `/contact`
- API: `/api/*`

## Authentication

### JWT Implementation
- Secret: `NEXTAUTH_SECRET` env variable
- Header: `Authorization: Bearer <token>`
- Verify JWT:
  ```typescript
  const token = request.headers.get('authorization')?.split(' ')[1];
  const decoded = jwt.verify(token, process.env.NEXTAUTH_SECRET);
  ```

## Docker Configuration

### Quick Start
```bash
# Development
docker-compose up -d
npm run db:seed

# Production
docker build -t adhiperkasa:latest .
docker-compose -f docker-compose.prod.yml up -d
```

### Base Images
- **Slim** (recommended): `node:20-slim` - ~350MB, better compatibility
- **Distroless**: `gcr.io/distroless/nodejs20-debian11` - ~100MB, ultra-minimal

### Environment Variables
```
DATABASE_URL=postgresql://user:pass@host/dbname
NEXTAUTH_SECRET=<openssl rand -base64 32>
NEXTAUTH_URL=https://yourdomain.com
NODE_ENV=production
```

## Common Tasks

### Add New Admin Page
1. Create `/app/admin/[resource]/page.tsx`
2. Create `/app/api/[resource]/route.ts`
3. Add Prisma model if needed
4. Add navigation in admin sidebar

### Add Product Images
```typescript
import { ProductImagesManager } from '@/components/admin/product-images-manager';

export default function EditProductPage({ params }) {
  return (
    <ProductImagesManager 
      productId={params.id}
      initialImages={product.productImages}
    />
  );
}
```

### Add Category Image
```typescript
import { MediaPickerDialog } from '@/components/admin/media-picker-dialog';

export default function CategoryForm() {
  const [image, setImage] = useState<string | null>(null);
  
  return (
    <MediaPickerDialog 
      onSelect={(url) => setImage(url)}
      selectedUrl={image}
    />
  );
}
```

## API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Products
- `GET/POST /api/products` - List/Create
- `GET/PUT/DELETE /api/products/[id]` - CRUD
- `GET/POST/PUT/DELETE /api/products/[id]/images` - Images

### Categories
- `GET/POST /api/categories` - List/Create
- `GET/PUT/DELETE /api/categories/[id]` - CRUD

### Media
- `GET/POST /api/media` - List/Upload
- `DELETE /api/media/[id]` - Delete

### Pages, Inquiries, Settings
- Similar CRUD patterns with appropriate endpoints

## Documentation Files

- `README.md` - Project overview
- `DOCKER.md` - Detailed Docker guide
- `DOCKER_OPTIMIZATION.md` - Image optimization
- `DOCKER_QUICKSTART.md` - Docker quick reference
- `.env.example` - Environment template

## Debugging Guide

### Common Issues

1. **"Table does not exist"**
   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```

2. **JWT token invalid**
   - Check localStorage: `localStorage.getItem('token')`
   - Re-login to get new token

3. **Image not uploading**
   - Check file size < 10MB
   - Verify media API is working
   - Check browser console

4. **Docker build fails**
   ```bash
   docker build --no-cache .
   docker pull node:20-slim
   ```

### Useful Commands

```bash
npm run dev                    # Start dev server
npm run build                  # Build for production
npm run db:seed               # Seed database
npx prisma studio            # Prisma UI

docker-compose up             # Start services
docker-compose down           # Stop services
docker-compose logs -f        # View logs
docker build -t adhiperkasa . # Build image
```

## Performance Tips

1. Use Shadcn/UI components (pre-optimized)
2. Wrap form handlers with `useCallback`
3. Use React Query for server state
4. Enable Next.js compression
5. Optimize product images (jpg/webp)
6. Monitor bundle: `npm run build`
7. Use Docker Slim for deployments
8. Enable HTTP/2 in Nginx

## Testing Checklist

- [ ] Login with admin credentials
- [ ] Create/Edit product with images
- [ ] Upload and reorder product images
- [ ] Create/Edit category with image
- [ ] Upload media to library
- [ ] View product on public page
- [ ] Submit contact form
- [ ] Docker build succeeds
- [ ] docker-compose services start
- [ ] Database migrations run

## New Developer Checklist

1. Clone repository
2. Copy `.env.example` to `.env.local`
3. Update DATABASE_URL
4. Run `npm install`
5. Run `npm run db:seed`
6. Run `npm run dev`
7. Login with admin@adhiperkasa.com / admin123
8. Read DOCKER.md for deployment

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Shadcn/UI Components](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Query](https://tanstack.com/query/latest)
- [Docker Documentation](https://docs.docker.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)

## Contact & Support

- **Repository**: https://github.com/adhiperkasa/cms
- **Website**: https://adhiperkasa.com
- **Admin Panel**: https://adhiperkasa.com/admin
- **Issues**: Use GitHub Issues

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: ✅ Production Ready
