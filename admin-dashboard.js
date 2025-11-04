document.addEventListener('DOMContentLoaded', function() {
    // Load initial data
    loadOrders();
    loadInstallations();

    // Setup navigation
    setupNavigation();
});

// Navigation setup
function setupNavigation() {
    const menuItems = document.querySelectorAll('.dashboard-menu li a');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
            
            // Update active state
            document.querySelector('.dashboard-menu li.active').classList.remove('active');
            this.parentElement.classList.add('active');
        });
    });
}

// Show selected section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(sectionId).style.display = 'block';
}

// Load orders data
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const tableBody = document.getElementById('ordersTableBody');
    
    if (tableBody) {
        tableBody.innerHTML = orders.map(order => `
            <tr>
                <td>${order.orderId}</td>
                <td>${order.customerInfo?.name || 'N/A'}</td>
                <td>${order.productModel || 'Basic Model'}</td>
                <td>${new Date(order.timestamp).toLocaleDateString()}</td>
                <td>$${order.total || '0'}</td>
                <td>${order.installationType || 'Pending'}</td>
                <td><span class="status-badge ${order.status?.toLowerCase()}">${order.status || 'New'}</span></td>
                <td>
                    <button onclick="viewOrderDetails('${order.orderId}')" class="action-btn small">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button onclick="updateOrderStatus('${order.orderId}')" class="action-btn small">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
}

// Load installation bookings
function loadInstallations() {
    const bookings = JSON.parse(localStorage.getItem('installationBookings') || '[]');
    const tableBody = document.getElementById('installationsTableBody');
    
    if (tableBody) {
        tableBody.innerHTML = bookings.map(booking => `
            <tr>
                <td>${booking.bookingId}</td>
                <td>${booking.orderId}</td>
                <td>${booking.contactName}</td>
                <td>${new Date(booking.installDate).toLocaleDateString()}</td>
                <td>${booking.timeSlot}</td>
                <td>${booking.address.city}</td>
                <td><span class="status-badge ${booking.status?.toLowerCase()}">${booking.status || 'Scheduled'}</span></td>
                <td>
                    <button onclick="viewInstallationDetails('${booking.bookingId}')" class="action-btn small">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button onclick="updateInstallationStatus('${booking.bookingId}')" class="action-btn small">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
}

// View order details
function viewOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = orders.find(o => o.orderId === orderId);
    
    if (order) {
        const modal = document.getElementById('orderDetailsModal');
        const content = document.getElementById('orderDetailsContent');
        
        content.innerHTML = `
            <div class="order-details">
                <h3>Order #${order.orderId}</h3>
                <div class="details-grid">
                    <div class="detail-item">
                        <span class="label">Date:</span>
                        <span class="value">${new Date(order.timestamp).toLocaleString()}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Status:</span>
                        <span class="value">${order.status || 'New'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Total:</span>
                        <span class="value">$${order.total || '0'}</span>
                    </div>
                    <!-- Add more order details as needed -->
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    }
}

// View installation details
function viewInstallationDetails(bookingId) {
    const bookings = JSON.parse(localStorage.getItem('installationBookings') || '[]');
    const booking = bookings.find(b => b.bookingId === bookingId);
    
    if (booking) {
        const modal = document.getElementById('installationDetailsModal');
        const content = document.getElementById('installationDetailsContent');
        
        content.innerHTML = `
            <div class="installation-details">
                <h3>Installation Booking #${booking.bookingId}</h3>
                <div class="details-grid">
                    <div class="detail-item">
                        <span class="label">Order ID:</span>
                        <span class="value">${booking.orderId}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Date:</span>
                        <span class="value">${new Date(booking.installDate).toLocaleDateString()}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Time Slot:</span>
                        <span class="value">${booking.timeSlot}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Customer:</span>
                        <span class="value">${booking.contactName}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Phone:</span>
                        <span class="value">${booking.phone}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Address:</span>
                        <span class="value">${booking.address.street}, ${booking.address.city}, ${booking.address.state} ${booking.address.zip}</span>
                    </div>
                    <!-- Add more installation details as needed -->
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    }
}

// Close modals when clicking the close button
document.querySelectorAll('.modal .close').forEach(closeBtn => {
    closeBtn.addEventListener('click', function() {
        this.closest('.modal').style.display = 'none';
    });
});

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
});