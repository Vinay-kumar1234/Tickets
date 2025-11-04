# 🎫 Tickets Platform - Full Stack Application

A modern, scalable tickets booking platform built with Spring Boot microservices and React.

## 🏗️ Architecture

- **Frontend**: React with TypeScript, React Router, Tailwind CSS
- **Backend**: Spring Boot Microservices
  - User Service
  - Ticket Service  
  - Booking Service
  - API Gateway (Spring Cloud Gateway)
- **Database**: PostgreSQL
- **Communication**: REST APIs, Eureka Service Discovery

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- PostgreSQL 14+
- Maven 3.8+

### Backend Setup

1. Start PostgreSQL and create databases:
```sql
CREATE DATABASE userdb;
CREATE DATABASE ticketdb;
CREATE DATABASE bookingdb;
```

2. Build and run services (in order):
```bash
cd backend
mvn clean install
# Run each service: user-service, ticket-service, booking-service, api-gateway
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Access at: http://localhost:3000

## 📦 Services

- **User Service**: User registration, authentication, profile management
- **Ticket Service**: Ticket creation, listing, search
- **Booking Service**: Booking management, payment processing
- **API Gateway**: Single entry point, routing, load balancing

## 🎨 Features

- ✨ Modern, responsive UI
- 🔐 User authentication
- 🎫 Ticket browsing and search
- 📅 Booking management
- 💳 Payment integration
- 🔄 Real-time updates
- 📱 Mobile-friendly design

