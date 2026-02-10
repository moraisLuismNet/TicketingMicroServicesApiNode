# TicketingMicroServicesApiNode

A microservices-based ticketing system built with Node.js, TypeScript, Express, TypeORM, and PostgreSQL.

## Overview

This project consists of four independent microservices, each with its own PostgreSQL database:

| Service | Port | Database | Swagger Docs |
|---------|------|----------|--------------|
| **UsersMicroService** | 5001 | `users-db` | http://localhost:5001/api-docs |
| **TicketsMicroService** | 5002 | `tickets-db` | http://localhost:5002/api-docs |
| **AuditLogsMicroService** | 5003 | `auditlogs-db` | http://localhost:5003/api-docs |
| **NotificationsMicroService** | 5004 | `notifications-db` | http://localhost:5004/api-docs |

<kbd>
  <img src="img/AuditLogsMicroService.png" width="60%" height="60%" alt="AuditLogsMicroService">
</kbd>  
<kbd>
  <img src="img/NotificationsMicroService.png" width="40%" height="40%" alt="NotificationsMicroService">
</kbd>  
<kbd>
  <img src="img/TicketsMicroService.png" width="60%" height="60%" alt="TicketsMicroService">
</kbd>  
<kbd>
  <img src="img/UsersMicroService.png" width="40%" height="40%" alt="UsersMicroService">
</kbd>  

## Prerequisites

- **Node.js** (v18 or higher)
- **PostgreSQL** (v14 or higher)
- **npm** or **yarn**

## Database Setup

Create the four PostgreSQL databases:

```sql
CREATE DATABASE "users-db";
CREATE DATABASE "tickets-db";
CREATE DATABASE "auditlogs-db";
CREATE DATABASE "notifications-db";
```

| Audit Logs DB | Notifications DB | Tickets DB | Users DB |
|:---:|:---:|:---:|:---:|
| <kbd><img src="img/auditlogs-db.png" width="100%" alt="auditlogs-db"></kbd> | <kbd><img src="img/notifications-db.png" width="100%" alt="notifications-db"></kbd> | <kbd><img src="img/tickets-db.png" width="100%" alt="tickets-db"></kbd> | <kbd><img src="img/users-db.png" width="100%" alt="users-db"></kbd> |


## Installation & Running

### Option 1: Run All Services Individually

For each microservice:

```bash
cd <ServiceName>
npm install
npm run dev
```

### Option 2: Quick Start Script

You can create a script to run all services (example for Windows):

```bash
# start-all.bat
start cmd /k "cd UsersMicroService && npm run dev"
start cmd /k "cd TicketsMicroService && npm run dev"
start cmd /k "cd AuditLogsMicroService && npm run dev"
start cmd /k "cd NotificationsMicroService && npm run dev"
```

## Environment Configuration

Each microservice has a `.env` file with the following structure:

```env
PORT=<service-port>
NODE_ENV=development

# Database Configuration
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=<database-name>

# JWT Configuration
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=24h
```

**Important**: Update the database credentials in each `.env` file to match your PostgreSQL setup.

## API Documentation

Each microservice provides Swagger documentation accessible at:
- Users: http://localhost:5001/api-docs
- Tickets: http://localhost:5002/api-docs
- AuditLogs: http://localhost:5003/api-docs
- Notifications: http://localhost:5004/api-docs

## Architecture

Each microservice follows a clean architecture pattern:

```
src/
├── index.ts                 # Entry point with Express setup
├── domain/
│   ├── entities/           # TypeORM entities
│   └── enums.ts            # Domain enums
├── application/
│   ├── services/           # Business logic
│   └── dtos/               # Data transfer objects
├── infrastructure/
│   ├── database/           # Database configuration
│   └── services/           # External services (e.g., Cloudinary)
└── api/
    ├── controllers/        # Request handlers
    ├── routes/             # Route definitions
    └── middlewares/        # Auth, validation, etc.
```

## Key Features

### UsersMicroService
- User registration and authentication
- JWT-based authentication
- Role-based access control (Customer, Agent, Admin)
- User profile management

### TicketsMicroService
- Ticket CRUD operations
- Ticket assignment to agents
- Status management (Open, InProgress, Resolved, Closed, Canceled)
- Priority levels (Low, Medium, High, Critical)
- File attachments with Cloudinary integration

### AuditLogsMicroService
- Audit trail for all entity changes
- Query logs by entity type and record ID
- Admin/Agent access only

### NotificationsMicroService
- User notifications
- Mark as read functionality
- Notification history

## Development

### Build for Production

```bash
npm run build
npm start
```

### TypeScript Configuration

Each service uses the same TypeScript configuration with:
- Experimental decorators enabled (for TypeORM)
- Strict mode enabled
- Source maps for debugging

## Technologies Used

- **Node.js** - Runtime environment
- **TypeScript** - Type-safe JavaScript
- **Express** - Web framework
- **TypeORM** - ORM for database operations
- **PostgreSQL** - Relational database
- **JWT** - Authentication
- **Swagger** - API documentation
- **Cloudinary** - File storage (TicketsMicroService)
- **Multer** - File upload handling


[DeepWiki moraisLuismNet/TicketingMicroServicesApiNode](https://deepwiki.com/moraisLuismNet/TicketingMicroServicesApiNode)
