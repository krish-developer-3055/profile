/* ===================================
   Smooth Scrolling & Navigation
   =================================== */

// Add smooth scroll behavior to navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ===================================
   Hero Button Click Events
   =================================== */

// Get In Touch button scrolls to contact section
const getInTouchBtn = document.querySelector('.btn-primary');
if (getInTouchBtn) {
    getInTouchBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const contactSection = document.querySelector('#contact');
        contactSection.scrollIntoView({ behavior: 'smooth' });
    });
}

/* ===================================
   Skill Cards Animation
   =================================== */

// Add hover animation effects to skill cards
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
    });
});

/* ===================================
   Navbar Background on Scroll
   =================================== */

// Change navbar appearance when scrolling
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

/* ===================================
   Intersection Observer for Animations
   =================================== */

// Animate elements when they come into view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

// Observe all sections
document.querySelectorAll('.about, .skills, .contact').forEach(section => {
    observer.observe(section);
});

/* ===================================
   Contact Card Click Handler
   =================================== */

// Add click feedback for contact cards
const contactCards = document.querySelectorAll('.contact-card');
contactCards.forEach(card => {
    card.addEventListener('click', function(e) {
        // Allow links to work normally
        if (this.href) {
            window.open(this.href, '_blank');
            e.preventDefault();
        }
    });
});

/* ===================================
   Responsive Navigation Menu
   =================================== */

// This ensures smooth navigation on all devices
window.addEventListener('resize', function() {
    const navLinks = document.querySelector('.nav-links');
    if (window.innerWidth < 768) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.alignItems = 'center';
    }
});

/* ===================================
   Page Load Animation
   =================================== */

// Fade in content on page load
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});
