// ============================================
// SCROLL ANIMATION ON SECTIONS
// ============================================

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all feature cards
document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    featureCards.forEach(card => observer.observe(card));
    testimonialCards.forEach(card => observer.observe(card));
    pricingCards.forEach(card => observer.observe(card));
});

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// BUTTON INTERACTIONS
// ============================================

const buttons = document.querySelectorAll('.cta-button, .plan-button');

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Button action feedback
        console.log('Button clicked:', button.textContent);
        
        // You can add your actual button logic here
        // For example, redirecting to a signup page or opening a modal
    });
});

// Add ripple animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    .cta-button, .plan-button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// FLOATING CARDS PARALLAX EFFECT
// ============================================

const floatingCards = document.querySelectorAll('.floating-card');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    floatingCards.forEach((card, index) => {
        const speed = 0.5 + (index * 0.2);
        const yPos = -(scrolled * speed);
        card.style.transform = `translateY(${yPos}px)`;
    });
});

// ============================================
// PRICING CARD HOVER EFFECTS
// ============================================

const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Add subtle tilt effect on hover
        card.style.transition = 'all 0.3s ease';
    });
    
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        if (!card.classList.contains('featured')) {
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        }
    });
    
    card.addEventListener('mouseleave', () => {
        if (card.classList.contains('featured')) {
            card.style.transform = 'scale(1.05)';
        } else {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        }
    });
});

// ============================================
// TESTIMONIAL CARD ANIMATIONS
// ============================================

const testimonials = document.querySelectorAll('.testimonial-card');

testimonials.forEach(testimonial => {
    testimonial.addEventListener('mouseenter', () => {
        const stars = testimonial.querySelector('.stars');
        stars.style.transform = 'scale(1.2)';
        stars.style.transition = 'transform 0.3s ease';
    });
    
    testimonial.addEventListener('mouseleave', () => {
        const stars = testimonial.querySelector('.stars');
        stars.style.transform = 'scale(1)';
    });
});

// ============================================
// HERO SECTION ANIMATED BACKGROUND
// ============================================

const heroBackground = document.querySelector('.hero-background');

if (heroBackground) {
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        
        heroBackground.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
    });
}

// ============================================
// FEATURE CARD ICON ANIMATIONS
// ============================================

const featureCards = document.querySelectorAll('.feature-card');

featureCards.forEach(card => {
    const icon = card.querySelector('.feature-icon');
    
    card.addEventListener('mouseenter', () => {
        icon.style.transform = 'rotate(360deg) scale(1.1)';
        icon.style.transition = 'transform 0.6s ease';
    });
    
    card.addEventListener('mouseleave', () => {
        icon.style.transform = 'rotate(0deg) scale(1)';
    });
});

// ============================================
// SCROLL PROGRESS INDICATOR (Optional)
// ============================================

function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #2D5BFF, #FF6B35);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Uncomment to enable scroll progress bar
// createScrollProgress();

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
const optimizedScroll = debounce(() => {
    // Any heavy scroll operations can go here
}, 10);

window.addEventListener('scroll', optimizedScroll);

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================

console.log('%c🚀 TaskFlow Website', 'color: #2D5BFF; font-size: 24px; font-weight: bold;');
console.log('%cBuilt with ❤️ for productivity enthusiasts', 'color: #5A6579; font-size: 14px;');
console.log('%cInterested in the code? Check out the source files!', 'color: #FF6B35; font-size: 12px;');
