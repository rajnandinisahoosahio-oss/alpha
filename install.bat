@echo off
REM Netflix Clone - Installation Script (Fixed)
REM This batch file bypasses PowerShell execution policy restrictions

echo ========================================
echo Netflix Clone - Installing Dependencies
echo ========================================
echo.

cd /d "%~dp0"

echo Current directory: %CD%
echo.

echo Installing npm packages...
echo This may take a few minutes...
echo.

REM Try to run npm directly (works if npm is in PATH)
call npm install

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo SUCCESS! Dependencies installed!
    echo ========================================
    echo.
    echo To start the development server, run:
    echo   start-dev.bat
    echo.
) else (
    echo.
    echo ========================================
    echo ERROR: Installation failed
    echo ========================================
    echo.
    echo Trying alternative method...
    echo.
    
    REM Try using npx as alternative
    call npx npm install
    
    if %ERRORLEVEL% EQU 0 (
        echo.
        echo ========================================
        echo SUCCESS! Dependencies installed!
        echo ========================================
        echo.
    ) else (
        echo.
        echo Please try running in Command Prompt (cmd):
        echo   cd c:\netflixclone
        echo   npm install
        echo.
    )
)

pause
