# Simple Backend Startup Script
$ErrorActionPreference = "Continue"

Write-Host "Starting Backend Services..." -ForegroundColor Green

# Function to start a service
function Start-Service {
    param($Name, $Path, $Port)
    
    Write-Host "`nStarting $Name on port $Port..." -ForegroundColor Yellow
    $process = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$Path'; mvn spring-boot:run" -PassThru -WindowStyle Normal
    Write-Host "Started $Name (PID: $process.Id)" -ForegroundColor Green
    Start-Sleep -Seconds 3
}

# Start services in order
Start-Service "Eureka Server" "$PSScriptRoot\backend\eureka-server" "8761"
Start-Sleep -Seconds 10  # Wait for Eureka to start

Start-Service "User Service" "$PSScriptRoot\backend\user-service" "8081"
Start-Service "Ticket Service" "$PSScriptRoot\backend\ticket-service" "8082"
Start-Service "Booking Service" "$PSScriptRoot\backend\booking-service" "8083"
Start-Sleep -Seconds 5

Start-Service "API Gateway" "$PSScriptRoot\backend\api-gateway" "8080"

Write-Host "`n✅ All services started!" -ForegroundColor Green
Write-Host "`nAccess points:" -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "  Eureka: http://localhost:8761" -ForegroundColor White
Write-Host "  API Gateway: http://localhost:8080" -ForegroundColor White
Write-Host "`nPlease wait 30-60 seconds for all services to be ready." -ForegroundColor Yellow

