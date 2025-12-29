import mysql.connector
from config import Config
import sys

def check_connection():
    print("Attempting to connect to MySQL...")
    print(f"Host: {Config.DB_HOST}")
    print(f"User: {Config.DB_USER}")
    # print(f"Password: {Config.DB_PASSWORD}") # Don't print password for security
    
    try:
        conn = mysql.connector.connect(
            host=Config.DB_HOST,
            user=Config.DB_USER,
            password=Config.DB_PASSWORD
        )
        print("SUCCESS: Connected to MySQL Server!")
        
        cursor = conn.cursor()
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS {Config.DB_NAME}")
        print(f"SUCCESS: Database '{Config.DB_NAME}' checked/created.")
        
        conn.database = Config.DB_NAME
        print(f"SUCCESS: Connected to database '{Config.DB_NAME}'.")
        
        cursor.close()
        conn.close()
        return True
    except mysql.connector.Error as err:
        print("\nCONNECTION FAILED!")
        print(f"Error Code: {err.errno}")
        print(f"Message: {err.msg}")
        
        if err.errno == 2003:
             print("\nSuggestion: Your MySQL Server is NOT running or not listening on port 3306.")
             print("- If using XAMPP: Open XAMPP Control Panel and click 'Start' next to MySQL.")
             print("- If using Windows Services: Press Win+R, type 'services.msc', find 'MySQL', and Start it.")
        elif err.errno == 1045:
             print("\nSuggestion: Authentication failed. Check your username and password in 'backend/config.py'.")
             print("- Default XAMPP password is often empty (make DB_PASSWORD = '').")
        
        return False

if __name__ == "__main__":
    check_connection()
