# LuLu Data repo -> GitHub (run AFTER one-time: gh auth login)
# Usage:
#   1)  & "C:\Program Files\GitHub CLI\gh.exe" auth login -h github.com -p https -w
#   2)  .\push-to-github.ps1
# Optional: change $RepoName if repo name already taken on your account.

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $RepoRoot

$gh = "C:\Program Files\GitHub CLI\gh.exe"
if (-not (Test-Path $gh)) { $gh = "gh" }

$git = "C:\Program Files\Git\bin\git.exe"
if (-not (Test-Path $git)) { $git = "git" }

& $gh auth status 2>&1 | Out-Host
if ($LASTEXITCODE -ne 0) {
  Write-Host ""
  Write-Host "Pehle GitHub login karo (browser khulega), phir ye script dobara chalao:" -ForegroundColor Yellow
  Write-Host '  & "C:\Program Files\GitHub CLI\gh.exe" auth login -h github.com -p https -w' -ForegroundColor Cyan
  exit 1
}

$RepoName = "lulu-oman-landing"
$hasOrigin = $false
try {
  & $git remote get-url origin 2>$null | Out-Null
  if ($LASTEXITCODE -eq 0) { $hasOrigin = $true }
} catch { }

if ($hasOrigin) {
  Write-Host "Remote 'origin' already set — pushing main..." -ForegroundColor Green
  & $git push -u origin main
  exit $LASTEXITCODE
}

Write-Host "Creating GitHub repo '$RepoName' and pushing..." -ForegroundColor Green
& $gh repo create $RepoName --public --source=. --remote=origin --push
exit $LASTEXITCODE
