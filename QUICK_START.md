# 🚀 Quick Start Guide

## Services Status

All services are now starting! Here's what's running:

### ✅ Started Services:
- **Frontend** - http://localhost:3000
- **Eureka Server** - http://localhost:8761 (Service Discovery)
- **User Service** - http://localhost:8081
- **Ticket Service** - http://localhost:8082
- **Booking Service** - http://localhost:8083
- **API Gateway** - http://localhost:8080

## ⏱️ Wait Time

Please wait **30-60 seconds** for all services to fully start up. You'll see:
- Eureka dashboard showing all registered services
- Services logging "Started" messages
- Frontend accessible at http://localhost:3000

## 🎯 Access the Application

1. **Open your browser** and go to: **http://localhost:3000**
2. **Register a new account** at `/register`
3. **Browse tickets** at `/tickets`
4. **Book tickets** and view your bookings!

## 📊 Check Service Status

### Check Eureka Dashboard:
- Open: http://localhost:8761
- You should see all services registered (user-service, ticket-service, booking-service, api-gateway)

### Check API Gateway:
- Open: http://localhost:8080/api/tickets
- Should return ticket data (may be empty initially)

## 🔧 Troubleshooting

### If services don't start:
1. **Check PostgreSQL is running** - Services need database connections
2. **Check ports are available** - Make sure ports 3000, 8080, 8081, 8082, 8083, 8761 are free
3. **Check Java version** - Need Java 17+
4. **Check Maven** - `mvn -version` should work

### Database Setup:
If you haven't set up databases yet:
```sql
CREATE DATABASE userdb;
CREATE DATABASE ticketdb;
CREATE DATABASE bookingdb;
```

Update database credentials in each service's `application.yml` if needed.

## 🛑 Stop Services

To stop all services:
- Close the PowerShell windows that opened
- Or press `Ctrl+C` in each service window

## 📝 Next Steps

1. **Create some tickets** using the API or directly in database
2. **Test the booking flow**
3. **Explore the UI** - it's fully functional!

Enjoy your tickets platform! 🎫

