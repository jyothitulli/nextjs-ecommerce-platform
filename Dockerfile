FROM node:18-alpine3.18

WORKDIR /app

# Install only essential system deps
RUN apk add --no-cache libc6-compat openssl bash wget

# Copy package files
COPY package.json ./

# Install deps (no lock file = fresh fast install)
RUN npm install --prefer-offline

# Generate Prisma client
COPY prisma ./prisma/
RUN npx prisma generate

# Copy app source
COPY . .

EXPOSE 3000

CMD ["sh", "-c", "npx prisma db push && npx prisma db seed && npm run dev"]
