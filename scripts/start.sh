#!/bin/sh
# scripts/start.sh

echo "Waiting for database to be ready..."
sleep 5

echo "Running database migrations..."
npx prisma db push --accept-data-loss

echo "Seeding database..."
npx prisma db seed

echo "Starting application..."
npm run dev