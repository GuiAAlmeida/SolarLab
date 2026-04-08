/**
 * Solar Lab — main.js
 * Menu sanduíche, scroll effects, animações
 */

// ─── HAMBURGER MENU ───────────────────────────────────────
const menuToggle  = document.getElementById('menuToggle');
const navDrawer   = document.getElementById('navDrawer');
const navOverlay  = document.getElementById('navOverlay');

function openMenu() {
    menuToggle.classList.add('active');
    navDrawer.classList.add('active');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeMenu() {
    menuToggle.classList.remove('active');
    navDrawer.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (menuToggle) menuToggle.addEventListener('click', () => {
    navDrawer.classList.contains('active') ? closeMenu() : openMenu();
});
if (navOverlay) navOverlay.addEventListener('click', closeMenu);

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Mark current page link active
(function markActive() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href && (href === path || href.startsWith(path.replace('.html','')))) {
            link.classList.add('active');
        }
    });
})();

// ─── NAVBAR SCROLL SHADOW ─────────────────────────────────
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }
}, { passive: true });

// ─── SMOOTH SCROLL ────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
    });
});

// ─── SCROLL REVEAL ────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.addEventListener('DOMContentLoaded', () => {
    const revealEls = document.querySelectorAll(
        '.card, .objective-card, .spec-card, .author-card, .methodology-item, ' +
        '.component-card, .product-card, .doc-card, .wip-item'
    );
    revealEls.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity .5s ease, transform .5s ease';
        revealObserver.observe(el);
    });
});

// ─── RIPPLE EFFECT ON BUTTONS ─────────────────────────────
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect   = this.getBoundingClientRect();
        const size   = Math.max(rect.width, rect.height);
        Object.assign(ripple.style, {
            position: 'absolute', borderRadius: '50%',
            width: size + 'px', height: size + 'px',
            left: (e.clientX - rect.left - size / 2) + 'px',
            top:  (e.clientY - rect.top  - size / 2) + 'px',
            background: 'rgba(255,255,255,.35)',
            transform: 'scale(0)',
            animation: 'rippleAnim .55s linear',
            pointerEvents: 'none'
        });
        if (getComputedStyle(this).position === 'static') this.style.position = 'relative';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add keyframe for ripple dynamically
const style = document.createElement('style');
style.textContent = '@keyframes rippleAnim { to { transform: scale(2.5); opacity: 0; } }';
document.head.appendChild(style);
