from models.db import get_db_connection

def get_all_services():
    conn = get_db_connection()
    if not conn:
        return []
    cursor = conn.cursor() # Row factory in db.py handles dict conversion
    cursor.execute("SELECT * FROM services")
    services = [dict(row) for row in cursor.fetchall()]
    cursor.close()
    conn.close()
    return services

def delete_service(service_id):
    conn = get_db_connection()
    if not conn:
        return False
    cursor = conn.cursor()
    try:
        cursor.execute("DELETE FROM services WHERE id=?", (service_id,))
        conn.commit()
        return True
    except Exception as e:
        print(f"Error deleting service: {e}")
        return False
    finally:
        cursor.close()
        conn.close()

def add_service(title, description, price, icon=None, city='All', provider_name='', work_type='', contact_number='', experience=''):
    conn = get_db_connection()
    if not conn:
        return None
    cursor = conn.cursor()
    try:
        cursor.execute(
            """INSERT INTO services 
            (title, description, price, icon, city, provider_name, work_type, contact_number, experience) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (title, description, price, icon, city, provider_name, work_type, contact_number, experience)
        )
        conn.commit()
        return cursor.lastrowid
    except Exception as e:
        print(f"Error adding service: {e}")
        return None
    finally:
        cursor.close()
        conn.close()

def update_service(service_id, title, description, price, icon=None):
    conn = get_db_connection()
    if not conn:
        return False
    cursor = conn.cursor()
    try:
        cursor.execute(
            "UPDATE services SET title=?, description=?, price=? WHERE id=?",
            (title, description, price, service_id)
        )
        conn.commit()
        return True
    except Exception as e:
        print(e)
        return False
    finally:
        cursor.close()
        conn.close()
