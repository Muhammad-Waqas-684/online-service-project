document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'user') {
        window.location.href = '../login.html';
        return;
    }

    document.getElementById('user-name').textContent = `Welcome, ${currentUser.fullname || 'User'}`;

    // Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.href = '../index.html';
    });

    // Mock Services (Shared with main.js) - Removed mock logic

    let services = [];

    // Render Services (Fetch from API)
    async function loadServices() {
        try {
            const res = await fetch('http://localhost:5000/api/services');
            if (res.ok) {
                services = await res.json();
                renderServicesList();
            }
        } catch (e) { console.error('Error fetching services:', e); }
    }

    function renderServicesList() {
        const servicesList = document.getElementById('services-list');
        servicesList.innerHTML = services.map(service => `
            <div class="card">
                <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${service.icon || '🛠️'}</div>
                <h3>${service.title}</h3>
                <p class="text-muted" style="margin-bottom: 0.5rem;">Starting at ${service.price}</p>
                <button class="btn btn-outline book-btn" data-id="${service.id}" style="width: 100%;">Book Now</button>
            </div>
        `).join('');

        // Re-attach listeners since we just rewrote the DOM
        attachBookingListeners();
    }

    // Initial Load
    loadServices();

    // Tab Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab === 'book' ? 'book-services' : 'booking-history').classList.add('active');

            if (tab.dataset.tab === 'history') loadBookings();
        });
    });

    // Modal Logic
    const modal = document.getElementById('booking-modal');
    const closeModal = document.querySelector('.close-modal');
    let selectedService = null;

    function attachBookingListeners() {
        document.querySelectorAll('.book-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const serviceId = parseInt(e.target.dataset.id);
                selectedService = services.find(s => s.id === serviceId);

                document.getElementById('modal-service-title').textContent = `Book ${selectedService.title}`;

                // Show Detailed Info
                const detailsContainer = document.getElementById('modal-service-details');
                detailsContainer.innerHTML = `
                    <div style="margin-bottom: 0.5rem; color: var(--primary); font-weight: bold; font-size: 1.1rem;">
                        ${selectedService.provider_name || 'Service Provider'}
                    </div>
                    <div class="grid grid-cols-2" style="gap: 0.5rem;">
                        <div><strong>Price:</strong> Rs. ${selectedService.price}/hr</div>
                        <div><strong>Shift:</strong> ${selectedService.work_type || 'Full Time'}</div>
                        <div><strong>Experience:</strong> ${selectedService.experience || 'N/A'}</div>
                        <div><strong>Contact:</strong> ${selectedService.contact_number || 'N/A'}</div>
                        <div style="grid-column: span 2;"><strong>Location:</strong> ${selectedService.city || 'All'}</div>
                    </div>
                    <div style="margin-top: 0.5rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 0.5rem; color: var(--text-muted);">
                        ${selectedService.description}
                    </div>
                `;

                modal.classList.add('show');
            });
        });
    }

    closeModal.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    // Handle Booking Submission
    document.getElementById('booking-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const date = document.getElementById('booking-date').value;
        const notes = document.getElementById('booking-notes').value;

        const customer_name = document.getElementById('booking-name').value;
        const customer_contact = document.getElementById('booking-contact').value;
        const customer_email = document.getElementById('booking-email').value;

        if (selectedService && date && customer_name && customer_contact) {
            try {
                const res = await fetch('http://localhost:5000/api/bookings/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        user_id: currentUser.id,
                        service_id: selectedService.id,
                        date: date,
                        notes: notes,
                        work_issue: notes, // Use notes as work issue
                        customer_name,
                        customer_contact,
                        customer_email
                    })
                });

                const data = await res.json();
                if (res.ok) {
                    alert('Booking Confirmed!');
                    modal.classList.remove('show');
                    // Switch to history tab
                    document.querySelector('[data-tab="history"]').click();
                } else {
                    alert(data.message || 'Booking failed');
                }
            } catch (e) {
                console.error(e);
                alert('Connection error');
            }
        }
    });

    // Load Bookings
    async function loadBookings() {
        const tbody = document.getElementById('bookings-table-body');
        tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted">Loading...</td></tr>';

        try {
            const res = await fetch(`http://localhost:5000/api/bookings/user/${currentUser.id}`);
            if (res.ok) {
                const bookings = await res.json();
                if (bookings.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted">No bookings found.</td></tr>';
                    return;
                }

                tbody.innerHTML = bookings.map(b => `
                    <tr>
                        <td>${b.service_name}</td>
                        <td>${b.booking_date}</td>
                        <td><span class="badge badge-${b.status.toLowerCase()}">${b.status}</span></td>
                    </tr>
                `).join('');
            } else {
                tbody.innerHTML = '<tr><td colspan="3" class="text-center text-danger">Failed to load bookings.</td></tr>';
            }
        } catch (e) {
            console.error(e);
            tbody.innerHTML = '<tr><td colspan="3" class="text-center text-danger">Connection error.</td></tr>';
        }
    }
});
