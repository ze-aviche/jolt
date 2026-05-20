# Setup script for ResumeTailor project (Windows PowerShell)

Write-Host "🚀 Setting up ResumeTailor project..." -ForegroundColor Cyan

# Create directory structure
$dirs = @(
    "src/app/auth",
    "src/app/dashboard", 
    "src/app/tailor",
    "src/components/auth",
    "src/components/dashboard",
    "src/components/tailor",
    "src/lib/services",
    "src/api/auth",
    "src/api/resumes",
    "src/api/applications",
    "public"
)

foreach ($dir in $dirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

Write-Host "📁 Directory structure created" -ForegroundColor Green

# Create .env.local from example
if (-not (Test-Path .env.local)) {
    Copy-Item .env.local.example .env.local
    Write-Host "⚙️ Created .env.local - please fill in your API keys" -ForegroundColor Yellow
} else {
    Write-Host "⚙️ .env.local already exists" -ForegroundColor Green
}

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
npm install

Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Fill in your API keys in .env.local"
Write-Host "2. Set up Supabase database with SQL schema (see README.md)"
Write-Host "3. Run 'npm run dev' to start development"
