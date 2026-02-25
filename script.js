// Initialize Lucide Icons
lucide.createIcons();

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal Elements on Scroll
const revealElements = () => {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(el => observer.observe(el));
};

// Intersection Observer for Portfolio Hover Parallax (Subtle)
const setupPortfolioParallax = () => {
    const items = document.querySelectorAll('.portfolio-item');

    items.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const img = item.querySelector('img');
            if (!img) return;

            const { left, top, width, height } = item.getBoundingClientRect();
            const x = (e.clientX - left) / width;
            const y = (e.clientY - top) / height;

            const moveX = (x - 0.5) * 10;
            const moveY = (y - 0.5) * 10;

            img.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
        });

        item.addEventListener('mouseleave', () => {
            const img = item.querySelector('img');
            if (img) img.style.transform = `scale(1) translate(0, 0)`;
        });
    });
};

// Form Submission Handling (Mock)
const setupContactForm = () => {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = 'Message Sent!';
                btn.style.backgroundColor = '#a3b18a'; // Sage green success
                form.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
};

// Mobile Menu Toggle (Simplified)
const setupMobileMenu = () => {
    const btn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (btn) {
        btn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // This would need more CSS to be fully functional, 
            // but for this elite demo we'll keep it simple or focus on desktop excellence.
        });
    }
};

// Custom Cursor Logic
const setupCustomCursor = () => {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) return;

    // Hide cursor on mobile
    if (window.matchMedia("(max-width: 992px)").matches) {
        cursor.style.display = 'none';
        document.body.style.cursor = 'auto';
        return;
    }

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const hoverables = document.querySelectorAll('a, button, .portfolio-item, .service-card, .pricing-card');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
};

// Theme Toggle Logic
const setupThemeToggle = () => {
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            const theme = body.classList.contains('dark-theme') ? 'dark' : 'light';
            localStorage.setItem('theme', theme);
        });
    }
};

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    revealElements();
    setupPortfolioParallax();
    setupContactForm();
    setupMobileMenu();
    setupCustomCursor();
    setupThemeToggle();

    // Add smooth scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
