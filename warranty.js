// Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Warranty Verification System
const warrantyCheck = document.getElementById('warrantyCheck');
if (warrantyCheck) {
    warrantyCheck.addEventListener('submit', function(e) {
        e.preventDefault();
        const productId = document.getElementById('productId').value;
        const statusDiv = document.getElementById('warrantyStatus');
        
        // Get products from localStorage
        const products = JSON.parse(localStorage.getItem('products')) || {};
        
        if (products[productId]) {
            const product = products[productId];
            const warrantyEnd = new Date(product.warrantyEnd);
            const today = new Date();
            
            if (warrantyEnd > today && product.status === 'active') {
                statusDiv.className = 'warranty-status valid';
                statusDiv.innerHTML = `
                    <div class="status-content">
                        <i class="fas fa-check-circle"></i>
                        <div class="status-details">
                            <h4>Valid Warranty</h4>
                            <p>Valid until: ${warrantyEnd.toLocaleDateString()}</p>
                            <p>Model: ${product.model}</p>
                            <p>Purchase Date: ${new Date(product.purchaseDate).toLocaleDateString()}</p>
                        </div>
                    </div>
                `;
            } else {
                statusDiv.className = 'warranty-status invalid';
                statusDiv.innerHTML = `
                    <div class="status-content">
                        <i class="fas fa-times-circle"></i>
                        <div class="status-details">
                            <h4>Expired Warranty</h4>
                            <p>Expired on: ${warrantyEnd.toLocaleDateString()}</p>
                            <p>Please contact support for extended warranty options</p>
                        </div>
                    </div>
                `;
            }
        } else {
            statusDiv.className = 'warranty-status invalid';
            statusDiv.innerHTML = `
                <div class="status-content">
                    <i class="fas fa-times-circle"></i>
                    <div class="status-details">
                        <h4>Product Not Found</h4>
                        <p>Please check the Product ID and try again</p>
                    </div>
                </div>
            `;
        }
        statusDiv.style.display = 'block';
    });
}

// File Upload Preview
const claimImages = document.getElementById('claimImages');
const fileList = document.getElementById('fileList');

if (claimImages) {
    claimImages.addEventListener('change', function(e) {
        fileList.innerHTML = '';
        const files = Array.from(e.target.files);
        
        files.forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <i class="fas fa-file-image"></i>
                <span>${file.name}</span>
                <small>${(file.size / (1024 * 1024)).toFixed(2)} MB</small>
            `;
            fileList.appendChild(fileItem);
        });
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
        const products = JSON.parse(localStorage.getItem('products')) || {};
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
        const claims = JSON.parse(localStorage.getItem('warrantyClaims')) || [];
        const newClaim = {
            claimId: 'CLM' + Date.now(),
            productId,
            claimType,
            description,
            dateSubmitted: new Date().toISOString(),
            status: 'pending',
            timeline: [
                {
                    date: new Date().toISOString(),
                    status: 'Claim Submitted',
                    description: 'Your claim has been received and is being reviewed.'
                }
            ]
        };
        
        claims.push(newClaim);
        localStorage.setItem('warrantyClaims', JSON.stringify(claims));

        // Show success message with claim details
        const successMessage = `
            Claim submitted successfully!
            
            Claim ID: ${newClaim.claimId}
            
            What's Next:
            1. Our team will review your claim within 24 hours
            2. You'll receive an email with claim details
            3. Track your claim status using the Claim ID
            
            Keep your Claim ID safe for future reference.
        `;
        
        alert(successMessage);
        this.reset();
        if (fileList) fileList.innerHTML = '';
    });
}

// Claim Status Tracking
const claimTracker = document.getElementById('claimTracker');
const claimStatusDisplay = document.getElementById('claimStatusDisplay');

if (claimTracker) {
    claimTracker.addEventListener('submit', function(e) {
        e.preventDefault();
        const claimId = document.getElementById('claimId').value;
        
        const claims = JSON.parse(localStorage.getItem('warrantyClaims')) || [];
        const claim = claims.find(c => c.claimId === claimId);
        
        if (claim) {
            claimStatusDisplay.className = 'claim-status-result';
            claimStatusDisplay.innerHTML = `
                <div class="claim-details">
                    <h3>Claim Details</h3>
                    <p><strong>Claim ID:</strong> ${claim.claimId}</p>
                    <p><strong>Product ID:</strong> ${claim.productId}</p>
                    <p><strong>Type:</strong> ${claim.claimType}</p>
                    <p><strong>Status:</strong> <span class="status-${claim.status}">${claim.status}</span></p>
                    <p><strong>Submitted:</strong> ${new Date(claim.dateSubmitted).toLocaleDateString()}</p>
                </div>
                <div class="claim-timeline">
                    <h4>Claim Timeline</h4>
                    ${claim.timeline.map(event => `
                        <div class="timeline-item">
                            <div class="timeline-date">${new Date(event.date).toLocaleDateString()}</div>
                            <div class="timeline-content">
                                <strong>${event.status}</strong>
                                <p>${event.description}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            claimStatusDisplay.className = 'claim-status-result not-found';
            claimStatusDisplay.innerHTML = `
                <div class="claim-not-found">
                    <i class="fas fa-search"></i>
                    <h3>Claim Not Found</h3>
                    <p>Please verify your Claim ID and try again</p>
                </div>
            `;
        }
    });
}