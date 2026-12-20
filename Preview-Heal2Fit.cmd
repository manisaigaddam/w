@echo off
setlocal
cd /d "%~dp0"
if not exist "out\index.html" (
    echo The static site has not been built. See README.md for build instructions.
    pause
    exit /b 1
)
node scripts/open-preview.mjs
if errorlevel 1 pause
