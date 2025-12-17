#!/bin/bash

echo "========================================"
echo "Booking Service - Setup Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please download and install Node.js from https://nodejs.org/"
    echo ""
    exit 1
fi

echo "Node.js is installed: $(node --version)"
echo ""

# Install dependencies
echo "Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies"
    exit 1
fi

echo ""
echo "========================================"
echo "Setup completed successfully!"
echo "========================================"
echo ""
echo "To start the server, run: npm start"
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "Admin Dashboard: http://localhost:3000/admin.html"
echo "Admin Password: admin123"
echo ""
