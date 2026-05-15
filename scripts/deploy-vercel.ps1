param(
    [switch]$SkipGitPush,
    [switch]$Preview        # omit for production deploy
)

$ErrorActionPreference = 'Stop'

# 1. Git push
if (-not $SkipGitPush) {
    Write-Host "`n>> git push..." -ForegroundColor Cyan
    git push origin master
    if ($LASTEXITCODE -ne 0) { Write-Error "git push failed."; exit 1 }
}

# 2. Vercel deploy
if (-not (Get-Command vercel -ErrorAction SilentlyContinue)) {
    Write-Host "`nVercel CLI not found. Installing..." -ForegroundColor Yellow
    npm install -g vercel
}

Write-Host "`n>> Deploying to Vercel..." -ForegroundColor Cyan
if ($Preview) {
    vercel
} else {
    vercel --prod
}

if ($LASTEXITCODE -ne 0) { Write-Error "Vercel deploy failed."; exit 1 }
Write-Host "`nDone." -ForegroundColor Green
