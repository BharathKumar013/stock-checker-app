#!/bin/bash

echo "========================================"
echo "   Stock Checker App - Local Server"
echo "========================================"
echo ""
echo "Starting local server..."
echo ""
echo "Your app will be available at:"
echo "http://localhost:8000"
echo ""
echo "To access from other devices on the same network:"
echo "1. Find your IP address: ifconfig or ip addr"
echo "2. Use: http://YOUR_IP_ADDRESS:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo "========================================"
echo ""

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "Using Python 3 server..."
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Using Python server..."
    python -m http.server 8000
elif command -v node &> /dev/null; then
    echo "Using Node.js server..."
    npx http-server -p 8000 --cors
else
    echo "Neither Python nor Node.js found."
    echo "Please install Python or Node.js to run a local server."
    echo ""
    echo "Download Python: https://python.org"
    echo "Download Node.js: https://nodejs.org"
    read -p "Press Enter to continue..."
fi
