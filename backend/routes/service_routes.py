from flask import Blueprint, request, jsonify
from models.service_model import get_all_services, add_service, update_service, delete_service

service_bp = Blueprint('services', __name__)

@service_bp.route('', methods=['GET'])
def get_services():
    services = get_all_services()
    # Convert datetime objects to string if any (though services table has created_at, usually not returned or handled)
    # The models return dicts, which jsonify handles well usually unless they contain non-serializable types.
    return jsonify(services), 200

@service_bp.route('', methods=['POST'])
def create_service():
    # Ideally check for Admin role here
    data = request.get_json()
    title = data.get('title')
    description = data.get('description')
    price = data.get('price')
    icon = data.get('icon', '')
    city = data.get('city', 'All')
    provider_name = data.get('provider_name', '')
    work_type = data.get('work_type', '')
    contact_number = data.get('contact_number', '')
    experience = data.get('experience', '')

    if not all([title, price]):
        return jsonify({"message": "Missing required fields"}), 400

    service_id = add_service(title, description, price, icon, city, provider_name, work_type, contact_number, experience)
    if service_id:
        return jsonify({"message": "Service added", "id": service_id}), 201
    return jsonify({"message": "Failed to add service"}), 500

@service_bp.route('/<int:service_id>', methods=['DELETE'])
def delete_service_route(service_id):
    if delete_service(service_id):
        return jsonify({"message": "Service deleted"}), 200
    return jsonify({"message": "Failed to delete service"}), 500

@service_bp.route('/<int:service_id>', methods=['PUT'])
def update_service_route(service_id):
    data = request.get_json()
    title = data.get('title')
    description = data.get('description')
    price = data.get('price')
    
    if update_service(service_id, title, description, price):
        return jsonify({"message": "Service updated"}), 200
    return jsonify({"message": "Update failed"}), 500
