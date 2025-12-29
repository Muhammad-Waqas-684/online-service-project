import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev_secret_key_123'
    # DB_HOST = 'localhost' # Not used for SQLite
    # DB_USER = 'root'
    # DB_PASSWORD = 'password' 
    DB_NAME = 'online_services.db' # SQLite file name
