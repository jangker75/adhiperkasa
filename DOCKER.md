# Docker Setup Guide

Panduan untuk menjalankan aplikasi Adhiperkasa di Docker container.

## Prasyarat

- Docker >= 20.10
- Docker Compose >= 1.29

## Environment Variables

Salin `.env.example` ke `.env.local` dan sesuaikan konfigurasi:

```bash
cp .env.example .env.local
```

Edit `.env.local` dan pastikan konfigurasi sudah benar, terutama:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`

## Development dengan Docker

### Build dan Run

```bash
# Build image
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f web

# Stop services
docker-compose down
```

### Database Initialization

```bash
# Run migrations
docker-compose exec web npx prisma migrate deploy

# Seed database
docker-compose exec web npm run db:seed
```

## Production Build

### Build Docker Image

```bash
# Build image
docker build -t adhiperkasa:latest .

# Build dengan tag spesifik
docker build -t adhiperkasa:1.0.0 .
```

### Run Container

```bash
# Basic run
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:pass@host:5432/db" \
  -e NEXTAUTH_SECRET="your-secret" \
  adhiperkasa:latest

# With volume untuk public files
docker run -p 3000:3000 \
  -v /path/to/public:/app/public \
  -e DATABASE_URL="postgresql://user:pass@host:5432/db" \
  -e NEXTAUTH_SECRET="your-secret" \
  adhiperkasa:latest
```

### Docker Compose Production

```bash
# Start services di background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes (hati-hati, akan delete database)
docker-compose down -v
```

## Container Management

### Useful Commands

```bash
# List containers
docker ps

# View logs
docker logs -f container-name

# Execute command in container
docker-compose exec web npm run db:seed

# Restart service
docker-compose restart web

# View container info
docker inspect container-name
```

### Database Backup

```bash
# Backup database
docker-compose exec db pg_dump -U postgres adhiperkasa > backup.sql

# Restore database
docker-compose exec -T db psql -U postgres adhiperkasa < backup.sql
```

## Health Checks

Aplikasi memiliki health check yang dapat diakses:

```bash
curl http://localhost:3000/api/health
```

## Troubleshooting

### Port sudah digunakan

```bash
# Ubah port di docker-compose.yml
# Atau kill process yang menggunakan port
lsof -ti:3000 | xargs kill -9
```

### Database connection error

```bash
# Check database logs
docker-compose logs db

# Verify connection
docker-compose exec web nc -zv db 5432
```

### Permission denied

Pastikan Docker daemon berjalan dan user memiliki permission yang benar:

```bash
# Add user ke docker group (Linux)
sudo usermod -aG docker $USER
newgrp docker
```

## Environment Variables untuk Production

```
NODE_ENV=production
DATABASE_URL=postgresql://user:password@db-host:5432/adhiperkasa
NEXTAUTH_SECRET=<generate-random-secret>
NEXTAUTH_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://yourdomain.com
```

## Security Best Practices

1. **Change default passwords** di `.env` sebelum deploy
2. **Use strong secrets** untuk NEXTAUTH_SECRET
3. **Enable HTTPS** di production dengan reverse proxy (nginx, traefik)
4. **Restrict database access** hanya dari aplikasi
5. **Use environment-specific secrets** untuk setiap environment
6. **Keep images updated** dengan latest patches

## Performance Tuning

### Optimize image size

```bash
# Current image size
docker images adhiperkasa
```

### Resource limits

Edit `docker-compose.yml`:

```yaml
services:
  web:
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M
```

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Next.js Docker Deployment](https://nextjs.org/docs/deployment/docker)
- [Prisma Docker Guide](https://www.prisma.io/docs/concepts/components/prisma-client/deployment#docker)
