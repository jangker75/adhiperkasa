# Docker Deployment Guide - Adhiperkasa CMS

Panduan lengkap untuk deploy aplikasi menggunakan Docker.

---

## 1. Prerequisites

Pastikan sudah terinstall:
- Docker (v20.10+)
- Docker Compose (v2.0+)
- Git

Cek versi:
```bash
docker --version
docker-compose --version
```

---

## 2. Persiapan

### Clone Repository
```bash
git clone <repository-url>
cd adhiperkasa
```

### Setup Environment Variables
```bash
cp .env.example .env
```

Edit `.env` dengan database dan settings Anda:
```env
# Database Configuration
DATABASE_URL=postgresql://postgres:password@postgres:5432/adhiperkasa

# Authentication
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Optional
NODE_ENV=production
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**Untuk production, generate NEXTAUTH_SECRET:**
```bash
# Linux/Mac
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

---

## 3. Database Setup

### Option A: PostgreSQL di Docker (Recommended untuk Development)

Jika ingin database di dalam Docker, gunakan docker-compose dengan PostgreSQL service.

Edit `docker-compose.yml`:
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: your_password
      POSTGRES_DB: adhiperkasa
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://postgres:your_password@postgres:5432/adhiperkasa
      NEXTAUTH_SECRET: ${NEXTAUTH_SECRET}
      NEXTAUTH_URL: http://localhost:3000
      NODE_ENV: production
    depends_on:
      - postgres

volumes:
  postgres_data:
```

### Option B: PostgreSQL Eksternal (Recommended untuk Production)

Gunakan database yang sudah ada di server lain atau managed service (AWS RDS, Supabase, dll).

Cukup set `DATABASE_URL` di `.env`:
```env
DATABASE_URL=postgresql://user:password@host.com:5432/adhiperkasa
```

---

## 4. Build & Run dengan Docker

### Option 1: Docker Compose (Recommended)

```bash
# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Option 2: Manual Docker Commands

```bash
# Build image
docker build -t adhiperkasa:latest .

# Run container
docker run -d \
  --name adhiperkasa \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e NEXTAUTH_SECRET="..." \
  -e NEXTAUTH_URL="http://localhost:3000" \
  adhiperkasa:latest

# View logs
docker logs -f adhiperkasa

# Stop container
docker stop adhiperkasa
```

---

## 5. Database Migration & Seeding

Setelah container running, jalankan migrations:

```bash
# Run migrations
docker-compose exec web npx prisma migrate deploy

# Seed database (optional)
docker-compose exec web npx prisma db seed
```

Atau jika Docker run manual:
```bash
docker exec adhiperkasa npx prisma migrate deploy
docker exec adhiperkasa npx prisma db seed
```

---

## 6. Verify Deployment

### Check Container Health
```bash
docker-compose ps
```

Output yang diharapkan:
```
NAME                  STATUS         PORTS
adhiperkasa-postgres  Up (healthy)   5432/tcp
adhiperkasa-web       Up (healthy)   0.0.0.0:3000->3000/tcp
```

### Test API
```bash
curl http://localhost:3000/api/auth/me
# Expected: {"data":null,"error":"Unauthorized"} atau redirect ke login
```

### Login ke Admin
1. Buka http://localhost:3000/admin
2. Login dengan:
   - Email: `admin@adhiperkasa.com`
   - Password: `admin123`

⚠️ **CHANGE DEFAULT CREDENTIALS IN PRODUCTION!**

---

## 7. Production Deployment

### Server Requirements
- RAM: 512MB minimum (1GB recommended)
- Storage: 2GB free
- CPU: Single core sufficient
- OS: Linux (Ubuntu 20.04+ recommended)

### Deploy ke Server (SSH)

```bash
# SSH ke server
ssh user@server-ip

# Clone repository
git clone <repository-url>
cd adhiperkasa

# Create .env file
nano .env
# Edit dengan database credentials Anda

# Pull images dan start
docker-compose pull
docker-compose up -d

# Check status
docker-compose ps
```

### With Nginx Reverse Proxy

Buat `docker-compose.prod.yml`:
```yaml
version: '3.8'

services:
  web:
    build: .
    environment:
      DATABASE_URL: ${DATABASE_URL}
      NEXTAUTH_SECRET: ${NEXTAUTH_SECRET}
      NEXTAUTH_URL: https://yourdomain.com
      NODE_ENV: production
    expose:
      - "3000"
    restart: unless-stopped

  nginx:
    image: nginx:latest
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - web
    restart: unless-stopped
```

Buat `nginx.conf`:
```nginx
upstream app {
  server web:3000;
}

server {
  listen 80;
  server_name yourdomain.com;
  
  client_max_body_size 10M;
  
  location / {
    proxy_pass http://app;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Start:
```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## 8. Troubleshooting

### Container tidak start
```bash
# Check logs
docker-compose logs web

# Rebuild image
docker-compose build --no-cache
docker-compose up -d
```

### Database connection error
```
Error: connect ECONNREFUSED

Solusi:
1. Verify DATABASE_URL di .env
2. Check database service running: docker-compose ps
3. Wait 10 seconds untuk database siap
```

### Port 3000 already in use
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
docker run -p 8080:3000 adhiperkasa:latest
```

### Migrations failed
```bash
# Check Prisma status
docker-compose exec web npx prisma migrate status

# Reset database (development only!)
docker-compose exec web npx prisma migrate reset
```

### Out of disk space
```bash
# Remove unused images
docker image prune -a

# Remove unused volumes
docker volume prune

# Clean all Docker data
docker system prune -a
```

---

## 9. Monitoring & Logs

### View Logs
```bash
# Real-time logs
docker-compose logs -f

# Last 100 lines
docker-compose logs --tail=100

# Specific service
docker-compose logs -f web
```

### Container Stats
```bash
docker stats adhiperkasa-web
```

### Check Health
```bash
docker-compose ps

# Or detailed health
docker inspect adhiperkasa-web --format='{{.State.Health.Status}}'
```

---

## 10. Backup & Recovery

### Backup Database
```bash
# Backup PostgreSQL
docker-compose exec postgres pg_dump -U postgres adhiperkasa > backup.sql

# Or gunakan managed service backup
```

### Restore Database
```bash
docker-compose exec -T postgres psql -U postgres adhiperkasa < backup.sql
```

### Backup Media Files
```bash
# Copy public folder
docker cp adhiperkasa-web:/app/public/uploads ./backup-media
```

---

## 11. Updates & Maintenance

### Update Image
```bash
# Pull latest changes
git pull

# Rebuild image
docker-compose build --no-cache

# Restart services
docker-compose up -d
```

### Database Migrations
```bash
# Run pending migrations
docker-compose exec web npx prisma migrate deploy

# Create new migration
docker-compose exec web npx prisma migrate dev --name <name>
```

### Cleanup
```bash
# Remove stopped containers
docker-compose down

# Remove unused images
docker image prune

# Clean build cache
docker builder prune
```

---

## 12. Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | ✅ | - | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | ✅ | - | JWT secret (32+ bytes) |
| `NEXTAUTH_URL` | ✅ | - | Application URL |
| `NODE_ENV` | ❌ | development | production/development |
| `NEXT_PUBLIC_API_URL` | ❌ | http://localhost:3000 | API base URL |

---

## 13. Security Checklist

- [ ] Change default admin credentials
- [ ] Generate strong NEXTAUTH_SECRET
- [ ] Use HTTPS in production
- [ ] Set strong database password
- [ ] Enable database backups
- [ ] Keep Docker images updated
- [ ] Use environment variables for secrets
- [ ] Configure firewall rules
- [ ] Enable rate limiting
- [ ] Monitor logs regularly

---

## Useful Commands Quick Reference

```bash
# Build & Start
docker-compose up -d --build

# Stop & Remove
docker-compose down

# View Status
docker-compose ps

# View Logs
docker-compose logs -f

# Database
docker-compose exec web npx prisma studio
docker-compose exec web npx prisma migrate deploy
docker-compose exec web npx prisma db seed

# Exec Commands
docker-compose exec web npm run build
docker-compose exec web npm run type-check

# Clean Up
docker system prune -a
docker volume prune
```

---

**Last Updated:** 2025-12-08
**Version:** 1.0.0
