@echo off
REM Netflix Clone - Development Server Starter (Fixed)
REM This batch file bypasses PowerShell execution policy restrictions

echo ========================================
echo Netflix Clone - Starting Dev Server
echo ========================================
echo.

cd /d "%~dp0"

echo Starting Vite development server...
echo.
echo The browser will open automatically at:
echo http://localhost:5173
echo.
echo Press Ctrl+C to stop the server
echo.

REM Try to run npm directly (works if npm is in PATH)
call npm run dev

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ========================================
    echo ERROR: Could not start server
    echo ========================================
    echo.
    echo Please make sure you ran install.bat first
    echo.
    pause
)
