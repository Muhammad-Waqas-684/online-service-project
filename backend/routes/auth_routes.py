from flask import Blueprint, request, jsonify
from models.user_model import create_user, verify_user, find_user_by_email

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    fullname = data.get('fullname')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'user')

    if not all([fullname, email, password]):
        return jsonify({"message": "Missing fields"}), 400

    if find_user_by_email(email):
        return jsonify({"message": "User already exists"}), 409

    user_id = create_user(fullname, email, password, role)
    if user_id:
        return jsonify({"message": "User registered successfully", "id": user_id}), 201
    return jsonify({"message": "Registration failed"}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = verify_user(email, password)
    if user:
        # In a real app, return a JWT token here.
        return jsonify({
            "message": "Login successful",
            "user": {
                "id": user['id'],
                "fullname": user['fullname'],
                "email": user['email'],
                "role": user['role']
            }
        }), 200
    
    return jsonify({"message": "Invalid credentials"}), 401
