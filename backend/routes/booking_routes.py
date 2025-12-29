from flask import Blueprint, request, jsonify
from models.booking_model import create_booking, get_bookings_by_user, get_all_bookings, update_booking_status
from datetime import date

booking_bp = Blueprint('bookings', __name__)

@booking_bp.route('', methods=['POST'])
def book_service():
    data = request.get_json()
    user_id = data.get('user_id')
    service_id = data.get('service_id')
    booking_date = data.get('date')
    notes = data.get('notes', '')
    customer_name = data.get('customer_name', '')
    customer_contact = data.get('customer_contact', '')
    customer_email = data.get('customer_email', '')
    work_issue = data.get('work_issue', '')

    if not all([user_id, service_id, booking_date, customer_name, customer_contact]):
        return jsonify({"message": "Missing required fields (Name or Contact)"}), 400

    booking_id = create_booking(user_id, service_id, booking_date, notes, customer_name, customer_contact, customer_email, work_issue)
    if booking_id:
        return jsonify({"message": "Booking successful", "id": booking_id}), 201
    return jsonify({"message": "Booking failed"}), 500

@booking_bp.route('/user/<int:user_id>', methods=['GET'])
def get_user_bookings(user_id):
    bookings = get_bookings_by_user(user_id)
    # Convert dates to string
    for b in bookings:
        if 'booking_date' in b and b['booking_date']:
            b['booking_date'] = str(b['booking_date'])
    return jsonify(bookings), 200

@booking_bp.route('/admin', methods=['GET'])
def get_all_bookings_route():
    bookings = get_all_bookings()
    for b in bookings:
        if 'booking_date' in b and b['booking_date']:
            b['booking_date'] = str(b['booking_date'])
    return jsonify(bookings), 200

@booking_bp.route('/<int:booking_id>', methods=['PUT'])
def update_status(booking_id):
    data = request.get_json()
    status = data.get('status')
    
    if status not in ['Pending', 'Approved', 'Completed']:
        return jsonify({"message": "Invalid status"}), 400

    if update_booking_status(booking_id, status):
        return jsonify({"message": "Status updated"}), 200
    return jsonify({"message": "Update failed"}), 500
