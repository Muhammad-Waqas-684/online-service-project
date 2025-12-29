document.addEventListener('DOMContentLoaded', () => {
    const servicesContainer = document.getElementById('services-container');

    // Function to render services
    async function renderServices() {
        if (!servicesContainer) return;

        servicesContainer.innerHTML = `
             <div class="card flex-center" style="grid-column: 1 / -1;">
                <p class="text-muted">Loading available services...</p>
             </div>
        `;

        try {
            const res = await fetch('http://localhost:5000/api/services');
            if (!res.ok) throw new Error('Failed to fetch services');

            const services = await res.json();

            if (services.length === 0) {
                servicesContainer.innerHTML = `
                     <div class="card flex-center" style="grid-column: 1 / -1;">
                        <p class="text-muted">No services available at the moment.</p>
                     </div>
                `;
                return;
            }

            servicesContainer.innerHTML = services.map(service => `
                <div class="card service-card">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">${service.icon || '🛠️'}</div>
                    <h3>${service.title}</h3>
                    <p class="text-muted" style="margin-bottom: 1rem;">${service.description}</p>
                    <div class="flex-between">
                        <span style="font-weight: 700; color: var(--accent);">${service.price}</span>
                        <a href="login.html" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Book Now</a>
                    </div>
                </div>
            `).join('');

        } catch (error) {
            console.error(error);
            servicesContainer.innerHTML = `
                 <div class="card flex-center" style="grid-column: 1 / -1; border-color: var(--secondary);">
                    <p class="text-muted">Error loading services. Please ensure backend is running.</p>
                 </div>
            `;
        }
    }

    renderServices();
});
