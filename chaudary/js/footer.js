// Footer Component
function createFooter() {
    const footerHTML = `
        <div class="footer">
            <div class="container">
                <div class="footer-content">
                    <div class="footer-section">
                        <h3>QuickMove</h3>
                        <p>Your trusted partner for fast and reliable delivery services. We connect people and businesses across the city with our efficient logistics network.</p>
                        <div class="social-links">
                            <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
                            <a href="#" class="social-link"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    
                    <div class="footer-section">
                        <h3>Services</h3>
                        <ul class="footer-links">
                            <li><a href="#services">Bike Delivery</a></li>
                            <li><a href="#services">Auto Delivery</a></li>
                            <li><a href="#services">Truck Delivery</a></li>
                            <li><a href="#services">Same Day Delivery</a></li>
                            <li><a href="#services">Scheduled Delivery</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-section">
                        <h3>Company</h3>
                        <ul class="footer-links">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Partner With Us</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-section">
                        <h3>Support</h3>
                        <ul class="footer-links">
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Safety</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                        
                        <div class="contact-info">
                            <div class="contact-item">
                                <i class="fas fa-phone"></i>
                                <span>+91 98765 43210</span>
                            </div>
                            <div class="contact-item">
                                <i class="fas fa-envelope"></i>
                                <span>support@quickmove.com</span>
                            </div>
                            <div class="contact-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>Bangalore, Karnataka, India</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="footer-bottom">
                    <p>&copy; 2024 QuickMove. All rights reserved. | Made with ❤️ for better deliveries</p>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('footer').innerHTML = footerHTML;
}