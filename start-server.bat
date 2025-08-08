@echo off
echo ========================================
echo    Stock Checker App - Local Server
echo ========================================
echo.
echo Starting local server...
echo.
echo Your app will be available at:
echo http://localhost:8000
echo.
echo To access from other devices on the same network:
echo 1. Find your IP address: ipconfig
echo 2. Use: http://YOUR_IP_ADDRESS:8000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Using Python server...
    python -m http.server 8000
) else (
    echo Python not found. Checking for Node.js...
    node --version >nul 2>&1
    if %errorlevel% == 0 (
        echo Using Node.js server...
        npx http-server -p 8000 --cors
    ) else (
        echo Neither Python nor Node.js found.
        echo Please install Python or Node.js to run a local server.
        echo.
        echo Download Python: https://python.org
        echo Download Node.js: https://nodejs.org
        pause
    )
)
