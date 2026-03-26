hi# Spring Boot JWT Authentication Backend

## Prerequisites
- Java 21
- Maven 3.8+
- MySQL Database (Aiven Cloud)

## Project Structure
```
backend/
├── src/main/java/com/auth/
│   ├── controller/
│   │   └── AuthController.java
│   ├── service/
│   │   └── AuthService.java
│   ├── repository/
│   │   └── UserRepository.java
│   ├── model/
│   │   ├── User.java
│   │   ├── Role.java
│   │   └── dto/
│   │       ├── LoginRequest.java
│   │       ├── RegisterRequest.java
│   │       ├── AuthResponse.java
│   │       ├── UserResponse.java
│   │       └── ErrorResponse.java
│   ├── config/
│   │   ├── DataInitializer.java
│   │   └── GlobalExceptionHandler.java
│   ├── security/
│   │   ├── SecurityConfig.java
│   │   └── UserDetailsServiceImpl.java
│   ├── jwt/
│   │   ├── JwtService.java
│   │   └── JwtAuthenticationFilter.java
│   └── LoginSystemApplication.java
└── src/main/resources/
    ├── application.properties
    └── schema.sql
```

## Running the Application

1. Navigate to backend directory:
```bash
cd backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The server will start on http://localhost:8080

## API Endpoints

### POST /api/auth/login
Login with email and password.

**Request:**
```json
{
  "email": "admin@gmail.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "token": "JWT_TOKEN",
  "role": "ADMIN",
  "message": "Login successful"
}
```

### POST /api/auth/register
Register a new user.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### GET /api/auth/me
Get current authenticated user details.

**Headers:**
```
Authorization: Bearer JWT_TOKEN
```

**Response:**
```json
{
  "id": 1,
  "name": "Admin User",
  "email": "admin@gmail.com",
  "role": "ADMIN",
  "createdAt": "2024-01-01T00:00:00"
}
```

## Default Users

The application automatically creates these users on startup:

| Email | Password | Role |
|-------|----------|------|
| admin@gmail.com | admin123 | ADMIN |
| user@gmail.com | user123 | USER |

## Database Configuration

The application is configured to use Aiven MySQL Cloud Database. Connection details are in `application.properties`.
