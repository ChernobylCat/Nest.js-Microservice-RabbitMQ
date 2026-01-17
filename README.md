# Microservice Order System

A microservices-based order system demonstrating asynchronous communication with RabbitMQ and PostgreSQL.

## Services
- **Order Service**: Create orders.
- **Inventory Service**: Manage stock.
- **Notification Service**: Send notifications.

## Tech Stack
- NestJS (Node.js)
- RabbitMQ
- PostgreSQL
- Docker

## Getting Started

1. **Run with Docker:**
   ```bash
   docker compose up --build
   ```

2. **Access:**
   - Order API: `http://localhost:3000`
   - RabbitMQ UI: `http://localhost:15672` (admin/admin)
