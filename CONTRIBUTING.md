# Contributing to Adhiperkasa CMS

Thank you for your interest in contributing to Adhiperkasa! This guide will help you get started.

## 📋 Before You Start

1. Read `ARCHITECTURE.md` for project structure
2. Review `.github/copilot-instructions.md` for code conventions
3. Check `PROJECT_STATUS.md` for what's completed
4. Ensure you have Node.js 20+ and Docker installed

## 🛠️ Development Setup

### 1. Clone & Install
```bash
git clone https://github.com/adhiperkasa/cms.git
cd adhiperkasa
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env.local
# Edit .env.local with your database URL
```

### 3. Database Setup
```bash
npm run db:seed
npm run dev
```

### 4. Verify Setup
- Open http://localhost:3000
- Login: admin@adhiperkasa.com / admin123
- All pages should load without errors

## 💻 Code Standards

### TypeScript
- Use strict mode (already configured)
- Prefer interfaces for object shapes
- Export types from dedicated files
- Example:
  ```typescript
  interface UserProps {
    id: string;
    name: string;
    email: string;
  }
  ```

### React Components
- Use functional components only
- File names: camelCase (e.g., `productCard.tsx`)
- Component names: PascalCase (e.g., `ProductCard`)
- Use TypeScript for all props
- Example:
  ```typescript
  interface ProductCardProps {
    productId: string;
    title: string;
    price: number;
  }

  export function ProductCard({ productId, title, price }: ProductCardProps) {
    return <div>{title} - ${price}</div>;
  }
  ```

### API Routes
- Place in `/app/api/` following resource structure
- Use named handlers: `GET`, `POST`, `PUT`, `DELETE`
- Always verify JWT on protected routes
- Return consistent response format:
  ```typescript
  { data: T | null, error: string | null }
  ```
- Example:
  ```typescript
  export async function GET(request: Request) {
    try {
      const token = request.headers.get('authorization')?.split(' ')[1];
      if (!token) {
        return Response.json(
          { data: null, error: 'Unauthorized' },
          { status: 401 }
        );
      }
      // Your logic here
      return Response.json({ data: result, error: null });
    } catch (error) {
      return Response.json(
        { data: null, error: error.message },
        { status: 500 }
      );
    }
  }
  ```

### Database Changes
- Modify `prisma/schema.prisma`
- Create migration: `npx prisma migrate dev --name your_migration_name`
- Update seed if needed: `prisma/seed.ts`
- Test: `npm run db:seed`

### Styling
- Use Tailwind CSS classes only
- Use Shadcn/UI components where available
- Avoid custom CSS if possible
- Use responsive classes: `sm:`, `md:`, `lg:`, `xl:`

## 🔄 Git Workflow

### 1. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 2. Make Changes
- Follow code standards above
- Test locally: `npm run dev`
- Build check: `npm run build`

### 3. Commit with Clear Messages
```bash
git add .
git commit -m "feat: add product image ordering"
# or
git commit -m "fix: resolve category image persistence"
```

### 4. Push & Create Pull Request
```bash
git push origin feature/your-feature-name
```

Then create a PR on GitHub with description of changes.

## ✅ Testing Before Commit

### Manual Testing
```bash
# Development
npm run dev

# Build verification
npm run build

# Database check
npm run db:seed
```

### Code Quality
```bash
npm run lint
npm run type-check
```

### Docker Testing
```bash
docker build -t adhiperkasa:test .
docker-compose up -d
```

## 📝 Commit Message Format

Follow these conventions:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation update
- `style:` - Code style (no logic change)
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Test addition/modification
- `chore:` - Build/dependency update

Examples:
```
feat: add product image reordering
fix: resolve JWT token expiration
docs: update Docker quickstart guide
refactor: simplify product service
perf: optimize image loading
```

## 🎯 Common Development Tasks

### Add New Admin Page

1. **Create page file**:
   ```typescript
   // app/admin/[resource]/page.tsx
   'use client';
   
   import { useEffect, useState } from 'react';
   import { useRouter } from 'next/navigation';
   
   export default function ResourcePage() {
     const router = useRouter();
     const [isLoading, setIsLoading] = useState(true);
   
     useEffect(() => {
       const token = localStorage.getItem('token');
       if (!token) router.push('/login');
       setIsLoading(false);
     }, [router]);
   
     return (
       <div className="container mx-auto py-8">
         {/* Your content */}
       </div>
     );
   }
   ```

2. **Create API route**:
   ```typescript
   // app/api/[resource]/route.ts
   export async function GET(request: Request) {
     const token = request.headers.get('authorization')?.split(' ')[1];
     if (!token) {
       return Response.json({ data: null, error: 'Unauthorized' }, { status: 401 });
     }
     // Your logic
   }
   ```

3. **Update Prisma schema** if needed
4. **Add navigation link** in admin sidebar
5. **Test** all CRUD operations

### Add Product Images Support

Use existing components:
```typescript
import { ProductImagesManager } from '@/components/admin/product-images-manager';

// In edit page
<ProductImagesManager 
  productId={params.id}
  initialImages={product.productImages}
/>
```

### Upload File to Media

```typescript
const formData = new FormData();
formData.append('file', file);

const response = await fetch('/api/media', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: formData,
});

const result = await response.json();
return result.data.url;
```

## 🐳 Docker Development

### Build Docker Image
```bash
docker build -t adhiperkasa:dev .
docker run -p 3000:3000 adhiperkasa:dev
```

### Use docker-compose
```bash
docker-compose up -d
docker-compose logs -f
docker-compose down
```

### Debug Container
```bash
docker exec -it adhiperkasa-app bash
docker exec adhiperkasa-app npm run db:seed
docker logs adhiperkasa-app
```

## 🧪 Testing Guidelines

### When to Test
- After adding new features
- Before submitting PR
- After modifying existing code
- After database schema changes

### What to Test
- Feature works as expected
- No console errors
- API responses correct
- Database changes persist
- Docker builds successfully
- All routes accessible

## 📚 Documentation

### Update Documentation When:
- Adding new features
- Changing API endpoints
- Modifying database schema
- Updating deployment process
- Changing configuration

### Where to Update:
- `ARCHITECTURE.md` - Project structure changes
- `DOCKER.md` - Docker-related changes
- `.github/copilot-instructions.md` - Code pattern changes
- `PROJECT_STATUS.md` - Feature completions
- Root `README.md` - Overview changes

## 🚨 Common Issues

### `Table does not exist`
```bash
npx prisma migrate deploy
npm run db:seed
```

### `JWT token invalid`
- Check token in localStorage
- Re-login if needed
- Verify NEXTAUTH_SECRET

### `Port already in use`
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### `Docker build fails`
```bash
docker build --no-cache .
```

## 📋 Before Submitting PR

- [ ] Code follows style guide
- [ ] Tests pass locally
- [ ] `npm run build` succeeds
- [ ] `npm run lint` passes
- [ ] Database migrations tested
- [ ] Docker builds successfully
- [ ] Documentation updated
- [ ] Commit messages clear
- [ ] No console errors/warnings
- [ ] PR description detailed

## 🎓 Learning Resources

- **TypeScript**: https://www.typescriptlang.org/docs/
- **React**: https://react.dev
- **Next.js**: https://nextjs.org/docs
- **Prisma**: https://www.prisma.io/docs
- **Tailwind**: https://tailwindcss.com/docs
- **Docker**: https://docs.docker.com/

## 🤝 Code Review

When your PR is reviewed:
- Be open to feedback
- Discuss changes respectfully
- Update code as suggested
- Re-request review when ready

## 🐛 Reporting Issues

When reporting bugs, include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment (OS, Node version, etc.)
- Screenshots if applicable
- Error messages/logs

## ⭐ Recognition

Contributors who improve Adhiperkasa will be:
- Added to CONTRIBUTORS.md
- Mentioned in release notes
- Recognized in project credits

## 📞 Questions?

- Check existing issues/PRs
- Read documentation files
- Ask in PR comments
- Create discussion thread

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

**Thank you for contributing to Adhiperkasa!** 🎉

Your efforts help make this project better for everyone.

---

**Last Updated**: 2024-01-01
**Maintained by**: Development Team
