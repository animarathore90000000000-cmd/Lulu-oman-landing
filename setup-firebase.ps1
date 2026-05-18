# Firebase project setup — run after: firebase login
$ErrorActionPreference = "Stop"

$projectId = "data-app-$(Get-Random -Minimum 100000 -Maximum 999999)"
$displayName = "Data App"

Write-Host "Creating Firebase project: $projectId ($displayName)" -ForegroundColor Cyan
firebase projects:create $projectId --display-name $displayName

Write-Host "`nInitializing Firebase in this folder..." -ForegroundColor Cyan
Set-Location $PSScriptRoot
firebase use $projectId
firebase init --project $projectId

Write-Host "`nDone. Project ID: $projectId" -ForegroundColor Green
Write-Host "Console: https://console.firebase.google.com/project/$projectId" -ForegroundColor Green
