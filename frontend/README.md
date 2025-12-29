# Online Services Management System - Frontend

This is the frontend implementation for the Online Services Management System. It allows users to book home services (Electrician, Plumber, etc.) and admins to manage bookings and services.

## Folder Structure

```
frontend/
│
├── index.html                 # Home page showing services
├── register.html              # User registration page
├── login.html                 # User login page
│
├── user/
│   └── dashboard.html         # User dashboard (Book services, view history)
│
├── admin/
│   └── dashboard.html         # Admin dashboard (Manage bookings, add services)
│
├── css/
│   ├── style.css              # Common styling (Design System)
│   ├── auth.css               # Login & register styles
│   ├── user.css               # User dashboard styles
│   └── admin.css              # Admin dashboard styles
│
├── js/
│   ├── main.js                # Home page JavaScript
│   ├── auth.js                # Authentication logic (Mock backend)
│   ├── user.js                # User dashboard logic
│   └── admin.js               # Admin dashboard logic
│
└── assets/                    # Images and Icons
```

## Features

- **Responsive Design**: Works on mobile and desktop.
- **Modern UI**: Uses glassmorphism, gradients, and smooth transitions.
- **Mock Backend**: Uses `localStorage` to simulate a database for Users, Services, and Bookings.
- **Role-Based Access**: Separate flows for Users and Admins.

## How to Run

1. Open `frontend/index.html` in your browser.
2. **User Flow**:
   - Register a new account (Select 'Customer').
   - Login.
   - Go to 'Book Services' tab.
   - Book a service.
   - View it in 'My Bookings'.
3. **Admin Flow**:
   - Register a new account (Select 'Admin') OR use default credentials (admin@admin.com / admin).
   - Go to Admin Dashboard.
   - View pending bookings.
   - Approve or Complete bookings.
   - Add new services in the 'Manage Services' tab.

## Technologies

- HTML5
- CSS3 (Vanilla, Custom Properties)
- JavaScript (ES6+)
