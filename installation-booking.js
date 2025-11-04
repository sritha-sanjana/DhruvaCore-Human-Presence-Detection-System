document.addEventListener('DOMContentLoaded', function() {
    // Get order ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId');

    // Populate order details if available
    if (orderId) {
        const orderNumber = document.getElementById('orderNumber');
        if (orderNumber) {
            orderNumber.value = orderId;
        }

        // Load order details from storage
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const orderData = orders.find(order => order.orderId === orderId);
        if (orderData) {
            populateOrderDetails(orderData);
        }
    }

    // Handle form submission
    const bookingForm = document.getElementById('installationBookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect form data
            const formData = {
                bookingId: generateBookingId(),
                orderId: orderId,
                timestamp: new Date().toISOString(),
                installDate: document.getElementById('installDate').value,
                timeSlot: document.getElementById('timeSlot').value,
                locationType: document.getElementById('locationType').value,
                requirements: document.getElementById('requirements').value,
                contactName: document.getElementById('contactName').value,
                phone: document.getElementById('phone').value,
                altPhone: document.getElementById('altPhone').value,
                email: document.getElementById('email').value,
                address: {
                    street: document.getElementById('street').value,
                    unit: document.getElementById('unit').value,
                    city: document.getElementById('city').value,
                    state: document.getElementById('state').value,
                    zip: document.getElementById('zip').value
                }
            };

            // Save booking data
            saveBooking(formData);

            // Show confirmation and redirect
            alert('Installation booking confirmed! We will contact you shortly to confirm the appointment.');
            window.location.href = 'index.html';
        });
    }

    // Set minimum date for installation booking
    const installDateInput = document.getElementById('installDate');
    if (installDateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        installDateInput.min = tomorrow.toISOString().split('T')[0];
    }
});

// Generate unique booking ID
function generateBookingId() {
    return 'INST-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

// Save booking data
function saveBooking(bookingData) {
    // Save to localStorage (replace with your actual storage solution)
    const bookings = JSON.parse(localStorage.getItem('installationBookings') || '[]');
    bookings.push(bookingData);
    localStorage.setItem('installationBookings', JSON.stringify(bookings));
}

// Populate order details
function populateOrderDetails(orderData) {
    const productModel = document.getElementById('productModel');
    if (productModel) {
        productModel.value = orderData.productModel || 'Basic Model';
    }
    
    // Pre-fill contact information if available
    if (orderData.customerInfo) {
        const fields = ['contactName', 'email', 'phone', 'street', 'city', 'state', 'zip'];
        fields.forEach(field => {
            const input = document.getElementById(field);
            if (input && orderData.customerInfo[field]) {
                input.value = orderData.customerInfo[field];
            }
        });
    }
}