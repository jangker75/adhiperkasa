# Build stage
FROM node:20-slim AS builder

WORKDIR /app

# Install OpenSSL for Prisma (required for querying during build)
RUN apt-get update && apt-get install -y --no-install-recommends openssl && \
    rm -rf /var/lib/apt/lists/* /var/cache/apt/* && \
    apt-get clean

# Copy package files
COPY package.json package-lock.json ./

# Install all dependencies (including devDependencies for build)
RUN npm ci

# Copy source code first (including prisma schema)
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build Next.js application
# Skip database validation for static build (database not needed during build)
ENV SKIP_ENV_VALIDATION=true
ENV NEXTAUTH_SECRET=build-time-secret
ENV NEXTAUTH_URL=http://localhost:3000
ENV DATABASE_URL=postgresql://dummy:dummy@dummy:5432/dummy

RUN npm run build


# Production stage - Node.js slim
FROM node:20-slim

WORKDIR /app

# Install dumb-init for signal handling + OpenSSL for Prisma runtime
RUN apt-get update && apt-get install -y --no-install-recommends dumb-init openssl && \
    rm -rf /var/lib/apt/lists/* /var/cache/apt/* && \
    apt-get clean

# Copy package files
COPY package.json package-lock.json ./

# Install only production dependencies and clean cache
RUN npm ci --only=production --no-save && \
    npm cache clean --force

# Copy only necessary files from builder
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma

# Copy built application (exclude unnecessary files)
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Create uploads directory and ensure it's writable
RUN mkdir -p /app/public/uploads && chmod 755 /app/public/uploads

# Create non-root user for security
RUN useradd -m -u 1001 nextjs && chown -R nextjs:nextjs /app

USER nextjs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Use dumb-init to handle signals
ENTRYPOINT ["dumb-init", "--"]

# Start application
CMD ["node", "server.js"]
