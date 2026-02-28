/**
 * HUŞU - Peygamberimizin Güzel Ahlakı
 * Interaktif JavaScript Özellikleri
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Navbar background effect
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // ========================================
    // MOBILE MENU
    // ========================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ========================================
    // ACTIVE NAV LINK ON SCROLL
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinkItems = document.querySelectorAll('.nav-link');

    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinkItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // ========================================
    // SCROLL REVEAL ANIMATION
    // ========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ========================================
    // COUNTER ANIMATION
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                statNumbers.forEach(stat => animateCounter(stat));
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }

    // ========================================
    // FLOATING PARTICLES
    // ========================================
    function createParticles() {
        const container = document.getElementById('particles');
        if (!container) return;

        const particleCount = 20;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random properties
            const size = Math.random() * 8 + 4;
            const left = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 10 + 10;
            
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
                opacity: ${Math.random() * 0.3 + 0.1};
            `;
            
            container.appendChild(particle);
        }
    }

    createParticles();

    // ========================================
    // SÖZLER SLIDER
    // ========================================
    const sozlerTrack = document.getElementById('sozlerTrack');
    const sozCards = document.querySelectorAll('.soz-card');
    const prevSozBtn = document.getElementById('prevSoz');
    const nextSozBtn = document.getElementById('nextSoz');
    const sozDotsContainer = document.getElementById('sozDots');

    let currentSozIndex = 0;
    let sozInterval;

    // Create dots
    sozCards.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('soz-dot');
        dot.setAttribute('aria-label', `Söz ${index + 1}`);
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSoz(index));
        sozDotsContainer.appendChild(dot);
    });

    const sozDots = document.querySelectorAll('.soz-dot');

    function updateSozSlider() {
        sozCards.forEach((card, index) => {
            card.classList.remove('active');
            if (index === currentSozIndex) {
                card.classList.add('active');
            }
        });

        sozDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSozIndex);
        });
    }

    function goToSoz(index) {
        currentSozIndex = index;
        updateSozSlider();
        resetSozInterval();
    }

    function nextSoz() {
        currentSozIndex = (currentSozIndex + 1) % sozCards.length;
        updateSozSlider();
    }

    function prevSoz() {
        currentSozIndex = (currentSozIndex - 1 + sozCards.length) % sozCards.length;
        updateSozSlider();
    }

    function resetSozInterval() {
        clearInterval(sozInterval);
        sozInterval = setInterval(nextSoz, 6000);
    }

    // Event listeners
    nextSozBtn.addEventListener('click', () => {
        nextSoz();
        resetSozInterval();
    });

    prevSozBtn.addEventListener('click', () => {
        prevSoz();
        resetSozInterval();
    });

    // Auto slide
    sozInterval = setInterval(nextSoz, 6000);

    // Touch swipe support for slider
    let touchStartX = 0;
    let touchEndX = 0;

    sozlerTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sozlerTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSoz();
            } else {
                prevSoz();
            }
            resetSozInterval();
        }
    }

    // ========================================
    // SCROLL TO TOP BUTTON
    // ========================================
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // NEWSLETTER FORM
    // ========================================
    const newsletterForm = document.getElementById('newsletterForm');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Show success message
            const btn = this.querySelector('button');
            const originalIcon = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.background = '#48bb78';
            
            setTimeout(() => {
                btn.innerHTML = originalIcon;
                btn.style.background = '';
                this.reset();
            }, 2000);
            
            console.log('Newsletter subscription:', email);
        });
    }

    // ========================================
    // CARD HOVER EFFECTS
    // ========================================
    const cards = document.querySelectorAll('.ahlak-card, .hikaye-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ========================================
    // PARALLAX EFFECT FOR HERO
    // ========================================
    const hero = document.querySelector('.hero');
    const heroDecoration = document.querySelector('.hero-decoration');

    if (hero && heroDecoration && !window.matchMedia('(pointer: coarse)').matches) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            heroDecoration.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }

    // ========================================
    // TYPING EFFECT FOR HERO TITLE (Optional)
    // ========================================
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // ========================================
    // PRELOADER (Optional enhancement)
    // ========================================
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

    // ========================================
    // KEYBOARD NAVIGATION FOR SLIDER
    // ========================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSoz();
            resetSozInterval();
        } else if (e.key === 'ArrowRight') {
            nextSoz();
            resetSozInterval();
        }
    });

    // ========================================
    // LAZY LOADING IMAGES (if any added later)
    // ========================================
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ========================================
    // PERFORMANCE OPTIMIZATION
    // ========================================
    // Throttle scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Apply throttling to scroll events
    window.addEventListener('scroll', throttle(() => {
        // Additional scroll-based animations can go here
    }, 16)); // ~60fps

    // ========================================
    // CONSOLE MESSAGE
    // ========================================
    console.log('%c HUŞU ', 'background: linear-gradient(135deg, #d4af37, #f0d878); color: #0f172a; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
    console.log('%c Peygamberimizin Güzel Ahlakı ', 'color: #4fd1c5; font-size: 14px;');
    console.log('%c "Sen elbette yüce bir ahlak üzeresin." - Kalem Suresi, 4 ', 'color: #94a3b8; font-style: italic;');
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Debounce function
 */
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

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Animate elements when they come into view
 */
function animateOnScroll(elements, animationClass) {
    elements.forEach(element => {
        if (isInViewport(element)) {
            element.classList.add(animationClass);
        }
    });
}
