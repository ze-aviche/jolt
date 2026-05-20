#!/bin/bash
# Setup script for ResumeTailor project

echo "🚀 Setting up ResumeTailor project..."

# Create directory structure
mkdir -p src/app/{auth,dashboard,tailor}
mkdir -p src/components/{auth,dashboard,tailor}
mkdir -p src/lib/services
mkdir -p src/api/auth
mkdir -p src/api/resumes
mkdir -p src/api/applications
mkdir -p public

echo "📁 Directory structure created"

# Create .env.local from example
if [ ! -f .env.local ]; then
    cp .env.local.example .env.local
    echo "⚙️ Created .env.local - please fill in your API keys"
else
    echo "⚙️ .env.local already exists"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Fill in your API keys in .env.local"
echo "2. Set up Supabase database with SQL schema (see README.md)"
echo "3. Run 'npm run dev' to start development"
