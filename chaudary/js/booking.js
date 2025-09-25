// Booking Form Component
function createBooking() {
    const bookingHTML = `
        <div class="booking section-padding">
            <div class="container">
                <div class="booking-container">
                    <div class="text-center mb-8 fade-in">
                        <h2>Book Your Delivery</h2>
                        <p>Fill in the details and get instant pricing</p>
                    </div>
                    
                    <form class="booking-form fade-in" id="booking-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="pickup-location">Pickup Location</label>
                                <div class="location-input">
                                    <i class="fas fa-map-marker-alt"></i>
                                    <input type="text" id="pickup-location" class="form-control" placeholder="Enter pickup address" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="delivery-location">Delivery Location</label>
                                <div class="location-input">
                                    <i class="fas fa-map-marker-alt"></i>
                                    <input type="text" id="delivery-location" class="form-control" placeholder="Enter delivery address" required>
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label>Select Service Type</label>
                            <div class="service-selector">
                                <div class="service-option">
                                    <input type="radio" id="bike" name="service" value="bike" checked>
                                    <label for="bike">
                                        <i class="fas fa-motorcycle"></i>
                                        <div>Bike</div>
                                        <small>₹49+</small>
                                    </label>
                                </div>
                                <div class="service-option">
                                    <input type="radio" id="auto" name="service" value="auto">
                                    <label for="auto">
                                        <i class="fas fa-car"></i>
                                        <div>Auto</div>
                                        <small>₹89+</small>
                                    </label>
                                </div>
                                <div class="service-option">
                                    <input type="radio" id="truck" name="service" value="truck">
                                    <label for="truck">
                                        <i class="fas fa-truck"></i>
                                        <div>Truck</div>
                                        <small>₹199+</small>
                                    </label>
                                </div>
                            </div>
                        </div>
                        
                        <div class="package-details">
                            <h4>Package Details</h4>
                            <div class="package-grid">
                                <div class="form-group">
                                    <label for="package-weight">Weight (kg)</label>
                                    <input type="number" id="package-weight" class="form-control" placeholder="0" min="0" max="500">
                                </div>
                                <div class="form-group">
                                    <label for="package-type">Package Type</label>
                                    <select id="package-type" class="form-control">
                                        <option value="documents">Documents</option>
                                        <option value="electronics">Electronics</option>
                                        <option value="food">Food Items</option>
                                        <option value="clothing">Clothing</option>
                                        <option value="fragile">Fragile Items</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="delivery-time">Preferred Time</label>
                                    <select id="delivery-time" class="form-control">
                                        <option value="asap">ASAP</option>
                                        <option value="scheduled">Schedule Later</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="special-instructions">Special Instructions (Optional)</label>
                            <textarea id="special-instructions" class="form-control" rows="3" placeholder="Any special handling instructions..."></textarea>
                        </div>
                        
                        <div class="price-estimate" id="price-estimate">
                            <div class="price-amount">₹<span id="estimated-price">49</span></div>
                            <div class="price-breakdown">Estimated delivery cost</div>
                        </div>
                        
                        <div class="booking-actions">
                            <button type="button" class="btn btn-secondary" onclick="calculatePrice()">Get Quote</button>
                            <button type="submit" class="btn btn-primary">Book Delivery</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('booking').innerHTML = bookingHTML;
    
    // Add event listeners
    const form = document.getElementById('booking-form');
    const serviceInputs = document.querySelectorAll('input[name="service"]');
    const weightInput = document.getElementById('package-weight');
    
    // Auto-calculate price when service or weight changes
    serviceInputs.forEach(input => {
        input.addEventListener('change', calculatePrice);
    });
    
    weightInput.addEventListener('input', calculatePrice);
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        handleBookingSubmission();
    });
}

function calculatePrice() {
    const selectedService = document.querySelector('input[name="service"]:checked').value;
    const weight = parseFloat(document.getElementById('package-weight').value) || 1;
    
    let basePrice = 0;
    switch(selectedService) {
        case 'bike':
            basePrice = 49;
            break;
        case 'auto':
            basePrice = 89;
            break;
        case 'truck':
            basePrice = 199;
            break;
    }
    
    // Calculate price based on weight
    const weightMultiplier = Math.max(1, Math.ceil(weight / 5));
    const totalPrice = basePrice * weightMultiplier;
    
    document.getElementById('estimated-price').textContent = totalPrice;
}

function handleBookingSubmission() {
    const formData = new FormData(document.getElementById('booking-form'));
    const bookingData = Object.fromEntries(formData);
    
    // Simulate booking process
    alert('Booking submitted successfully! You will receive a confirmation shortly.');
    
    // Generate tracking ID and show tracking section
    const trackingId = 'QM' + Math.random().toString(36).substr(2, 8).toUpperCase();
    localStorage.setItem('currentTracking', trackingId);
    
    // Scroll to tracking section
    document.getElementById('tracking').scrollIntoView({ behavior: 'smooth' });
}