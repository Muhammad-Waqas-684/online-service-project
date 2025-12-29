import sqlite3
import os
from config import Config

def get_db_connection():
    try:
        # Construct absolute path to ensure DB is created in backend folder
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        db_path = os.path.join(base_dir, Config.DB_NAME)
        
        conn = sqlite3.connect(db_path)
        conn.row_factory = sqlite3.Row # Allows accessing columns by name
        return conn
    except sqlite3.Error as err:
        print(f"Error: {err}")
        return None
