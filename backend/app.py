from flask import Flask, jsonify
from flask_cors import CORS
from config import Config
from routes.auth_routes import auth_bp
from routes.service_routes import service_bp
from routes.booking_routes import booking_bp

app = Flask(__name__)
app.config.from_object(Config)

# Enable CORS for frontend communication
CORS(app)

# Allow both /path and /path/ URLs to work without 308 Redirects (Fixes CORS preflight issues)
app.url_map.strict_slashes = False

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(service_bp, url_prefix='/api/services')
app.register_blueprint(booking_bp, url_prefix='/api/bookings')

@app.route('/')
def index():
    return jsonify({"message": "Online Services Backend is running!"})

if __name__ == '__main__':
    app.run(debug=True)
