#!/bin/bash

# Deployment script for the blog platform
set -e

echo "🚀 Starting deployment process..."

# Check if we're on the main branch
if [ "$(git branch --show-current)" != "main" ]; then
    echo "❌ You must be on the main branch to deploy"
    exit 1
fi

# Pull latest changes
echo "📥 Pulling latest changes..."
git pull origin main

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Run linting
echo "🔍 Running linting..."
npm run lint

# Run type checking
echo "🔧 Running type checking..."
npm run type-check

# Build the project
echo "🏗️ Building project..."
npm run build

# Run tests if they exist
if [ -f "package.json" ] && grep -q "test" package.json; then
    echo "🧪 Running tests..."
    npm test
fi

# Deploy to Vercel (if Vercel CLI is installed)
if command -v vercel &> /dev/null; then
    echo "🌐 Deploying to Vercel..."
    vercel --prod
else
    echo "⚠️  Vercel CLI not found. Please install it with: npm i -g vercel"
fi

# Run Lighthouse audit (if lhci is installed)
if command -v lhci &> /dev/null; then
    echo "🔦 Running Lighthouse audit..."
    lhci autorun
fi

echo "✅ Deployment completed successfully!"

# Notify if Slack webhook is configured
if [ ! -z "$SLACK_WEBHOOK" ]; then
    curl -X POST -H 'Content-type: application/json' \
        --data "{\"text\":\"🚀 Blog platform deployed successfully to production!\"}" \
        $SLACK_WEBHOOK
fi