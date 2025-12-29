from models.db import get_db_connection

def create_booking(user_id, service_id, date, notes, customer_name, customer_contact, customer_email, work_issue):
    conn = get_db_connection()
    if not conn:
        return None
    cursor = conn.cursor()
    try:
        cursor.execute(
            """INSERT INTO bookings 
            (user_id, service_id, booking_date, notes, customer_name, customer_contact, customer_email, work_issue) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
            (user_id, service_id, date, notes, customer_name, customer_contact, customer_email, work_issue)
        )
        conn.commit()
        return cursor.lastrowid
    except Exception as e:
        print(e)
        return None
    finally:
        cursor.close()
        conn.close()

def get_bookings_by_user(user_id):
    conn = get_db_connection()
    if not conn:
        return []
    cursor = conn.cursor() # Row factory is on
    # Join with services to get service name
    query = """
        SELECT b.id, b.booking_date, b.status, b.notes, s.title as service_name, s.price 
        FROM bookings b
        JOIN services s ON b.service_id = s.id
        WHERE b.user_id = ?
    """
    cursor.execute(query, (user_id,))
    bookings = cursor.fetchall()
    bookings_list = [dict(row) for row in bookings]
    cursor.close()
    conn.close()
    return bookings_list

def get_all_bookings():
    conn = get_db_connection()
    if not conn:
        return []
    cursor = conn.cursor()
    # Admin needs user details too
    query = """
        SELECT b.id, b.booking_date, b.status, b.notes, b.customer_name, b.customer_contact, b.customer_email, b.work_issue,
        s.title as service_name, u.email as user_email
        FROM bookings b
        JOIN services s ON b.service_id = s.id
        JOIN users u ON b.user_id = u.id
    """
    cursor.execute(query)
    bookings = cursor.fetchall()
    bookings_list = [dict(row) for row in bookings]
    cursor.close()
    conn.close()
    return bookings_list

def update_booking_status(booking_id, status):
    conn = get_db_connection()
    if not conn:
        return False
    cursor = conn.cursor()
    try:
        cursor.execute("UPDATE bookings SET status=? WHERE id=?", (status, booking_id))
        conn.commit()
        return True
    except Exception as e:
        print(e)
        return False
    finally:
        cursor.close()
        conn.close()
