// Tracking Section Component
function createTracking() {
    const trackingHTML = `
        <div class="tracking section-padding">
            <div class="container">
                <div class="tracking-container">
                    <div class="text-center mb-8 fade-in">
                        <h2>Track Your Delivery</h2>
                        <p>Enter your tracking ID to get real-time updates</p>
                    </div>
                    
                    <div class="tracking-input fade-in">
                        <form class="tracking-form" id="tracking-form">
                            <input type="text" id="tracking-id" placeholder="Enter tracking ID (e.g., QM12345678)" required>
                            <button type="submit" class="btn btn-primary">Track Package</button>
                        </form>
                    </div>
                    
                    <div class="tracking-result" id="tracking-result">
                        <div class="tracking-header">
                            <div class="tracking-id">Tracking ID: <span id="display-tracking-id"></span></div>
                            <div class="tracking-status">Status: <span id="current-status">In Transit</span></div>
                        </div>
                        
                        <div class="tracking-timeline">
                            <div class="timeline-item">
                                <div class="timeline-icon completed">
                                    <i class="fas fa-check"></i>
                                </div>
                                <div class="timeline-content">
                                    <h4>Order Confirmed</h4>
                                    <p>Your delivery request has been confirmed</p>
                                    <div class="timeline-time">Today, 10:30 AM</div>
                                </div>
                            </div>
                            
                            <div class="timeline-item">
                                <div class="timeline-icon completed">
                                    <i class="fas fa-box"></i>
                                </div>
                                <div class="timeline-content">
                                    <h4>Package Picked Up</h4>
                                    <p>Package collected from pickup location</p>
                                    <div class="timeline-time">Today, 11:15 AM</div>
                                </div>
                            </div>
                            
                            <div class="timeline-item">
                                <div class="timeline-icon current">
                                    <i class="fas fa-shipping-fast"></i>
                                </div>
                                <div class="timeline-content">
                                    <h4>In Transit</h4>
                                    <p>Package is on the way to destination</p>
                                    <div class="timeline-time">Expected: Today, 12:30 PM</div>
                                </div>
                            </div>
                            
                            <div class="timeline-item">
                                <div class="timeline-icon pending">
                                    <i class="fas fa-home"></i>
                                </div>
                                <div class="timeline-content">
                                    <h4>Out for Delivery</h4>
                                    <p>Package is out for final delivery</p>
                                    <div class="timeline-time">Expected: Today, 12:45 PM</div>
                                </div>
                            </div>
                            
                            <div class="timeline-item">
                                <div class="timeline-icon pending">
                                    <i class="fas fa-check-circle"></i>
                                </div>
                                <div class="timeline-content">
                                    <h4>Delivered</h4>
                                    <p>Package successfully delivered</p>
                                    <div class="timeline-time">Expected: Today, 1:00 PM</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="delivery-info">
                            <h4>Delivery Partner</h4>
                            <div class="delivery-partner">
                                <div class="partner-avatar">RK</div>
                                <div class="partner-info">
                                    <h5>Rajesh Kumar</h5>
                                    <div class="partner-rating">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        4.9 (234 reviews)
                                    </div>
                                    <p>Vehicle: KA 01 AB 1234</p>
                                </div>
                            </div>
                            <div style="margin-top: 1rem;">
                                <a href="tel:+919876543210" class="btn btn-secondary" style="margin-right: 1rem;">
                                    <i class="fas fa-phone"></i> Call Partner
                                </a>
                                <button class="btn btn-primary" onclick="showLiveLocation()">
                                    <i class="fas fa-map-marker-alt"></i> Live Location
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('tracking').innerHTML = trackingHTML;
    
    // Add event listener for tracking form
    const trackingForm = document.getElementById('tracking-form');
    trackingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleTracking();
    });
    
    // Check if there's a current tracking ID from booking
    const currentTracking = localStorage.getItem('currentTracking');
    if (currentTracking) {
        document.getElementById('tracking-id').value = currentTracking;
    }
}

function handleTracking() {
    const trackingId = document.getElementById('tracking-id').value.trim();
    
    if (trackingId.length < 6) {
        alert('Please enter a valid tracking ID');
        return;
    }
    
    // Display tracking result
    document.getElementById('display-tracking-id').textContent = trackingId;
    document.getElementById('tracking-result').classList.add('active');
    
    // Simulate real-time updates
    simulateTrackingUpdates();
}

function simulateTrackingUpdates() {
    // This would connect to real tracking API in production
    const statuses = ['Order Confirmed', 'Package Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'];
    let currentIndex = 2; // Currently "In Transit"
    
    const interval = setInterval(() => {
        if (currentIndex < statuses.length - 1) {
            currentIndex++;
            updateTrackingStatus(currentIndex);
        } else {
            clearInterval(interval);
        }
    }, 30000); // Update every 30 seconds for demo
}

function updateTrackingStatus(statusIndex) {
    const timelineIcons = document.querySelectorAll('.timeline-icon');
    const statuses = ['Order Confirmed', 'Package Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'];
    
    // Update current status
    document.getElementById('current-status').textContent = statuses[statusIndex];
    
    // Update timeline icons
    timelineIcons.forEach((icon, index) => {
        icon.className = 'timeline-icon';
        if (index < statusIndex) {
            icon.classList.add('completed');
        } else if (index === statusIndex) {
            icon.classList.add('current');
        } else {
            icon.classList.add('pending');
        }
    });
}

function showLiveLocation() {
    alert('Live location feature would open a map showing real-time delivery partner location in a production app.');
}