// ===============================
// MOBILE NAV TOGGLE
// ===============================
const navMenu = document.querySelector('.nav-menu');
const navToggle = document.createElement('div');

navToggle.classList.add('nav-toggle');
navToggle.innerHTML = '☰';

document.querySelector('.navbar-container').appendChild(navToggle);

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// ===============================
// SMOOTH SCROLL
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

        // close mobile menu after click
        navMenu.classList.remove('active');
    });
});

// ===============================
// NAVBAR SCROLL EFFECT
// ===============================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.style.background = "rgba(0,0,0,0.95)";
        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
    } else {
        navbar.style.background = "rgba(0,0,0,0.9)";
        navbar.style.boxShadow = "none";
    }
});

// ===============================
// SCROLL REVEAL ANIMATION
// ===============================
const revealElements = document.querySelectorAll(
    '.feature-card, .pricing-card, .testimonial-card, .stat-item'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.6s ease";
    revealObserver.observe(el);
});

// ===============================
// COUNTER ANIMATION (STATS)
// ===============================
const counters = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.textContent.replace(/\D/g, ''));
            let count = 0;

            const updateCounter = () => {
                const increment = target / 100;

                if (count < target) {
                    count += increment;
                    el.textContent = Math.ceil(count) + "+";
                    requestAnimationFrame(updateCounter);
                } else {
                    el.textContent = target + "+";
                }
            };

            updateCounter();
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ===============================
// CONTACT FORM HANDLING
// ===============================
const form = document.querySelector('.contact-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();

    if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
    }

    // simulate success (replace with backend later)
    alert("Message sent successfully!");

    form.reset();
});

// ===============================
// CTA URGENCY (OPTIONAL BOOST)
// ===============================
const ctaButtons = document.querySelectorAll('.btn-primary');

ctaButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.boxShadow = "0 0 15px #00ff88";
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.boxShadow = "none";
    });
});s