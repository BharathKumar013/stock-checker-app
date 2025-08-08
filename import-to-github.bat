@echo off
echo ========================================
echo    Stock Checker App - GitHub Import
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Git is not installed!
    echo.
    echo Please install Git first:
    echo 1. Go to: https://git-scm.com/download/win
    echo 2. Download and install Git for Windows
    echo 3. Restart Command Prompt and run this script again
    echo.
    pause
    exit /b 1
)

echo ✅ Git is installed
echo.

REM Check if we're in the right directory
if not exist "index.html" (
    echo ❌ index.html not found! Please run this script from your project folder.
    pause
    exit /b 1
)

echo 🔧 Setting up Git repository...
echo.

REM Initialize Git repository if not already done
if not exist ".git" (
    git init
    echo ✅ Git repository initialized
) else (
    echo ✅ Git repository already exists
)

REM Add all files
git add .
echo ✅ All files added to Git

REM Commit files
git commit -m "Initial commit: Stock Checker App with admin registration"
echo ✅ Files committed to Git

echo.
echo 🌐 Next Steps:
echo 1. Go to GitHub.com and create a new repository named 'stock-checker-app'
echo 2. Make it PUBLIC (for free hosting)
echo 3. Don't initialize with README (we already have one)
echo 4. Copy the repository URL
echo.

set /p repoUrl="Enter your GitHub repository URL (e.g., https://github.com/username/stock-checker-app.git): "

if not "%repoUrl%"=="" (
    REM Add remote origin
    git remote add origin %repoUrl%
    
    REM Push to GitHub
    echo.
    echo 🚀 Pushing to GitHub...
    git branch -M main
    git push -u origin main
    
    echo.
    echo 🎉 Success! Your app is now on GitHub!
    echo.
    echo 📱 To enable GitHub Pages:
    echo 1. Go to your repository on GitHub
    echo 2. Click 'Settings' tab
    echo 3. Scroll down to 'Pages' section
    echo 4. Select 'Deploy from a branch'
    echo 5. Choose 'main' branch and '/ (root)' folder
    echo 6. Click 'Save'
    echo.
    echo 🌐 Your app will be available at:
    echo https://YOUR_USERNAME.github.io/stock-checker-app
) else (
    echo.
    echo ⚠️  No repository URL provided. You can add it later with:
    echo git remote add origin YOUR_REPOSITORY_URL
    echo git push -u origin main
)

echo.
echo ========================================
echo    Setup Complete!
echo ========================================
pause
