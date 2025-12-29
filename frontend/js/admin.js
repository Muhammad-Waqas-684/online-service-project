document.addEventListener('DOMContentLoaded', () => {
    // Auth Check
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = '../login.html';
        return;
    }

    // Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.href = '../index.html';
    });

    // Initial Load
    renderBookings();
    renderStats();
    renderServices();

    // Tab Logic
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab === 'bookings' ? 'manage-bookings' : 'manage-services').classList.add('active');
        });
    });

    // Render Bookings
    async function renderBookings() {
        const tbody = document.getElementById('admin-bookings-body');
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Loading...</td></tr>';

        try {
            const res = await fetch('http://localhost:5000/api/bookings/admin');
            if (res.ok) {
                const bookings = await res.json();
                if (bookings.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No bookings found.</td></tr>';
                    return;
                }

                tbody.innerHTML = bookings.map(b => `
                    <tr>
                        <td>
                            <strong>${b.customer_name || 'Guest'}</strong><br>
                            <span class="text-muted" style="font-size: 0.85rem;">${b.user_email}</span>
                        </td>
                        <td>
                            ${b.service_name}<br>
                            <a href="tel:${b.customer_contact}" style="color: var(--primary); text-decoration: none; font-weight: bold;">
                                📞 ${b.customer_contact || 'No Contact'}
                            </a>
                        </td>
                        <td>
                            <div style="font-size: 0.9rem;">${b.booking_date}</div>
                            <div class="text-muted" style="font-size: 0.8rem; max-width: 150px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${b.work_issue}">
                                ${b.work_issue || '-'}
                            </div>
                        </td>
                        <td><span class="badge badge-${b.status.toLowerCase()}">${b.status}</span></td>
                        <td>
                            ${b.status === 'Pending' ? `
                                <button class="btn btn-primary" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="updateStatus(${b.id}, 'Approved')">Approve</button>
                            ` : ''}
                            ${b.status === 'Approved' ? `
                                <button class="btn btn-outline" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="updateStatus(${b.id}, 'Completed')">Complete</button>
                            ` : ''}
                        </td>
                    </tr>
                `).join('');

                // Update stats based on these bookings
                updateStatsUI(bookings);

            } else {
                tbody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Failed to load bookings.</td></tr>';
            }
        } catch (e) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Connection error.</td></tr>';
        }
    }

    // Render Stats (called from renderBookings mostly)
    function renderStats() {
        // Placeholder, real stats come from bookings fetch
    }

    function updateStatsUI(bookings) {
        document.getElementById('total-bookings').textContent = bookings.length;
        document.getElementById('pending-bookings').textContent = bookings.filter(b => b.status === 'Pending').length;
        document.getElementById('completed-bookings').textContent = bookings.filter(b => b.status === 'Completed').length;
        // Mock revenue (e.g. $50 per completed booking)
        document.getElementById('total-revenue').innerText = '$' + (bookings.filter(b => b.status === 'Completed').length * 50);
    }

    // Expose updateStatus to window for onclick
    window.updateStatus = async (id, newStatus) => {
        try {
            const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) {
                renderBookings(); // Reload to see changes
            } else {
                alert('Failed to update status');
            }
        } catch (e) { console.error(e); alert('Error updating status'); }
    };

    // Services Management
    async function renderServices() {
        const list = document.getElementById('admin-services-list');
        list.innerHTML = '<p class="text-muted">Loading services...</p>';
        try {
            const res = await fetch('http://localhost:5000/api/services');
            if (res.ok) {
                const services = await res.json();
                list.innerHTML = services.map(s => `
                    <div class="card" style="position: relative;">
                        <h3>${s.title}</h3>
                        <p class="text-muted">${s.description}</p>
                        <p style="font-weight: bold; margin-top: 0.5rem;">${s.price}</p>
                        <button class="btn btn-danger" 
                            style="padding: 0.25rem 0.6rem; font-size: 0.75rem; position: absolute; top: 1rem; right: 1rem;" 
                            onclick="deleteService(${s.id})">
                            Delete
                        </button>
                    </div>
                `).join('');
            }
        } catch (e) {
            list.innerHTML = '<p class="text-danger">Failed to load services</p>';
        }
    }

    window.deleteService = async (id) => {
        if (!confirm('Are you sure you want to delete this service?')) return;
        try {
            const res = await fetch(`http://localhost:5000/api/services/${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                renderServices(); // Refresh list
            } else {
                alert('Failed to delete service. Ensure backend is running.');
            }
        } catch (e) {
            console.error(e);
            alert('Error deleting service');
        }
    };

    // Add Service Modal
    const modal = document.getElementById('service-modal');
    document.getElementById('add-service-btn').addEventListener('click', () => {
        modal.classList.add('show');
    });
    document.querySelector('.close-modal').addEventListener('click', () => {
        modal.classList.remove('show');
    });

    document.getElementById('add-service-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('service-title').value;
        const desc = document.getElementById('service-desc').value;
        const price = document.getElementById('service-price').value;
        const city = document.getElementById('service-city').value;
        const provider_name = document.getElementById('service-provider').value;
        const work_type = document.getElementById('service-work-type').value;
        const contact_number = document.getElementById('service-contact').value;
        const experience = document.getElementById('service-experience').value;

        // Auto-generate icon based on title
        function getIconForTitle(t) {
            t = t.toLowerCase();
            if (t.includes('electric')) return '⚡';
            if (t.includes('plumb')) return '🔧';
            if (t.includes('clean') || t.includes('maid')) return '🧹';
            if (t.includes('ac') || t.includes('cool') || t.includes('conditioner')) return '❄️';
            if (t.includes('paint')) return '🎨';
            if (t.includes('carpent') || t.includes('wood')) return '🪚';
            if (t.includes('garden') || t.includes('lawn')) return '🌿';
            if (t.includes('mov') || t.includes('shift')) return '🚚';
            if (t.includes('mechanic') || t.includes('repair')) return '🔩';
            return '🛠️'; // Default
        }

        const icon = getIconForTitle(title);

        try {
            const res = await fetch('http://localhost:5000/api/services', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title, description: desc, price, icon,
                    city, provider_name, work_type, contact_number, experience
                })
            });

            if (res.ok) {
                alert('Service Added!');
                modal.classList.remove('show');
                renderServices();
            } else {
                alert('Failed to add service');
            }
        } catch (e) { console.error(e); alert('Error adding service'); }
    });

});
