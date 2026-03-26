# React Frontend - JWT Login System

This is the frontend application for the JWT Login System built with React and Vite.

## Project Structure

```
src/
├── api/
│   └── authApi.js          # API calls and axios configuration
├── components/
│   └── ProtectedRoute.jsx  # Route protection component
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Login.css           # Login page styles
│   ├── AdminDashboard.jsx  # Admin dashboard
│   ├── UserDashboard.jsx   # User dashboard
│   └── Dashboard.css       # Dashboard styles
├── App.jsx                 # Main app with routing
├── App.css                 # Global app styles
├── index.css               # Base styles
└── main.tsx                # Entry point
```

## Features

- **Login Page**: Clean, centered login form with email and password inputs
- **JWT Authentication**: Token stored in localStorage
- **Role-based Routing**: 
  - Admin users → Admin Dashboard
  - Regular users → User Dashboard
- **Protected Routes**: Redirects to login if not authenticated
- **Error Handling**: Displays error messages for failed login attempts
- **Responsive Design**: Works on desktop and mobile

## Running the Frontend

The frontend files are in the root `src/` directory. To run:

```bash
npm install
npm run dev
```

The app will run on http://localhost:5173

## API Configuration

The frontend connects to the Spring Boot backend at `http://localhost:8080`.

To change the API URL, update the `API_BASE_URL` in `src/api/authApi.js`.

## Authentication Flow

1. User enters email and password on Login page
2. Frontend sends POST request to `/api/auth/login`
3. Backend validates credentials and returns JWT token + role
4. Frontend stores token and role in localStorage
5. User is redirected to appropriate dashboard based on role
6. All subsequent API calls include the JWT token in Authorization header

## Demo Credentials

| Email | Password | Role |
|-------|----------|------|
| admin@gmail.com | admin123 | ADMIN |
| user@gmail.com | user123 | USER |
