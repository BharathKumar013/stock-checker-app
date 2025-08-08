# Stock Checker App - GitHub Export Script
# This script will guide you through exporting your app to GitHub

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Stock Checker App - GitHub Export" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
try {
    $gitVersion = git --version
    Write-Host "✅ Git is installed: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Git first:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://git-scm.com/download/win" -ForegroundColor White
    Write-Host "2. Download and install Git for Windows" -ForegroundColor White
    Write-Host "3. Restart PowerShell and run this script again" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host ""
Write-Host "🔧 Setting up Git configuration..." -ForegroundColor Yellow

# Get user information
$userName = Read-Host "Enter your name (for Git config)"
$userEmail = Read-Host "Enter your email (for Git config)"

# Configure Git
git config --global user.name $userName
git config --global user.email $userEmail

Write-Host "✅ Git configured successfully!" -ForegroundColor Green

Write-Host ""
Write-Host "📁 Setting up local Git repository..." -ForegroundColor Yellow

# Check if we're in the right directory
if (-not (Test-Path "index.html")) {
    Write-Host "❌ index.html not found! Please run this script from your project folder." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit
}

# Initialize Git repository
if (-not (Test-Path ".git")) {
    git init
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
} else {
    Write-Host "✅ Git repository already exists" -ForegroundColor Green
}

# Add all files
git add .
Write-Host "✅ All files added to Git" -ForegroundColor Green

# Commit files
git commit -m "Initial commit: Stock Checker App with admin registration"
Write-Host "✅ Files committed to Git" -ForegroundColor Green

Write-Host ""
Write-Host "🌐 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Go to GitHub.com and create a new repository named 'stock-checker-app'" -ForegroundColor White
Write-Host "2. Make it PUBLIC (for free hosting)" -ForegroundColor White
Write-Host "3. Don't initialize with README (we already have one)" -ForegroundColor White
Write-Host "4. Copy the repository URL" -ForegroundColor White
Write-Host ""

$repoUrl = Read-Host "Enter your GitHub repository URL (e.g., https://github.com/username/stock-checker-app.git)"

if ($repoUrl) {
    # Add remote origin
    git remote add origin $repoUrl
    
    # Push to GitHub
    Write-Host ""
    Write-Host "🚀 Pushing to GitHub..." -ForegroundColor Yellow
    git branch -M main
    git push -u origin main
    
    Write-Host ""
    Write-Host "🎉 Success! Your app is now on GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📱 To enable GitHub Pages:" -ForegroundColor Cyan
    Write-Host "1. Go to your repository on GitHub" -ForegroundColor White
    Write-Host "2. Click 'Settings' tab" -ForegroundColor White
    Write-Host "3. Scroll down to 'Pages' section" -ForegroundColor White
    Write-Host "4. Select 'Deploy from a branch'" -ForegroundColor White
    Write-Host "5. Choose 'main' branch and '/ (root)' folder" -ForegroundColor White
    Write-Host "6. Click 'Save'" -ForegroundColor White
    Write-Host ""
    Write-Host "🌐 Your app will be available at:" -ForegroundColor Cyan
    $pagesUrl = $repoUrl -replace "https://github.com/(.+)/(.+)\.git", "https://`$1.github.io/`$2"
    Write-Host $pagesUrl -ForegroundColor White
    Write-Host ""
    Write-Host "📱 Share this URL with others to access your app from anywhere!" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "⚠️  No repository URL provided. You can add it later with:" -ForegroundColor Yellow
    Write-Host "git remote add origin YOUR_REPOSITORY_URL" -ForegroundColor White
    Write-Host "git push -u origin main" -ForegroundColor White
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Export Complete!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Read-Host "Press Enter to exit"
