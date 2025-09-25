// Features Section Component
function createFeatures() {
    const featuresHTML = `
        <div class="features section-padding">
            <div class="container">
                <div class="text-center mb-8 fade-in">
                    <h2>Why Choose QuickMove?</h2>
                    <p>We provide the best delivery experience with cutting-edge features</p>
                </div>
                
                <div class="features-grid">
                    <div class="feature-card fade-in">
                        <div class="feature-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <h3>Lightning Fast</h3>
                        <p>Average delivery time of just 30 minutes within the city. We value your time and ensure quick pickups and deliveries.</p>
                    </div>
                    
                    <div class="feature-card fade-in">
                        <div class="feature-icon">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <h3>100% Safe & Secure</h3>
                        <p>Your packages are insured and handled with utmost care. Real-time tracking ensures complete transparency.</p>
                    </div>
                    
                    <div class="feature-card fade-in">
                        <div class="feature-icon">
                            <i class="fas fa-mobile-alt"></i>
                        </div>
                        <h3>Real-time Tracking</h3>
                        <p>Track your package every step of the way with live GPS tracking and instant notifications.</p>
                    </div>
                    
                    <div class="feature-card fade-in">
                        <div class="feature-icon">
                            <i class="fas fa-headset"></i>
                        </div>
                        <h3>24/7 Support</h3>
                        <p>Our customer support team is available round the clock to assist you with any queries or concerns.</p>
                    </div>
                    
                    <div class="feature-card fade-in">
                        <div class="feature-icon">
                            <i class="fas fa-wallet"></i>
                        </div>
                        <h3>Affordable Pricing</h3>
                        <p>Transparent pricing with no hidden charges. Pay only for what you use with multiple payment options.</p>
                    </div>
                    
                    <div class="feature-card fade-in">
                        <div class="feature-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <h3>Verified Partners</h3>
                        <p>All our delivery partners are background verified and trained to handle your packages professionally.</p>
                    </div>
                </div>
                
                <div class="trust-indicators">
                    <div class="container">
                        <div class="trust-grid">
                            <div class="trust-item fade-in">
                                <div class="trust-icon">
                                    <i class="fas fa-certificate"></i>
                                </div>
                                <h4>ISO Certified</h4>
                                <p>Quality management system certified</p>
                            </div>
                            
                            <div class="trust-item fade-in">
                                <div class="trust-icon">
                                    <i class="fas fa-lock"></i>
                                </div>
                                <h4>Secure Payments</h4>
                                <p>256-bit SSL encryption for all transactions</p>
                            </div>
                            
                            <div class="trust-item fade-in">
                                <div class="trust-icon">
                                    <i class="fas fa-award"></i>
                                </div>
                                <h4>Award Winning</h4>
                                <p>Best logistics service provider 2023</p>
                            </div>
                            
                            <div class="trust-item fade-in">
                                <div class="trust-icon">
                                    <i class="fas fa-leaf"></i>
                                </div>
                                <h4>Eco Friendly</h4>
                                <p>Carbon neutral delivery options available</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('features').innerHTML = featuresHTML;
}