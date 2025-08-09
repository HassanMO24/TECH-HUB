@echo off
echo ========================================
echo    TechHub Real-Time Setup Script
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    echo Then run this script again.
    pause
    exit /b 1
)

echo Node.js is installed.
echo.

echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    echo Please check your internet connection and try again.
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully!
echo.

echo Starting the server...
echo.
echo ========================================
echo    Server is starting...
echo ========================================
echo.
echo The server will be available at:
echo   - Main Website: http://localhost:3000
echo   - Admin Panel:  http://localhost:3000/admin.html
echo.
echo Press Ctrl+C to stop the server
echo.

node server.js

pause 