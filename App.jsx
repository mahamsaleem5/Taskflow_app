import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// ============================================
// HERO SECTION COMPONENT
// ============================================

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <div className="hero-background"></div>
            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title">TaskFlow</h1>
                    <p className="hero-subtitle">
                        Transform chaos into clarity. Your tasks, beautifully organized.
                    </p>
                    <button className="cta-button">Start Organizing Free</button>
                </div>
                <div className="hero-visual">
                    <FloatingCard delay={0} top="10%" left="10%">
                        <TaskItem checked text="Design landing page" />
                    </FloatingCard>
                    <FloatingCard delay={2} top="40%" right="10%">
                        <TaskItem text="Review project specs" />
                    </FloatingCard>
                    <FloatingCard delay={4} bottom="15%" left="20%">
                        <TaskItem checked text="Team meeting at 3pm" />
                    </FloatingCard>
                </div>
            </div>
        </section>
    );
};

// ============================================
// FLOATING CARD COMPONENT
// ============================================

const FloatingCard = ({ children, delay, ...position }) => {
    const style = {
        ...position,
        animationDelay: `${delay}s`
    };
    
    return (
        <div className="floating-card" style={style}>
            {children}
        </div>
    );
};

// ============================================
// TASK ITEM COMPONENT
// ============================================

const TaskItem = ({ checked, text }) => {
    return (
        <div className="task-item">
            <div className={`checkbox ${checked ? 'checked' : ''}`}></div>
            <span>{text}</span>
        </div>
    );
};

// ============================================
// FEATURES SECTION COMPONENT
// ============================================

const Features = () => {
    const features = [
        {
            icon: (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <rect x="8" y="12" width="32" height="28" rx="3" stroke="currentColor" strokeWidth="2.5"/>
                    <path d="M8 18H40" stroke="currentColor" strokeWidth="2.5"/>
                    <circle cx="16" cy="8" r="2" fill="currentColor"/>
                    <circle cx="24" cy="8" r="2" fill="currentColor"/>
                    <circle cx="32" cy="8" r="2" fill="currentColor"/>
                    <path d="M16 26L20 30L28 22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            ),
            title: 'Smart Organization',
            description: 'Automatically categorize and prioritize your tasks with intelligent algorithms. Focus on what matters most.'
        },
        {
            icon: (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.5"/>
                    <path d="M24 14V24L30 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <path d="M38 24C38 31.732 31.732 38 24 38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 3"/>
                </svg>
            ),
            title: 'Time Tracking',
            description: 'Track how long tasks take and get insights into your productivity patterns. Work smarter, not harder.'
        },
        {
            icon: (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle cx="18" cy="18" r="8" stroke="currentColor" strokeWidth="2.5"/>
                    <circle cx="32" cy="30" r="8" stroke="currentColor" strokeWidth="2.5"/>
                    <path d="M24 22L28 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="18" cy="18" r="3" fill="currentColor"/>
                    <circle cx="32" cy="30" r="3" fill="currentColor"/>
                </svg>
            ),
            title: 'Team Collaboration',
            description: 'Share tasks, assign responsibilities, and keep everyone aligned with real-time updates and notifications.'
        }
    ];

    return (
        <section className="features" id="features">
            <div className="container">
                <h2 className="section-title">Everything you need to stay on track</h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

// ============================================
// FEATURE CARD COMPONENT
// ============================================

const FeatureCard = ({ icon, title, description, index }) => {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.15, rootMargin: '0px 0px -100px 0px' }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    return (
        <div 
            ref={cardRef}
            className={`feature-card ${isVisible ? 'visible' : ''}`}
            style={{ animationDelay: `${index * 0.2}s` }}
        >
            <div className="feature-icon">{icon}</div>
            <h3 className="feature-title">{title}</h3>
            <p className="feature-description">{description}</p>
        </div>
    );
};

// ============================================
// TESTIMONIALS SECTION COMPONENT
// ============================================

const Testimonials = () => {
    const testimonials = [
        {
            stars: 5,
            text: "TaskFlow completely transformed how I manage my workday. I've never felt more organized and in control. It's like having a personal assistant.",
            author: "Sarah Martinez",
            role: "Product Manager at TechCorp",
            initials: "SM"
        },
        {
            stars: 5,
            text: "As a freelancer juggling multiple clients, TaskFlow keeps me sane. The time tracking feature alone has paid for itself ten times over.",
            author: "James Chen",
            role: "Freelance Designer",
            initials: "JC"
        },
        {
            stars: 5,
            text: "Our team's productivity skyrocketed after switching to TaskFlow. The collaboration features are seamless, and everyone loves the clean interface.",
            author: "Emily Rodriguez",
            role: "Startup Founder",
            initials: "ER"
        }
    ];

    return (
        <section className="testimonials" id="testimonials">
            <div className="container">
                <h2 className="section-title">Loved by thousands of productive people</h2>
                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

// ============================================
// TESTIMONIAL CARD COMPONENT
// ============================================

const TestimonialCard = ({ stars, text, author, role, initials, index }) => {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.15, rootMargin: '0px 0px -100px 0px' }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    return (
        <div 
            ref={cardRef}
            className={`testimonial-card ${isVisible ? 'visible' : ''}`}
            style={{ animationDelay: `${index * 0.2}s` }}
        >
            <div className="stars">{'★'.repeat(stars)}</div>
            <p className="testimonial-text">"{text}"</p>
            <div className="testimonial-author">
                <div className="author-avatar">{initials}</div>
                <div className="author-info">
                    <h4>{author}</h4>
                    <p>{role}</p>
                </div>
            </div>
        </div>
    );
};

// ============================================
// PRICING SECTION COMPONENT
// ============================================

const Pricing = () => {
    const plans = [
        {
            name: 'Free',
            price: 0,
            features: [
                { text: 'Up to 50 tasks', included: true },
                { text: 'Basic organization', included: true },
                { text: 'Mobile app access', included: true },
                { text: 'Email support', included: true },
                { text: 'Time tracking', included: false },
                { text: 'Team collaboration', included: false }
            ],
            buttonText: 'Get Started',
            featured: false
        },
        {
            name: 'Pro',
            price: 12,
            features: [
                { text: 'Unlimited tasks', included: true },
                { text: 'Smart organization', included: true },
                { text: 'Time tracking', included: true },
                { text: 'Priority support', included: true },
                { text: 'Advanced analytics', included: true },
                { text: 'Team features', included: false }
            ],
            buttonText: 'Start Free Trial',
            featured: true
        },
        {
            name: 'Team',
            price: 29,
            features: [
                { text: 'Everything in Pro', included: true },
                { text: 'Unlimited team members', included: true },
                { text: 'Team collaboration', included: true },
                { text: 'Admin controls', included: true },
                { text: 'Custom integrations', included: true },
                { text: 'Dedicated support', included: true }
            ],
            buttonText: 'Contact Sales',
            featured: false
        }
    ];

    return (
        <section className="pricing" id="pricing">
            <div className="container">
                <h2 className="section-title">Choose your plan</h2>
                <p className="section-subtitle">Start free, upgrade when you're ready</p>
                <div className="pricing-grid">
                    {plans.map((plan, index) => (
                        <PricingCard key={index} {...plan} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

// ============================================
// PRICING CARD COMPONENT
// ============================================

const PricingCard = ({ name, price, features, buttonText, featured, index }) => {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.15, rootMargin: '0px 0px -100px 0px' }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    return (
        <div 
            ref={cardRef}
            className={`pricing-card ${featured ? 'featured' : ''} ${isVisible ? 'visible' : ''}`}
            style={{ animationDelay: `${index * 0.2}s` }}
        >
            {featured && <div className="popular-badge">Most Popular</div>}
            <h3 className="plan-name">{name}</h3>
            <div className="plan-price">
                <span className="price">${price}</span>
                <span className="period">/month</span>
            </div>
            <ul className="plan-features">
                {features.map((feature, idx) => (
                    <li key={idx} className={!feature.included ? 'disabled' : ''}>
                        {feature.included ? '✓' : '✗'} {feature.text}
                    </li>
                ))}
            </ul>
            <button className="plan-button">{buttonText}</button>
        </div>
    );
};

// ============================================
// FOOTER COMPONENT
// ============================================

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>TaskFlow</h3>
                        <p>Making productivity beautiful</p>
                    </div>
                    <div className="footer-links">
                        <div className="footer-column">
                            <h4>Product</h4>
                            <a href="#features">Features</a>
                            <a href="#pricing">Pricing</a>
                            <a href="#">Download</a>
                        </div>
                        <div className="footer-column">
                            <h4>Company</h4>
                            <a href="#">About</a>
                            <a href="#">Blog</a>
                            <a href="#">Careers</a>
                        </div>
                        <div className="footer-column">
                            <h4>Contact</h4>
                            <a href="mailto:hello@taskflow.app">hello@taskflow.app</a>
                            <a href="#">Support Center</a>
                        </div>
                    </div>
                    <div className="footer-social">
                        <h4>Follow Us</h4>
                        <div className="social-icons">
                            <a href="#" aria-label="Twitter">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                </svg>
                            </a>
                            <a href="#" aria-label="LinkedIn">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                </svg>
                            </a>
                            <a href="#" aria-label="Instagram">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 TaskFlow. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

// ============================================
// MAIN APP COMPONENT
// ============================================

function App() {
    useEffect(() => {
        // Smooth scroll for navigation
        const handleClick = (e) => {
            const href = e.target.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        };

        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
    }, []);

    return (
        <div className="App">
            <Hero />
            <Features />
            <Testimonials />
            <Pricing />
            <Footer />
        </div>
    );
}

export default App;
