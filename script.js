// Initialize local storage
const initializeStorage = () => {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    if (!localStorage.getItem('contacts')) {
        localStorage.getItem('contacts', JSON.stringify([]));
    }
    if (!localStorage.getItem('complaints')) {
        localStorage.setItem('complaints', JSON.stringify([]));
    }
    if (!localStorage.getItem('reviews')) {
        localStorage.setItem('reviews', JSON.stringify([]));
    }
    if (!localStorage.getItem('products')) {
        // Initialize with some sample product data
        const sampleProducts = {
            'DHRUVA001': {
                purchaseDate: '2024-11-04',
                warrantyEnd: '2026-11-04',
                model: 'Basic',
                status: 'active'
            },
            'DHRUVA002': {
                purchaseDate: '2024-01-01',
                warrantyEnd: '2026-01-01',
                model: 'Basic',
                status: 'active'
            }
        };
        localStorage.setItem('products', JSON.stringify(sampleProducts));
    }
    if (!localStorage.getItem('warrantyClaims')) {
        localStorage.setItem('warrantyClaims', JSON.stringify([]));
    }
};

initializeStorage();

// Warranty Verification System
const warrantyCheck = document.getElementById('warrantyCheck');
if (warrantyCheck) {
    warrantyCheck.addEventListener('submit', function(e) {
        e.preventDefault();
        const productId = document.getElementById('productId').value;
        const statusDiv = document.getElementById('warrantyStatus');
        
        // Get products from localStorage
        const products = JSON.parse(localStorage.getItem('products'));
        
        if (products[productId]) {
            const product = products[productId];
            const warrantyEnd = new Date(product.warrantyEnd);
            const today = new Date();
            
            if (warrantyEnd > today && product.status === 'active') {
                statusDiv.className = 'warranty-status valid';
                statusDiv.innerHTML = `
                    <i class="fas fa-check-circle"></i>
                    <p>Valid warranty until ${warrantyEnd.toLocaleDateString()}</p>
                    <p>Model: ${product.model}</p>
                `;
            } else {
                statusDiv.className = 'warranty-status invalid';
                statusDiv.innerHTML = `
                    <i class="fas fa-times-circle"></i>
                    <p>Warranty expired on ${warrantyEnd.toLocaleDateString()}</p>
                `;
            }
        } else {
            statusDiv.className = 'warranty-status invalid';
            statusDiv.innerHTML = `
                <i class="fas fa-times-circle"></i>
                <p>Product ID not found. Please check and try again.</p>
            `;
        }
        statusDiv.style.display = 'block';
    });
}

// Warranty Claims System
const warrantyClaim = document.getElementById('warrantyClaim');
if (warrantyClaim) {
    warrantyClaim.addEventListener('submit', function(e) {
        e.preventDefault();
        const productId = document.getElementById('claimProductId').value;
        const claimType = document.getElementById('claimType').value;
        const description = document.getElementById('claimDescription').value;
        
        // Verify product warranty first
        const products = JSON.parse(localStorage.getItem('products'));
        if (!products[productId]) {
            alert('Product ID not found. Please verify your product ID.');
            return;
        }

        const product = products[productId];
        const warrantyEnd = new Date(product.warrantyEnd);
        const today = new Date();
        
        if (warrantyEnd < today || product.status !== 'active') {
            alert('Warranty has expired for this product. Please contact customer support for other options.');
            return;
        }

        // Store claim in localStorage
        const claims = JSON.parse(localStorage.getItem('warrantyClaims'));
        const newClaim = {
            claimId: 'CLM' + Date.now(),
            productId,
            claimType,
            description,
            dateSubmitted: new Date().toISOString(),
            status: 'pending'
        };
        
        claims.push(newClaim);
        localStorage.setItem('warrantyClaims', JSON.stringify(claims));

        alert(`Claim submitted successfully!\nClaim ID: ${newClaim.claimId}\nOur support team will contact you within 24 hours.`);
        this.reset();
    });
}

// Login Modal
const modal = document.getElementById('loginModal');
const loginBtn = document.getElementById('loginBtn');
const closeBtn = document.querySelector('.close');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const guestBtn = document.getElementById('guestBtn');

// Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Navbar scroll behavior
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add/remove scrolled class based on scroll position
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active');
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        const contacts = JSON.parse(localStorage.getItem('contacts'));
        contacts.push({
            name,
            email,
            message,
            date: new Date().toISOString()
        });

        localStorage.setItem('contacts', JSON.stringify(contacts));
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Scroll Animation for Sections and Feature Cards
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections
const sections = document.querySelectorAll('.about, .features, .team, .learn-more, .reviews, .support, .contact');
sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    observer.observe(section);
});

// Observe feature cards with a different animation
document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Login Modal Functions
loginBtn.addEventListener('click', () => {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Tab Switching
tabBtns.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabBtns.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(button.dataset.tab + 'Form').classList.add('active');
    });
});

// Form Submissions
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    const rememberMe = e.target.querySelector('input[type="checkbox"]').checked;

    // Basic validation
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        alert('Login successful!');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        localStorage.setItem('currentUser', JSON.stringify(user));
        loginBtn.textContent = 'Logout';
        e.target.reset();
    } else {
        const userExists = users.some(u => u.email === email);
        if (!userExists) {
            // Switch to register tab if user doesn't exist
            tabBtns[1].click();
            alert('User not found. Please register.');
        } else {
            alert('Invalid password');
        }
    }
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = e.target.querySelectorAll('input[type="password"]')[1].value;

    // Basic validation
    if (!fullName || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users'));
    if (users.some(u => u.email === email)) {
        alert('User already exists');
        tabBtns[0].click(); // Switch to login tab
        return;
    }

    users.push({ username: fullName, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please login.');
    tabBtns[0].click(); // Switch to login tab
    e.target.reset();
});

// Guest Mode
guestBtn.addEventListener('click', () => {
    console.log('Continuing as guest');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});



// Review System
const stars = document.querySelectorAll('.stars i');
stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        stars.forEach((s, i) => {
            if (i <= index) {
                s.classList.remove('far');
                s.classList.add('fas');
            } else {
                s.classList.remove('fas');
                s.classList.add('far');
            }
        });
    });
});

// Review Form Submission
document.getElementById('reviewForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value;
    const rating = document.querySelectorAll('.stars .fas').length;
    const title = this.querySelector('input[placeholder="Review Title"]').value;
    const review = this.querySelector('textarea').value;

    const reviews = JSON.parse(localStorage.getItem('reviews'));
    reviews.push({
        name,
        rating,
        title,
        review,
        date: new Date().toISOString()
    });

    localStorage.setItem('reviews', JSON.stringify(reviews));
    alert('Thank you for your review!');
    this.reset();
    stars.forEach(star => {
        star.classList.remove('fas');
        star.classList.add('far');
    });
    displayReviews(); // Update the reviews display
});

// Complaint Form Submission
document.getElementById('complaintForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const issueType = this.querySelector('select').value;
    const complaintId = this.querySelector('input[placeholder="Complaint ID/Order Number (if applicable)"]').value;
    const complaint = this.querySelector('textarea').value;

    const complaints = JSON.parse(localStorage.getItem('complaints'));
    complaints.push({
        name,
        email,
        issueType,
        complaintId,
        complaint,
        date: new Date().toISOString()
    });

    localStorage.setItem('complaints', JSON.stringify(complaints));
    alert('Your complaint has been submitted. Our support team will contact you soon.');
    this.reset();
});

// Chat Widget Functionality
const chatButton = document.getElementById('chatButton');
const chatContainer = document.getElementById('chatContainer');
const minimizeChat = document.getElementById('minimizeChat');
const closeChat = document.getElementById('closeChat');
const chatInput = document.getElementById('chatInput');
const chatForm = document.getElementById('chatForm');
const chatMessages = document.getElementById('chatMessages');
const chatStatus = document.getElementById('chatStatus');
const statusIndicator = document.querySelector('.status-indicator');
const statusText = document.querySelector('.status-text');
const chatOfflineMessage = document.getElementById('chatOfflineMessage');

// Chat is always online
function updateChatStatus() {
    statusIndicator.classList.add('online');
    statusText.textContent = 'Online';
    chatInput.disabled = false;
    chatOfflineMessage.style.display = 'none';
}

// Initialize chat status
updateChatStatus();

// Toggle chat window
chatButton.addEventListener('click', () => {
    chatContainer.classList.add('active');
    chatButton.style.display = 'none';
});

minimizeChat.addEventListener('click', () => {
    chatContainer.classList.remove('active');
    chatButton.style.display = 'flex';
});

closeChat.addEventListener('click', () => {
    chatContainer.classList.remove('active');
    chatButton.style.display = 'flex';
});

// Handle message submission
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (message) {
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';

        // Simulate bot response
        setTimeout(() => {
            const botResponse = "Thank you for your message. One of our support agents will respond shortly.";
            addMessage(botResponse, 'bot');
        }, 1000);
    }
});

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-content">${text}</div>
        <div class="message-time">${time}</div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Display submitted reviews
function displayReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;

    const reviews = JSON.parse(localStorage.getItem('reviews'));
    reviewsGrid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <h4>${review.name}</h4>
                <div class="review-rating">
                    ${Array(5).fill('').map((_, i) => 
                        `<i class="${i < review.rating ? 'fas' : 'far'} fa-star"></i>`
                    ).join('')}
                </div>
            </div>
            <h5>${review.title}</h5>
            <p>${review.review}</p>
            <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
        </div>
    `).join('');
}

// Call displayReviews when page loads
window.addEventListener('load', displayReviews);

// Generate unique order ID
function generateOrderId() {
    return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

// Save order to localStorage
function saveOrder(orderData) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Order Form Functionality
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    const quantityInput = orderForm.querySelector('.quantity-input input');
    const modelSelect = orderForm.querySelector('select');
    const additionalFeatures = orderForm.querySelectorAll('.checkbox-container input[type="checkbox"]');
    const subtotalSpan = document.getElementById('subtotal');
    const featuresCostSpan = document.getElementById('features-cost');
    const shippingSpan = document.getElementById('shipping');
    const totalSpan = document.getElementById('total');

    // Model price
    const basePrice = 299;

    // Feature prices
    const featurePrices = {
        'feature1': 49,
        'feature2': 29,
        'feature3': 99
    };

    function updatePrices() {
        const quantity = parseInt(quantityInput.value);
        const subtotal = basePrice * quantity;
        
        let featuresCost = 0;
        additionalFeatures.forEach(feature => {
            if (feature.checked) {
                featuresCost += featurePrices[feature.id];
            }
        });
        
        const shipping = 25;
        const total = subtotal + featuresCost + shipping;

        subtotalSpan.textContent = `$${subtotal}`;
        featuresCostSpan.textContent = `$${featuresCost}`;
        shippingSpan.textContent = `$${shipping}`;
        totalSpan.textContent = `$${total}`;
    }

    // Event listeners
    modelSelect.addEventListener('change', updatePrices);
    quantityInput.addEventListener('change', updatePrices);
    additionalFeatures.forEach(feature => {
        feature.addEventListener('change', updatePrices);
    });

    // Quantity increment/decrement functions
    window.incrementQuantity = function() {
        if (parseInt(quantityInput.value) < 10) {
            quantityInput.value = parseInt(quantityInput.value) + 1;
            updatePrices();
        }
    };

    window.decrementQuantity = function() {
        if (parseInt(quantityInput.value) > 1) {
            quantityInput.value = parseInt(quantityInput.value) - 1;
            updatePrices();
        }
    };

    // Handle form submission
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(this);
        const orderData = {
            orderId: generateOrderId(),
            timestamp: new Date().toISOString(),
            customerInfo: {
                name: formData.get('fullName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: {
                    street: formData.get('street'),
                    city: formData.get('city'),
                    state: formData.get('state'),
                    zip: formData.get('zip')
                }
            },
            productModel: formData.get('modelType'),
            quantity: quantityInput.value,
            total: totalSpan.textContent
        };

        // Save order
        saveOrder(orderData);

        // Show installation preference modal
        const modal = document.getElementById('installationPreferenceModal');
        if (modal) {
            modal.style.display = 'block';

            // Handle self-installation choice
            const selfInstallBtn = modal.querySelector('.self-install-btn');
            if (selfInstallBtn) {
                selfInstallBtn.onclick = function() {
                    window.location.href = 'installation-manual.html?orderId=' + orderData.orderId;
                };
            }

            // Handle professional installation choice
            const proInstallBtn = modal.querySelector('.professional-install-btn');
            if (proInstallBtn) {
                proInstallBtn.onclick = function() {
                    window.location.href = 'installation-booking.html?orderId=' + orderData.orderId;
                };
            }

            // Handle modal close
            const closeBtn = modal.querySelector('.close');
            if (closeBtn) {
                closeBtn.onclick = function() {
                    modal.style.display = 'none';
                };
            }

            // Close modal when clicking outside
            window.onclick = function(event) {
                if (event.target === modal) {
                    modal.style.display = 'none';
                }
            };
        }
    });
}

// Check login status on page load
window.addEventListener('load', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        loginBtn.textContent = 'Logout';
    }
});

// Handle logout
loginBtn.addEventListener('click', () => {
    if (loginBtn.textContent === 'Logout') {
        localStorage.removeItem('currentUser');
        loginBtn.textContent = 'Login';
        event.preventDefault();
    }
});