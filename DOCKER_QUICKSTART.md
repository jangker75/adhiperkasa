# Docker Setup untuk Adhiperkasa

## Quick Start

### 1. Setup Environment
```bash
# Copy environment template
cp .env.example .env.local

# Edit dengan konfigurasi Anda
nano .env.local
```

### 2. Build Image
```bash
# Build dengan Slim base image (recommended)
docker build -t adhiperkasa:latest -f Dockerfile .

# Atau build dengan Distroless (production minimal)
docker build -t adhiperkasa:distroless -f Dockerfile.distroless .
```

### 3. Run dengan Docker Compose
```bash
# Development
docker-compose up -d

# Check logs
docker-compose logs -f web

# Stop
docker-compose down
```

## Available Dockerfiles

### `Dockerfile` (Recommended)
- Base image: `node:20-slim`
- Size: ~350MB
- Features: Full tools, debugging friendly
- Best for: Development, staging, production with debugging needs
- Use: `docker build -t adhiperkasa .`

### `Dockerfile.distroless`
- Base image: `gcr.io/distroless/nodejs20-debian11`
- Size: ~80-100MB
- Features: Minimal, no shell
- Best for: Production, high-security deployments
- Use: `docker build -t adhiperkasa -f Dockerfile.distroless .`

## Environment Variables

Required:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Session secret (generate with `openssl rand -base64 32`)
- `NEXTAUTH_URL` - Application URL

Optional:
- `NODE_ENV` - production/development (default: production)
- `PORT` - Application port (default: 3000)

## Common Commands

### Development
```bash
# Start services
docker-compose up -d

# Initialize database
docker-compose exec web npx prisma migrate deploy
docker-compose exec web npm run db:seed

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Database
```bash
# Access database
docker-compose exec db psql -U postgres -d adhiperkasa

# Backup database
docker-compose exec db pg_dump -U postgres adhiperkasa > backup.sql

# Restore database
docker-compose exec -T db psql -U postgres adhiperkasa < backup.sql
```

### Troubleshooting
```bash
# Rebuild image
docker-compose build --no-cache

# Remove all containers and volumes
docker-compose down -v

# Check container health
docker-compose ps

# Execute command in container
docker-compose exec web npm run db:seed
```

## Production Deployment

### 1. Build and Push to Registry
```bash
# Build image
docker build -t myregistry/adhiperkasa:1.0.0 -f Dockerfile .

# Push to registry
docker push myregistry/adhiperkasa:1.0.0
```

### 2. Run with Production Config
```bash
docker run -d \
  --name adhiperkasa \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:pass@db:5432/adhiperkasa" \
  -e NEXTAUTH_SECRET="$(openssl rand -base64 32)" \
  -e NEXTAUTH_URL="https://yourdomain.com" \
  -e NODE_ENV="production" \
  -v adhiperkasa-uploads:/app/public/uploads \
  myregistry/adhiperkasa:1.0.0
```

### 3. With Reverse Proxy (Nginx)
```bash
# Start app on internal port
docker run -d \
  --name adhiperkasa \
  -p 127.0.0.1:3000:3000 \
  --network adhiperkasa-net \
  ...

# Nginx will forward to 127.0.0.1:3000
```

## Performance Tips

1. **Use Slim** instead of Alpine for better compatibility
2. **Enable BuildKit** for faster builds: `export DOCKER_BUILDKIT=1`
3. **Use .dockerignore** to reduce build context
4. **Multi-stage builds** to minimize final image size
5. **Layer caching** - put dependencies first in Dockerfile

## Size Optimization

Current sizes:
- Slim image: ~350MB
- Distroless: ~80MB

To further reduce size:
```bash
# Strip unused dependencies
npm prune --production

# Use pnpm instead of npm (smaller lockfile)
pnpm install --prod

# Check what's taking space
docker exec adhiperkasa du -sh node_modules
```

## Security

1. **Non-root user** - Image runs as `nextjs` user (UID 1001)
2. **Minimal attack surface** - Only necessary packages included
3. **Use Distroless** for production for minimal vulnerabilities
4. **Scan image** - `docker scan adhiperkasa`
5. **Keep updated** - Regular Docker image updates

## Monitoring

Check container status:
```bash
# View logs
docker logs -f adhiperkasa

# View resource usage
docker stats adhiperkasa

# Health check status
docker ps | grep adhiperkasa
```

## CI/CD Integration

### GitHub Actions Example
```yaml
- name: Build Docker image
  run: docker build -t adhiperkasa:${{ github.sha }} .

- name: Push to registry
  run: docker push myregistry/adhiperkasa:${{ github.sha }}

- name: Deploy
  run: docker run -d myregistry/adhiperkasa:${{ github.sha }}
```

## Documentation

- [Docker Best Practices](DOCKER.md)
- [Size Optimization](DOCKER_OPTIMIZATION.md)
- [Full Docker Guide](https://docs.docker.com/)

## Support

For issues:
1. Check logs: `docker logs adhiperkasa`
2. Verify env vars: `docker exec adhiperkasa env | grep DATABASE`
3. Test connectivity: `docker exec adhiperkasa nc -zv db 5432`
4. Rebuild without cache: `docker build --no-cache .`
