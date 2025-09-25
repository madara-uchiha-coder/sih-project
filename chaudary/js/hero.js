// Hero Section Component
function createHero() {
    const heroHTML = `
        <div class="hero">
            <div class="container">
                <div class="hero-content">
                    <div class="hero-text fade-in">
                        <h1>Fast & <span class="highlight">Reliable</span> Delivery Service</h1>
                        <p>Get your packages delivered quickly and safely across the city. From documents to large items, we handle it all with care and speed.</p>
                        <div class="hero-actions">
                            <a href="#booking" class="btn btn-primary">Book Delivery Now</a>
                            <a href="#tracking" class="btn btn-secondary">Track Package</a>
                        </div>
                    </div>
                    <div class="hero-visual fade-in">
                        <img src="https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Delivery Service" class="hero-image">
                    </div>
                </div>
                
                <div class="hero-stats fade-in">
                    <div class="stat-item">
                        <span class="stat-number">50K+</span>
                        <span class="stat-label">Deliveries Completed</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">15min</span>
                        <span class="stat-label">Average Pickup Time</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">4.9★</span>
                        <span class="stat-label">Customer Rating</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('hero').innerHTML = heroHTML;
}