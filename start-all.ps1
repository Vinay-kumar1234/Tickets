# Start All Services
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Tickets Platform - Starting All Services" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Yellow

# Check Java
try {
    $javaVersion = java -version 2>&1 | Select-Object -First 1
    Write-Host "✅ Java found: $javaVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Java not found. Please install Java 17+" -ForegroundColor Red
    exit 1
}

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js 18+" -ForegroundColor Red
    exit 1
}

Write-Host "`nStarting backend services..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-File", "start-backend.ps1" -WindowStyle Normal

Start-Sleep -Seconds 5

Write-Host "`nStarting frontend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-File", "start-frontend.ps1" -WindowStyle Normal

Write-Host "`n✅ All services are starting!" -ForegroundColor Green
Write-Host "`nFrontend will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Eureka Dashboard: http://localhost:8761" -ForegroundColor Cyan
Write-Host "`nPlease wait 30-60 seconds for services to fully start." -ForegroundColor Yellow

