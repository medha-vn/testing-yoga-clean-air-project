# Yoga Clean Air Analytics - Automated GitHub Setup
# This script will install Git, configure it, and push your project to GitHub

Write-Host "================================" -ForegroundColor Green
Write-Host "Yoga Clean Air Analytics Setup" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""

# Check if Git is installed
Write-Host "Checking for Git installation..." -ForegroundColor Yellow
$gitCheck = where.exe git 2>$null

if (-not $gitCheck) {
    Write-Host "Git not found. Installing Git..." -ForegroundColor Yellow
    
    # Try to install via Chocolatey
    $choco = where.exe choco 2>$null
    if ($choco) {
        Write-Host "Installing Git via Chocolatey..." -ForegroundColor Cyan
        choco install git -y
    } else {
        Write-Host "Chocolatey not found. Installing Chocolatey first..." -ForegroundColor Cyan
        Set-ExecutionPolicy Bypass -Scope Process -Force
        [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
        iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
        choco install git -y
    }
    
    # Refresh PATH
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
}

Write-Host "Git version:" -ForegroundColor Green
git --version
Write-Host ""

# Ask for GitHub credentials
Write-Host "Now, let's get your project on GitHub!" -ForegroundColor Green
Write-Host ""

$username = Read-Host "Enter your GitHub username"
$email = Read-Host "Enter your GitHub email"

# Check if GitHub token exists or create PAT
Write-Host ""
Write-Host "You have two options:" -ForegroundColor Yellow
Write-Host "1. Use HTTPS with GitHub Personal Access Token (recommended)"
Write-Host "2. Use SSH (requires SSH keys setup)"
Write-Host ""

$method = Read-Host "Choose option (1 or 2)"

if ($method -eq "1") {
    Write-Host ""
    Write-Host "To create a Personal Access Token:" -ForegroundColor Cyan
    Write-Host "1. Go to: https://github.com/settings/tokens"
    Write-Host "2. Click 'Generate new token'"
    Write-Host "3. Select scopes: 'repo' and 'workflow'"
    Write-Host "4. Generate and copy the token"
    Write-Host ""
    
    $token = Read-Host "Paste your GitHub Personal Access Token" -AsSecureString
    $tokenPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToCoTaskMemPtr($token))
} else {
    Write-Host ""
    Write-Host "Make sure your SSH keys are set up on GitHub" -ForegroundColor Cyan
    Write-Host "See: https://docs.github.com/en/authentication/connecting-to-github-with-ssh"
    Write-Host ""
}

# Get repo name
Write-Host ""
$repoName = Read-Host "Enter the repository name (default: Yoga-Clean-Air-Analytics)" 
if ([string]::IsNullOrEmpty($repoName)) {
    $repoName = "Yoga-Clean-Air-Analytics"
}

Write-Host ""
Write-Host "Repository will be: https://github.com/$username/$repoName" -ForegroundColor Cyan
Write-Host ""

# Configure Git
Write-Host "Configuring Git..." -ForegroundColor Green
git config --global user.name $username
git config --global user.email $email
Write-Host "✓ Git configured" -ForegroundColor Green

# Initialize repository
Write-Host ""
Write-Host "Initializing repository..." -ForegroundColor Green
$projectPath = "c:\Users\medha\OneDrive\Desktop\Projects\Yoga-Clean-Air-Analytics"
cd $projectPath

# Check if already a git repo
if (-not (Test-Path ".git")) {
    git init
    git branch -M main
    Write-Host "✓ Git repository initialized" -ForegroundColor Green
} else {
    Write-Host "✓ Git repository already exists" -ForegroundColor Green
}

# Add all files
Write-Host ""
Write-Host "Adding files..." -ForegroundColor Green
git add .
Write-Host "✓ Files added" -ForegroundColor Green

# Check if there are changes to commit
$status = git status --porcelain
if ($status) {
    Write-Host ""
    Write-Host "Creating commit..." -ForegroundColor Green
    git commit -m "Initial commit: Yoga Clean Air Analytics Dashboard"
    Write-Host "✓ Commit created" -ForegroundColor Green
} else {
    Write-Host "✓ No changes to commit" -ForegroundColor Green
}

# Add remote and push
Write-Host ""
Write-Host "Setting up remote and pushing to GitHub..." -ForegroundColor Green

if ($method -eq "1") {
    $repoUrl = "https://$username`:$tokenPlain@github.com/$username/$repoName.git"
} else {
    $repoUrl = "git@github.com:$username/$repoName.git"
}

# Remove existing remote if it exists
git remote remove origin 2>$null

# Add remote
git remote add origin $repoUrl

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your repository is at:" -ForegroundColor Green
    Write-Host "https://github.com/$username/$repoName" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "✗ Error pushing to GitHub" -ForegroundColor Red
    Write-Host "Make sure:" -ForegroundColor Yellow
    Write-Host "- The repository exists: https://github.com/new"
    Write-Host "- Your token has 'repo' scope"
    Write-Host "- Your credentials are correct"
    Write-Host ""
}

# Enable GitHub Pages
Write-Host ""
Write-Host "GitHub repository setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps to enable GitHub Pages:" -ForegroundColor Cyan
Write-Host "1. Go to: https://github.com/$username/$repoName/settings/pages"
Write-Host "2. Select: 'Deploy from a branch'"
Write-Host "3. Select: 'main' branch and '/ (root)' folder"
Write-Host "4. Click 'Save'"
Write-Host "5. Wait 1-2 minutes"
Write-Host "6. Your dashboard will be at: https://$username.github.io/$repoName"
Write-Host ""

Write-Host "Press Enter to exit..."
Read-Host
