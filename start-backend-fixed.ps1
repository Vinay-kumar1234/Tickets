# Fixed Backend Startup Script with JAVA_HOME
$ErrorActionPreference = "Continue"

# Set JAVA_HOME
$env:JAVA_HOME = "C:\Program Files\Java\jdk-24"
if (-not (Test-Path $env:JAVA_HOME)) {
    Write-Host "Java not found at $env:JAVA_HOME" -ForegroundColor Red
    Write-Host "Please update JAVA_HOME in this script" -ForegroundColor Yellow
    exit 1
}

$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Starting Tickets Platform Backend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "JAVA_HOME: $env:JAVA_HOME" -ForegroundColor Green

# Check if PostgreSQL is running (you may need to start it)
Write-Host "`n⚠️  Make sure PostgreSQL is running!" -ForegroundColor Yellow
Write-Host "   Databases needed: userdb, ticketdb, bookingdb" -ForegroundColor Yellow

# Function to start a service
function Start-Service {
    param($Name, $Path, $Port)
    
    Write-Host "`nStarting $Name on port $Port..." -ForegroundColor Yellow
    $fullPath = Join-Path $PSScriptRoot $Path
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "`$env:JAVA_HOME='$env:JAVA_HOME'; `$env:PATH='$env:JAVA_HOME\bin;' + `$env:PATH; cd '$fullPath'; mvn spring-boot:run" -WindowStyle Normal
    Start-Sleep -Seconds 3
}

# Start services in order
Start-Service "Eureka Server" "backend\eureka-server" "8761"
Write-Host "Waiting 15 seconds for Eureka to start..." -ForegroundColor Cyan
Start-Sleep -Seconds 15

Start-Service "User Service" "backend\user-service" "8081"
Start-Service "Ticket Service" "backend\ticket-service" "8082"
Start-Service "Booking Service" "backend\booking-service" "8083"
Write-Host "Waiting 10 seconds for services to register..." -ForegroundColor Cyan
Start-Sleep -Seconds 10

Start-Service "API Gateway" "backend\api-gateway" "8080"

Write-Host "`n✅ All services are starting!" -ForegroundColor Green
Write-Host "`nAccess points:" -ForegroundColor Cyan
Write-Host "  Eureka Dashboard: http://localhost:8761" -ForegroundColor White
Write-Host "  API Gateway: http://localhost:8080" -ForegroundColor White
Write-Host "  User Service: http://localhost:8081" -ForegroundColor White
Write-Host "  Ticket Service: http://localhost:8082" -ForegroundColor White
Write-Host "  Booking Service: http://localhost:8083" -ForegroundColor White
Write-Host "`n⏳ Please wait 30-60 seconds for all services to be ready." -ForegroundColor Yellow
Write-Host "   Check Eureka dashboard to see registered services." -ForegroundColor Yellow

