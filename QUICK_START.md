# Adhiperkasa CMS - Quick Reference Guide

## 🚀 Start Development in 30 Seconds

```bash
cd adhiperkasa
npm install
cp .env.example .env.local
npm run db:seed
npm run dev
# Open: http://localhost:3000
# Login: admin@adhiperkasa.com / admin123
```

## 🐳 Start with Docker in 30 Seconds

```bash
docker-compose up -d
npm run db:seed
# Open: http://localhost:3000
```

## 📁 Important File Locations

| File/Folder | Purpose |
|------------|---------|
| `/app/admin` | Admin pages & dashboard |
| `/app/api` | API endpoints (REST) |
| `/components/admin` | Image managers, media picker |
| `/prisma/schema.prisma` | Database models |
| `Dockerfile` | Container build (slim image) |
| `.env.example` | Environment setup template |
| `DOCKER.md` | Detailed Docker guide |
| `ARCHITECTURE.md` | Complete project structure |

## 🔧 Essential Commands

### Development
```bash
npm run dev              # Start dev server
npm run build           # Production build
npm run db:seed         # Seed database
npx prisma studio      # Database UI
npm run lint           # Check code quality
```

### Docker
```bash
docker-compose up -d    # Start services
docker-compose down     # Stop services
docker-compose logs -f  # View logs
docker build -t adhiperkasa . # Build image
```

### Database
```bash
npx prisma migrate dev     # Create migration
npx prisma migrate deploy  # Apply migrations
npx prisma generate       # Generate client
npm run db:seed           # Seed data
```

## 🔐 Admin Panel Access

- **URL**: http://localhost:3000/admin
- **Email**: admin@adhiperkasa.com
- **Password**: admin123

⚠️ Change credentials in production!

## 🎯 Common Tasks

### Add New Admin Page
1. Create folder: `/app/admin/[resource]/`
2. Create `page.tsx` with UI
3. Create API: `/app/api/[resource]/route.ts`
4. Add model to `prisma/schema.prisma` if needed

### Upload Product Images
1. Go to Products → Edit Product
2. Use ProductImagesManager component
3. Upload images (max 8)
4. Reorder via drag-drop
5. Select primary image
6. Save

### Add Category Image
1. Go to Categories → Create/Edit
2. Use MediaPickerDialog component
3. Select image from library or upload
4. Save category

### Upload Media File
1. Go to Media
2. Drag-drop file or click upload
3. File appears in library
4. Use in products/categories

## 📊 Database Structure

```
Users
├─ Admin accounts
├─ Email + hashed password
└─ Role-based access

Products
├─ Name, description, price
├─ Linked to Category
├─ Connected to max 8 ProductImages
└─ Images have order & primary flag

Categories
├─ Name, slug
├─ Optional image
└─ Contains Products

Media
├─ Uploaded files
├─ Used by ProductImages & Categories
└─ Organized in library

Pages
├─ Static pages with sections
├─ Title, slug
└─ Contains Sections

Inquiries
├─ Contact form submissions
├─ Name, email, message
└─ Status tracking
```

## 🐛 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| `Table does not exist` | Run: `npm run db:seed` |
| Login fails | Check token in localStorage |
| Image upload fails | Check file < 10MB |
| Docker build fails | Run: `docker build --no-cache .` |
| Port already in use | Change port in `.env.local` |
| Permission denied | Run docker commands with sudo (Linux) |

## 🌐 API Endpoints (All Protected with JWT)

### Authentication (Public)
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
```

### Products
```
GET    /api/products
POST   /api/products
GET    /api/products/[id]
PUT    /api/products/[id]
DELETE /api/products/[id]
```

### Product Images
```
GET    /api/products/[id]/images
POST   /api/products/[id]/images
PUT    /api/products/[id]/images
DELETE /api/products/[id]/images/[imageId]
```

### Categories, Media, Inquiries, Pages, Settings
Similar CRUD patterns available.

## 💾 Environment Variables

```env
# Required
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000
NODE_ENV=development

# Optional
NEXT_PUBLIC_API_URL=http://localhost:3000
DEBUG=false
```

## 🐳 Docker Image Info

| Version | Base Image | Size | Speed |
|---------|-----------|------|-------|
| Slim | node:20-slim | ~350MB | Recommended |
| Distroless | distroless/nodejs20 | ~100MB | Ultra-minimal |

## 📱 Testing Checklist

- [ ] Login works
- [ ] Create product with images
- [ ] Edit product images
- [ ] Reorder images
- [ ] Delete product
- [ ] Create category
- [ ] Upload media
- [ ] View public products
- [ ] Docker compose works

## 🔗 Important Links

- **Next.js Docs**: https://nextjs.org/docs
- **Prisma Docs**: https://www.prisma.io/docs
- **Docker Docs**: https://docs.docker.com/
- **Tailwind CSS**: https://tailwindcss.com/
- **Shadcn/UI**: https://ui.shadcn.com/

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Project overview |
| `DOCKER.md` | Docker detailed guide |
| `DOCKER_QUICKSTART.md` | Docker commands reference |
| `DOCKER_OPTIMIZATION.md` | Image size optimization |
| `ARCHITECTURE.md` | Project structure & design |
| `PROJECT_STATUS.md` | Current status & checklist |
| `.github/copilot-instructions.md` | AI assistant guide |

## ⚡ Performance Tips

1. Use existing Shadcn/UI components
2. Wrap form handlers with `useCallback`
3. Use React Query for data fetching
4. Keep component props minimal
5. Avoid unnecessary re-renders
6. Optimize images (jpg/webp)
7. Use Docker Slim for production

## 🚀 Deployment Steps

1. Generate strong secret: `openssl rand -base64 32`
2. Update `.env` with production values
3. Build image: `docker build -t adhiperkasa:latest .`
4. Test locally: `docker run -it adhiperkasa:latest`
5. Push to registry: `docker push your-registry/adhiperkasa`
6. Deploy: Use docker-compose.prod.yml or Kubernetes

## 📞 Need Help?

Check these resources in order:
1. This Quick Reference (you're reading it!)
2. `PROJECT_STATUS.md` - Status & checklists
3. `ARCHITECTURE.md` - Detailed structure
4. `DOCKER.md` - Docker specifics
5. `DOCKER_OPTIMIZATION.md` - Size/performance
6. `.github/copilot-instructions.md` - Code patterns

---

**Version**: 1.0.0
**Last Updated**: 2024-01-01
**Status**: ✅ Production Ready
