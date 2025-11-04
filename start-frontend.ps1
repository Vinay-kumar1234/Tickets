# Start Frontend
Write-Host "Starting Tickets Platform Frontend..." -ForegroundColor Green

cd frontend

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host "`nStarting development server..." -ForegroundColor Yellow
npm run dev

