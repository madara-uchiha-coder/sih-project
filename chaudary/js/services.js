// Services Section Component
function createServices() {
    const servicesHTML = `
        <div class="services section-padding">
            <div class="container">
                <div class="text-center mb-8 fade-in">
                    <h2>Our Delivery Services</h2>
                    <p>Choose the perfect delivery option for your needs</p>
                </div>
                
                <div class="services-grid">
                    <div class="service-card fade-in">
                        <div class="service-icon">
                            <i class="fas fa-motorcycle"></i>
                        </div>
                        <h3>Bike Delivery</h3>
                        <p>Perfect for small packages and documents. Fast and economical delivery within the city.</p>
                        <ul class="service-features">
                            <li><i class="fas fa-check"></i> Up to 5kg</li>
                            <li><i class="fas fa-check"></i> 30-45 min delivery</li>
                            <li><i class="fas fa-check"></i> Real-time tracking</li>
                            <li><i class="fas fa-check"></i> Contactless delivery</li>
                        </ul>
                        <div class="service-price">
                            <span class="from">Starting from</span><br>
                            ₹49
                        </div>
                        <a href="#booking" class="btn btn-primary">Book Now</a>
                    </div>
                    
                    <div class="service-card fade-in">
                        <div class="service-icon">
                            <i class="fas fa-car"></i>
                        </div>
                        <h3>Auto Delivery</h3>
                        <p>Ideal for medium-sized packages and multiple items. Reliable and secure transportation.</p>
                        <ul class="service-features">
                            <li><i class="fas fa-check"></i> Up to 25kg</li>
                            <li><i class="fas fa-check"></i> 45-60 min delivery</li>
                            <li><i class="fas fa-check"></i> Weather protection</li>
                            <li><i class="fas fa-check"></i> Multiple stops</li>
                        </ul>
                        <div class="service-price">
                            <span class="from">Starting from</span><br>
                            ₹89
                        </div>
                        <a href="#booking" class="btn btn-primary">Book Now</a>
                    </div>
                    
                    <div class="service-card fade-in">
                        <div class="service-icon">
                            <i class="fas fa-truck"></i>
                        </div>
                        <h3>Truck Delivery</h3>
                        <p>For large items and bulk deliveries. Professional handling of heavy and fragile items.</p>
                        <ul class="service-features">
                            <li><i class="fas fa-check"></i> Up to 500kg</li>
                            <li><i class="fas fa-check"></i> 1-2 hour delivery</li>
                            <li><i class="fas fa-check"></i> Loading assistance</li>
                            <li><i class="fas fa-check"></i> Insurance coverage</li>
                        </ul>
                        <div class="service-price">
                            <span class="from">Starting from</span><br>
                            ₹199
                        </div>
                        <a href="#booking" class="btn btn-primary">Book Now</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('services').innerHTML = servicesHTML;
}