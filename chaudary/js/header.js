// Header Component
function createHeader() {
    const headerHTML = `
        <div class="header">
            <div class="container">
                <div class="header-content">
                    <a href="#" class="logo">
                        <i class="fas fa-shipping-fast"></i>
                        QuickMove
                    </a>
                    
                    <nav>
                        <ul class="nav" id="nav-menu">
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#booking">Book Now</a></li>
                            <li><a href="#tracking">Track</a></li>
                            <li><a href="#features">Features</a></li>
                        </ul>
                    </nav>
                    
                    <div class="header-actions">
                        <a href="#" class="btn btn-secondary">Login</a>
                        <a href="#booking" class="btn btn-primary">Book Delivery</a>
                        <button class="mobile-menu-toggle" id="mobile-toggle">
                            <i class="fas fa-bars"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('header').innerHTML = headerHTML;
    
    // Mobile menu functionality
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
    
    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            // Close mobile menu if open
            navMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });
}