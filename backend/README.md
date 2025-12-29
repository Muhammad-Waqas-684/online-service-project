# Online Services System - Backend

This is the backend for the Online Services System, built with Flask and MySQL.

## Prerequisites

- Python 3.8+
- MySQL Server

## Setup Instructions

1.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

2.  **Database Setup:**
    - Make sure your MySQL server is running.
    - Create the database and tables using the `schema.sql` file.
    - You can run this in your MySQL client:
      ```sql
      source schema.sql
      ```

3.  **Configuration:**
    - Open `config.py` and update the `DB_PASSWORD` (and `DB_USER` / `DB_HOST` if necessary) to match your local MySQL setup.

4.  **Run the Server:**
    ```bash
    python app.py
    ```
    The server will start at `http://localhost:5000`.

## API Endpoints

### Auth
- `POST /api/auth/register`: Register new user.
- `POST /api/auth/login`: Login user.

### Services
- `GET /api/services`: Get all services.
- `POST /api/services`: Add new service (Admin).
- `PUT /api/services/<id>`: Update service (Admin).

### Bookings
- `POST /api/bookings`: Create booking.
- `GET /api/bookings/user/<id>`: Get bookings for a specific user.
- `GET /api/bookings/admin`: Get all bookings (Admin).
- `PUT /api/bookings/<id>`: Update booking status (Admin).
