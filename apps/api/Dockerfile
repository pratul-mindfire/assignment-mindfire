# -------- Build Stage --------
FROM node:20-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root workspace files
COPY pnpm-workspace.yaml ./
COPY pnpm-lock.yaml ./
COPY package.json ./

# Copy entire monorepo
COPY . .

# Install only api deps
RUN pnpm install --filter api...

# Move into api folder
WORKDIR /app/apps/api

EXPOSE 5000

CMD ["node", "index.js"]