#!/bin/bash

echo "🚀 Installing New Dependencies..."
echo ""

# Install test dependencies
echo "📦 Installing Jest and testing libraries..."
npm install --save-dev \
  jest@^29.7.0 \
  @testing-library/react@^14.1.2 \
  @testing-library/jest-dom@^6.1.5 \
  jest-environment-jsdom@^29.7.0 \
  @types/jest@^29.5.11

# Install UI dependencies
echo "📦 Installing Radix UI Alert Dialog..."
npm install @radix-ui/react-alert-dialog@^1.0.5

echo ""
echo "✅ All dependencies installed!"
echo ""
echo "Next steps:"
echo "  1. Run tests: npm test"
echo "  2. Start dev: npm run dev"
echo "  3. Deploy: vercel --prod"
echo ""
