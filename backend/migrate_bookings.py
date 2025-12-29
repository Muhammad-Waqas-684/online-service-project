import sqlite3
import os
from config import Config

def migrate_bookings():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    db_path = os.path.join(base_dir, Config.DB_NAME)

    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    try:
        # Add new columns if they don't exist
        columns = [
            ("customer_name", "TEXT"),
            ("customer_contact", "TEXT"),
            ("customer_email", "TEXT"),
            ("work_issue", "TEXT") # We might use this instead of notes, or alias it. Let's add it.
        ]

        cursor.execute("PRAGMA table_info(bookings)")
        existing_cols = [col[1] for col in cursor.fetchall()]

        for col_name, col_type in columns:
            if col_name not in existing_cols:
                print(f"Adding column {col_name} to bookings table...")
                cursor.execute(f"ALTER TABLE bookings ADD COLUMN {col_name} {col_type}")
            else:
                print(f"Column {col_name} already exists.")

        conn.commit()
        print("Migration completed successfully.")

    except Exception as e:
        print(f"Migration failed: {e}")

    finally:
        conn.close()

if __name__ == "__main__":
    migrate_bookings()
