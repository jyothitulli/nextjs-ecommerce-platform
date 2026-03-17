#!/bin/sh
# prisma/seed.sh

echo "Running database migrations..."
npx prisma db push --accept-data-loss

echo "Seeding database..."
npx prisma db seed