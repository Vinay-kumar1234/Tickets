# Start Backend Services
Write-Host "Starting Tickets Platform Backend Services..." -ForegroundColor Green

# Start Eureka Server
Write-Host "`n1. Starting Eureka Server (Port 8761)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend\eureka-server; mvnw spring-boot:run" -WindowStyle Normal
Start-Sleep -Seconds 10

# Start User Service
Write-Host "`n2. Starting User Service (Port 8081)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend\user-service; mvnw spring-boot:run" -WindowStyle Normal
Start-Sleep -Seconds 5

# Start Ticket Service
Write-Host "`n3. Starting Ticket Service (Port 8082)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend\ticket-service; mvnw spring-boot:run" -WindowStyle Normal
Start-Sleep -Seconds 5

# Start Booking Service
Write-Host "`n4. Starting Booking Service (Port 8083)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend\booking-service; mvnw spring-boot:run" -WindowStyle Normal
Start-Sleep -Seconds 5

# Start API Gateway
Write-Host "`n5. Starting API Gateway (Port 8080)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend\api-gateway; mvnw spring-boot:run" -WindowStyle Normal

Write-Host "`n✅ All backend services are starting!" -ForegroundColor Green
Write-Host "`nServices will be available at:" -ForegroundColor Cyan
Write-Host "  - Eureka Dashboard: http://localhost:8761" -ForegroundColor White
Write-Host "  - API Gateway: http://localhost:8080" -ForegroundColor White
Write-Host "  - User Service: http://localhost:8081" -ForegroundColor White
Write-Host "  - Ticket Service: http://localhost:8082" -ForegroundColor White
Write-Host "  - Booking Service: http://localhost:8083" -ForegroundColor White
Write-Host "`nNote: Please wait 30-60 seconds for all services to fully start." -ForegroundColor Yellow

