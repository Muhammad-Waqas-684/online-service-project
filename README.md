# Online Services Booking System

A full-stack web application for booking home services (like plumbing, electrical work, cleaning, etc.). This project features a responsive frontend and a RESTful Flask backend.

## 🚀 Features

- **User Portal**:
  - Secure Registration & Login
  - Browse available services by category
  - Book services with real-time status updates
  - View booking history

- **Admin Dashboard**:
  - Manage incoming service requests (Approve/Reject)
  - Add, edit, or remove services
  - View all system bookings

- **Technical Highlights**:
  - **Start-of-the-art Design**: Glassmorphism UI, responsive layout, and smooth animations.
  - **REST API**: robust backend architecture separating concerns.
  - **Database**: efficient data management with SQLite.

## 🛠️ Tech Stack

### Frontend
- **HTML5 & CSS3**: Custom responsive design with CSS variables.
- **JavaScript (ES6+)**: Dynamic DOM manipulation and `fetch` API for backend communication.

### Backend
- **Python 3.8+**: Core language.
- **Flask**: Micro-web framework for the REST API.
- **SQLite**: Lightweight database for storing user and booking data.

## 📦 Project Structure

```
Online Services Project/
├── backend/            # Flask API, Database models, and logic
│   ├── app.py          # Application entry point
│   ├── models/         # Database models
│   ├── routes/         # API endpoints
│   └── ...
├── frontend/           # Static files (HTML, CSS, JS)
│   ├── index.html      # Landing page
│   ├── user/           # User dashboard
│   ├── admin/          # Admin dashboard
│   └── ...
└── README.md           # Project documentation
```

## 🏁 Getting Started

Follow these instructions to get the project up and running on your local machine.

### 1. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```

2.  (Optional) Create and activate a virtual environment:
    ```bash
    python -m venv .venv
    # Windows
    .venv\Scripts\activate
    # Mac/Linux
    source .venv/bin/activate
    ```

3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```

4.  Initialize the database:
    ```bash
    python init_db.py
    ```

5.  Run the server:
    ```bash
    python app.py
    ```
    The backend will start running at `http://localhost:5000`.

### 2. Frontend Setup

1.  Open the `frontend` folder.
2.  You can simply double-click `index.html` to open it in your browser.
    *Note: For the best experience and to avoid CORS issues locally, it is recommended to use a live server (like VS Code Live Server extension).*

## 🔑 Default Credentials

To access the **Admin Dashboard** immediately:
- **Email**: `admin@admin.com`
- **Password**: `admin`

## 🔗 detailed Documentation

For more specific details, please refer to the internal documentation:
- [Backend Documentation](./backend/README.md)
- [Frontend Documentation](./frontend/README.md)
