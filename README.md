# Full-Stack JWT Login System

A complete authentication system with Spring Boot backend and React frontend featuring JWT authentication and role-based access control.

## Project Structure

```
├── backend/                    # Spring Boot Backend
│   ├── src/main/java/com/auth/
│   │   ├── controller/         # REST Controllers
│   │   ├── service/            # Business Logic
│   │   ├── repository/         # Data Access
│   │   ├── model/              # Entities & DTOs
│   │   ├── config/             # Configuration
│   │   ├── security/           # Security Config
│   │   └── jwt/                # JWT Utilities
│   └── src/main/resources/
│       └── application.properties
│
├── src/                        # React Frontend
│   ├── api/                    # API Services
│   ├── components/             # Reusable Components
│   ├── pages/                  # Page Components
│   └── App.jsx                 # Main App
│
└── README.md
```

## Tech Stack

### Backend
- **Java 21**
- **Spring Boot 3.2.0**
- **Spring Security**
- **Spring Data JPA**
- **MySQL (Aiven Cloud)**
- **JWT (jjwt 0.12.3)**
- **Lombok**
- **BCrypt Password Encoding**

### Frontend
- **React 18**
- **React Router DOM**
- **Axios**
- **Plain CSS (No Tailwind)**

## Features

✅ JWT-based Authentication  
✅ Role-based Access Control (ADMIN / USER)  
✅ BCrypt Password Encryption  
✅ Protected Routes  
✅ Automatic Token Refresh Handling  
✅ Responsive UI  
✅ Clean Professional Design  

## Quick Start

### 1. Start Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will start on http://localhost:8080

### 2. Start Frontend

```bash
npm install
npm run dev
```

Frontend will start on http://localhost:5173

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/auth/login | User login | No |
| POST | /api/auth/register | User registration | No |
| GET | /api/auth/me | Get current user | Yes |

### Login Request
```json
POST /api/auth/login
{
  "email": "admin@gmail.com",
  "password": "admin123"
}
```

### Login Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "role": "ADMIN",
  "message": "Login successful"
}
```

## Default Users

| Email | Password | Role |
|-------|----------|------|
| admin@gmail.com | admin123 | ADMIN |
| user@gmail.com | user123 | USER |

Users are automatically created when the backend starts.

## Database Configuration

The application uses **Aiven MySQL Cloud Database**:

```properties
spring.datasource.url=jdbc:mysql://mysql-3ad9c4fb-yashbala9688-f5b9.a.aivencloud.com:22729/defaultdb?useSSL=true&requireSSL=true
spring.datasource.username=avnadmin
spring.datasource.password=AVNS_Zz_QfOlJlhVW5kFF8BX
```

## Authentication Flow

```
1. User enters credentials → Login Page
2. POST /api/auth/login → Backend validates
3. Backend returns JWT token + role
4. Frontend stores token in localStorage
5. User redirected to dashboard based on role
6. All API calls include: Authorization: Bearer <token>
7. Backend validates token on each request
```

## Frontend Routes

| Route | Component | Access |
|-------|-----------|--------|
| / | Login | Public |
| /admin | AdminDashboard | ADMIN only |
| /user | UserDashboard | USER only |

## Security Features

- **JWT Token**: 24-hour expiration
- **BCrypt**: Password hashing
- **CORS**: Configured for localhost:5173
- **Stateless**: No server-side sessions
- **Role-based**: ADMIN and USER roles
