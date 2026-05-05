@echo off
REM Yoga Clean Air Analytics - GitHub Setup (Automated)
REM This script installs Git and pushes your project to GitHub

echo.
echo ================================
echo Yoga Clean Air Analytics Setup
echo ================================
echo.

REM Check if Git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Git not found. Installing Git...
    echo.
    
    REM Download Git installer
    echo Downloading Git installer...
    powershell -Command "(New-Object System.Net.WebClient).DownloadFile('https://github.com/git-for-windows/git/releases/download/v2.42.0.windows.2/Git-2.42.0.2-64-bit.exe', '%TEMP%\GitInstaller.exe')"
    
    REM Run Git installer silently
    echo Installing Git...
    "%TEMP%\GitInstaller.exe" /VERYSILENT /NORESTART
    
    REM Wait for installation
    timeout /t 10 /nobreak
    
    REM Refresh PATH
    setx PATH "%PATH%;C:\Program Files\Git\cmd"
    
    REM Clean up installer
    del "%TEMP%\GitInstaller.exe"
    
    echo Git installation complete!
    echo Please restart this script after the system path refreshes.
    pause
    exit /b
)

echo Git version:
git --version
echo.

REM Navigate to project directory
cd /d "c:\Users\medha\OneDrive\Desktop\Projects\Yoga-Clean-Air-Analytics"

REM Configure Git
echo Configuring Git...
git config --global user.name "medha-vn"
git config --global user.email "medha340@gmail.com"
echo.

REM Initialize Git repository
echo Initializing Git repository...
if not exist ".git" (
    git init
    git branch -M main
) else (
    echo Repository already initialized.
)
echo.

REM Add all files
echo Adding files to staging area...
git add .
echo.

REM Create commit
echo Creating commit...
git commit -m "Initial commit: Yoga Clean Air Analytics Dashboard" 2>nul || (
    echo No changes to commit.
)
echo.

REM Add remote repository
echo Setting up GitHub remote...
git remote remove origin 2>nul
git remote add origin https://github.com/medha-vn/Yoga-Clean-Air-Analytics.git
echo.

REM Push to GitHub
echo Pushing to GitHub...
echo.
echo Note: You will be prompted for your GitHub credentials.
echo Use your GitHub username and a Personal Access Token (not your password).
echo Create token at: https://github.com/settings/tokens
echo.
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✓ Successfully pushed to GitHub!
    echo.
    echo Your repository: https://github.com/medha-vn/Yoga-Clean-Air-Analytics
    echo.
) else (
    echo.
    echo ✗ Error pushing to GitHub
    echo Make sure:
    echo - Repository exists: https://github.com/new
    echo - You have a Personal Access Token with 'repo' scope
    echo - Your credentials are correct
    echo.
)

echo.
echo Next: Enable GitHub Pages
echo 1. Go to: https://github.com/medha-vn/Yoga-Clean-Air-Analytics/settings/pages
echo 2. Select: Deploy from a branch
echo 3. Select: main branch and / (root) folder
echo 4. Click Save
echo 5. Wait 1-2 minutes
echo 6. Dashboard will be at: https://medha-vn.github.io/Yoga-Clean-Air-Analytics
echo.

pause
