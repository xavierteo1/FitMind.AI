// ============================================
// FitMind.AI - Main Application Script
// Features: Navigation, Modal Management, Performance Optimization
// ============================================

// Application State
const app = {
    state: {
        menuOpen: false,
        userEmail: '',
        workoutPlan: null,
    },
    selectors: {
        navToggle: '.nav-toggle',
        navLinks: '.nav-links',
        heroCtaBtn: '#heroCtaBtn',
        successModal: '#successModal',
        navbar: '.navbar',
    }
};

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    registerServiceWorker();
    loadUserPreferences();
});

function initializeApp() {
    setupEventListeners();
    setupScrollBehavior();
    setupPerformanceObserver();
    console.log('✓ FitMind.AI initialized');
}

// ============================================
// Event Listeners & Navigation
// ============================================

function setupEventListeners() {
    // Mobile menu toggle
    const navToggle = document.querySelector(app.selectors.navToggle);
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Close menu when link is clicked
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (app.state.menuOpen) {
                toggleMobileMenu();
            }
        });
    });

    // CTA Button Actions
    const ctaButtons = document.querySelectorAll('[id*="CtaBtn"], .cta-section .btn-primary');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', () => showSignUpPrompt());
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && app.state.menuOpen) {
            toggleMobileMenu();
        }
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

function toggleMobileMenu() {
    const navToggle = document.querySelector(app.selectors.navToggle);
    const navLinks = document.querySelector(app.selectors.navLinks);
    
    app.state.menuOpen = !app.state.menuOpen;
    
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
    
    if (navToggle) {
        navToggle.setAttribute('aria-expanded', app.state.menuOpen);
    }
}

// ============================================
// Scroll Behavior & Navbar Effects
// ============================================

function setupScrollBehavior() {
    let lastScrollTop = 0;
    const navbar = document.querySelector(app.selectors.navbar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Navbar shadow on scroll
        if (scrollTop > 10) {
            navbar?.style.boxShadow = 'var(--shadow-md)';
        } else {
            navbar?.style.boxShadow = 'var(--shadow-sm)';
        }

        // Track scroll direction for future use
        if (scrollTop > lastScrollTop) {
            // Scrolling down
            app.state.scrollDirection = 'down';
        } else {
            // Scrolling up
            app.state.scrollDirection = 'up';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, { passive: true });
}

// ============================================
// Modal Management
// ============================================

function showSignUpPrompt() {
    const email = prompt('Enter your email to get started with FitMind.AI:');
    
    if (email && isValidEmail(email)) {
        app.state.userEmail = email;
        handleSignUp(email);
        showModal();
    } else if (email) {
        alert('Please enter a valid email address');
    }
}

function handleSignUp(email) {
    // Save to localStorage
    localStorage.setItem('fitMindUser', JSON.stringify({
        email: email,
        signupDate: new Date().toISOString(),
        workoutCount: 0,
    }));

    // Here you would typically send data to your backend
    console.log('User signed up:', email);
    
    // Generate initial workout plan
    generateInitialWorkout();
}

function generateInitialWorkout() {
    // Mock AI workout generation
    const workoutOptions = [
        'Upper Body Strength Training',
        'Lower Body Hypertrophy Program',
        'Full Body Circuit Training',
        'Core & Cardio Fusion'
    ];
    
    const randomWorkout = workoutOptions[Math.floor(Math.random() * workoutOptions.length)];
    app.state.workoutPlan = {
        name: randomWorkout,
        duration: '4 weeks',
        difficulty: 'Intermediate',
        schedule: '5 days/week'
    };
}

function showModal() {
    const modal = document.querySelector(app.selectors.successModal);
    if (modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
    }
}

function closeModal() {
    const modal = document.querySelector(app.selectors.successModal);
    if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
    }
}

// ============================================
// Utility Functions
// ============================================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// Local Storage & User Preferences
// ============================================

function loadUserPreferences() {
    try {
        const userData = localStorage.getItem('fitMindUser');
        if (userData) {
            const user = JSON.parse(userData);
            console.log('Welcome back,', user.email);
            app.state.userEmail = user.email;
        }
    } catch (error) {
        console.error('Error loading user preferences:', error);
    }
}

function saveUserProgress(data) {
    try {
        const userData = JSON.parse(localStorage.getItem('fitMindUser') || '{}');
        const updatedData = { ...userData, ...data };
        localStorage.setItem('fitMindUser', JSON.stringify(updatedData));
    } catch (error) {
        console.error('Error saving user progress:', error);
    }
}

// ============================================
// Service Worker Registration (Progressive Web App)
// ============================================

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        // Uncomment when service worker file is created
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('✓ Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed:', err));
    }
}

// ============================================
// Performance Monitoring
// ============================================

function setupPerformanceObserver() {
    if ('PerformanceObserver' in window) {
        try {
            // Monitor largest contentful paint
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    console.log('LCP:', entry.startTime);
                }
            });
            observer.observe({ entryTypes: ['largest-contentful-paint'] });

            // Monitor first input delay
            if (PerformanceObserver.supportedEntryTypes?.includes('first-input')) {
                const fiObserver = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        console.log('FID:', entry.processingDuration);
                    }
                });
                fiObserver.observe({ entryTypes: ['first-input'] });
            }
        } catch (error) {
            console.log('Performance monitoring not fully supported');
        }
    }
}

// ============================================
// Animation & Interactive Features
// ============================================

// Intersection Observer for scroll animations
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    // Observe feature cards and other elements
    document.querySelectorAll('.feature-card, .trainer-section').forEach(el => {
        observer.observe(el);
    });
}

// Initialize intersection observer when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeElements);
} else {
    observeElements();
}

// ============================================
// Analytics & Tracking (Optional)
// ============================================

function trackEvent(eventName, eventData = {}) {
    console.log(`📊 Event: ${eventName}`, eventData);
    
    // Integration point for analytics service (Google Analytics, Mixpanel, etc.)
    // Example:
    // if (window.gtag) {
    //     gtag('event', eventName, eventData);
    // }
}

// Track page view
trackEvent('page_view', {
    page_title: document.title,
    page_location: window.location.href
});

// Track CTA clicks
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('cta_click', { button_text: btn.textContent });
    });
});

// ============================================
// Export for testing/debugging
// ============================================

window.FitMindApp = {
    app,
    showModal,
    closeModal,
    showSignUpPrompt,
    loadUserPreferences,
    saveUserProgress,
    trackEvent
};

console.log('💪 FitMind.AI app ready - Use window.FitMindApp for testing');
