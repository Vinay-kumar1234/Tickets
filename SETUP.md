# 🚀 Tickets Platform - Setup Guide

## Prerequisites

- Java 17 or higher
- Node.js 18+ and npm
- PostgreSQL 14+
- Maven 3.8+

## Database Setup

1. Start PostgreSQL server

2. Create databases:
```sql
CREATE DATABASE userdb;
CREATE DATABASE ticketdb;
CREATE DATABASE bookingdb;
```

3. Update database credentials in each service's `application.yml` if needed (default: postgres/postgres)

## Backend Setup

### Step 1: Start Eureka Server (Service Discovery)
```bash
cd backend/eureka-server
mvn spring-boot:run
```
Access at: http://localhost:8761

### Step 2: Start Microservices (in separate terminals)

**User Service:**
```bash
cd backend/user-service
mvn spring-boot:run
```
Runs on: http://localhost:8081

**Ticket Service:**
```bash
cd backend/ticket-service
mvn spring-boot:run
```
Runs on: http://localhost:8082

**Booking Service:**
```bash
cd backend/booking-service
mvn spring-boot:run
```
Runs on: http://localhost:8083

**API Gateway:**
```bash
cd backend/api-gateway
mvn spring-boot:run
```
Runs on: http://localhost:8080

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Access at: http://localhost:3000

## Quick Start Order

1. Start PostgreSQL
2. Start Eureka Server
3. Start all microservices (order doesn't matter)
4. Start API Gateway
5. Start Frontend

## Testing the Application

1. Register a new user at `/register`
2. Browse tickets at `/tickets`
3. View ticket details and book
4. Check your bookings at `/my-bookings`

## API Endpoints

All APIs are accessible through the API Gateway at `http://localhost:8080/api`

- **User Service**: `/api/users`
- **Ticket Service**: `/api/tickets`
- **Booking Service**: `/api/bookings`

## Troubleshooting

- Ensure PostgreSQL is running
- Check that all services are registered in Eureka
- Verify database connections in application.yml
- Check port conflicts (8080, 8081, 8082, 8083, 8761)

