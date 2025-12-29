from models.db import get_db_connection
from werkzeug.security import generate_password_hash, check_password_hash

def create_user(fullname, email, password, role='user'):
    conn = get_db_connection()
    if not conn:
        return None
    cursor = conn.cursor()
    hashed_pw = generate_password_hash(password)
    try:
        cursor.execute(
            "INSERT INTO users (fullname, email, password, role) VALUES (?, ?, ?, ?)",
            (fullname, email, hashed_pw, role)
        )
        conn.commit()
        return cursor.lastrowid
    except Exception as e:
        print(e)
        return None
    finally:
        cursor.close()
        conn.close()

def find_user_by_email(email):
    conn = get_db_connection()
    if not conn:
        return None
    cursor = conn.cursor() # Row factory handles dict-like access
    cursor.execute("SELECT * FROM users WHERE email = ?", (email,))
    user = cursor.fetchone() # Returns a Row object, behaves like dict
    cursor.close()
    conn.close()
    return user

def verify_user(email, password):
    user = find_user_by_email(email)
    if user and check_password_hash(user['password'], password):
        return user
    return None
