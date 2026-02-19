# -----------------------
# 1️⃣ Build Stage
# -----------------------
FROM node:20-alpine AS builder

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root workspace files
COPY pnpm-workspace.yaml ./
COPY pnpm-lock.yaml ./
COPY package.json ./

# Copy full monorepo
COPY . .

# Install dependencies for UI only
RUN pnpm install --filter ui...

# Build UI
RUN pnpm --filter ui build


# -----------------------
# 2️⃣ Production Stage
# -----------------------
FROM nginx:alpine

# Copy correct dist folder path
COPY --from=builder /app/apps/ui/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]