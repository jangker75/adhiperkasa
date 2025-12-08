# Docker Size Optimization

Dokumentasi tentang optimasi ukuran Docker image untuk Adhiperkasa.

## Ukuran Image

Ukuran image tergantung pada pilihan base image dan build configuration:

- **Slim-based** (Dockerfile): ~350-400MB
- **Distroless** (Dockerfile.distroless): ~80-120MB
- **Alpine**: ~300-350MB (tidak digunakan, compatibility issues)
- **Full Node.js**: ~900MB+

## Optimization Techniques

### 1. Next.js Standalone Output

File `next.config.mjs` menggunakan `output: 'standalone'` yang menghasilkan aplikasi standalone yang hanya membutuhkan Node.js runtime, tanpa files `.next` yang besar.

```javascript
output: 'standalone',
swcMinify: true,
compress: true,
```

### 2. Multi-stage Build

Dockerfile menggunakan multi-stage build:
- **Build stage**: Menginstal semua dependencies (build + dev)
- **Production stage**: Hanya mengcopy production artifacts

### 3. Slim Base Image

Menggunakan `node:20-slim` sebagai base image (~250MB) yang lebih baik dari:
- Alpine (~150MB) - compatibility issues dengan native modules
- Full Node.js (~900MB) - terlalu besar

Slim menawarkan balance terbaik antara size dan compatibility.

### 4. npm Cache Cleaning

```dockerfile
RUN npm ci --only=production && npm cache clean --force
```

Menghapus npm cache setelah install untuk menghemat ~100MB.

### 5. Selective File Copying

Hanya copy files yang diperlukan:

```dockerfile
# Copy hanya production build
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Skip .next directory yang besar
# Skip source code
# Skip test files
```

### 6. .dockerignore Optimization

File `.dockerignore` mencegah file yang tidak perlu masuk ke build context:
- Source files (.ts, .tsx)
- Test files
- Documentation
- .git history
- node_modules (akan diinstall di container)

### 7. .npmrc Optimization

File `.npmrc` mengoptimalkan npm install:
```
no-audit=true       # Skip npm audit (save time & space)
no-fund=true        # Skip fund messages
progress=false      # Reduce output verbosity
loglevel=error      # Only log errors
optional=false      # Skip optional dependencies
```

### 8. Layer Caching

Dockerfile diorganisir untuk optimal layer caching:

```dockerfile
# Copy package files FIRST
# Install dependencies SECOND
# Copy source code THIRD
# Build FOURTH
```

Ini memastikan layer dependencies di-cache jika package.json tidak berubah.

## Build Commands

### Standard Slim Image (Recommended)

```bash
# Build
docker build -t adhiperkasa:slim -f Dockerfile .

# Size check
docker images adhiperkasa:slim

# Run
docker run -p 3000:3000 adhiperkasa:slim
```

### Minimal Distroless Image

```bash
# Build
docker build -t adhiperkasa:distroless -f Dockerfile.distroless .

# Size check
docker images adhiperkasa:distroless

# Run (hanya untuk production, tidak ada shell)
docker run -p 3000:3000 adhiperkasa:distroless
```

## Size Comparison

```bash
# Build both images
docker build -t adhiperkasa:slim -f Dockerfile .
docker build -t adhiperkasa:distroless -f Dockerfile.distroless .

# Compare sizes
docker images | grep adhiperkasa
```

Expected output:
```
adhiperkasa   distroless   ~100MB  (production only)
adhiperkasa   slim         ~350MB  (production + debugging)
```

## Further Optimization

### 1. Use npm ci instead of npm install
✓ Already implemented

### 2. Prune unused dependencies
```bash
npm prune --production
```

### 3. Use pnpm instead of npm
```bash
npm i -g pnpm
pnpm install --prod
```

### 4. Remove optional dependencies
✓ Already configured in .npmrc

### 5. Use node --build-snapshot (Node 20.11+)
Untuk snapshot-based deployment yang lebih cepat.

### 6. Compress static assets
```bash
# Add to next.config.mjs
compress: true,
```
✓ Already implemented

## Build Time Optimization

### Cache hits untuk faster builds

```bash
# First build (slow)
docker build -t adhiperkasa:v1 .

# Second build with no changes (fast - uses cache)
docker build -t adhiperkasa:v2 .

# With changes in source (cache invalidated from COPY . .)
docker build -t adhiperkasa:v3 .
```

### BuildKit untuk faster builds

```bash
# Enable BuildKit
export DOCKER_BUILDKIT=1

# Build with BuildKit
docker build -t adhiperkasa .
```

BuildKit parallelizes stages dan optimizes caching.

## Production Recommendations

### For High Performance (Minimal):
```bash
docker build -t adhiperkasa:latest -f Dockerfile.distroless .
```

Pros:
- Minimal image size (~100MB)
- No shell = smaller attack surface
- Faster startup time
- Best for cloud deployments

Cons:
- No debugging tools dalam container
- Harder to troubleshoot

### For Flexibility (Recommended):
```bash
docker build -t adhiperkasa:latest -f Dockerfile .
```

Pros:
- Slim image still small (~350MB)
- Includes common utilities
- Better compatibility dengan native modules
- Easier debugging dan troubleshooting
- Good balance antara size dan functionality

Cons:
- Sedikit lebih besar dari distroless

## Why Slim vs Alpine?

| Aspek | Alpine | Slim | Distroless |
|-------|--------|------|-----------|
| Size | ~150MB | ~250MB | ~80MB |
| Compatibility | Medium | High | Medium |
| Debugging | Limited | Good | None |
| Startup Time | Fast | Medium | Fastest |
| Native Modules | Issues | Good | N/A |
| Recommended | No | ✓ Yes | Production |

## Registry Optimization

### Docker Hub limits

Untuk push ke Docker Hub dengan size limit:

```bash
# Tag image
docker tag adhiperkasa:latest username/adhiperkasa:latest

# Push (untuk distroless ~100MB, lebih cepat)
docker push username/adhiperkasa:latest

# Pull (smaller image = faster deployment)
docker pull username/adhiperkasa:latest
```

### Image Scanning

```bash
# Scan for vulnerabilities
docker scan adhiperkasa:latest

# Fix vulnerabilities
docker build --no-cache -t adhiperkasa .
```

## Monitoring Image Size

Track ukuran image setelah setiap deployment:

```bash
#!/bin/bash
# save-image-size.sh
IMAGE_SIZE=$(docker images adhiperkasa:latest --format "table {{.Size}}")
echo "$(date): $IMAGE_SIZE" >> image-sizes.log
```

## References

- [Next.js Output Modes](https://nextjs.org/docs/advanced-features/output-file-tracing)
- [Docker Best Practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [Distroless Containers](https://github.com/GoogleContainerTools/distroless)
- [Alpine Linux](https://alpinelinux.org/)
