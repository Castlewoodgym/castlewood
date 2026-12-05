'use strict';

// ---------- Mobile menu ----------
const menu = document.querySelector('#menu-btn');
const navbar = document.querySelector('.header .navbar');

function closeMenu() {
    if (!menu || !navbar) return;
    menu.classList.remove('fa-times');
    menu.classList.add('fa-bars');
    menu.setAttribute('aria-expanded', 'false');
    navbar.classList.remove('active');
}

if (menu && navbar) {
    menu.addEventListener('click', () => {
        const open = navbar.classList.toggle('active');
        menu.classList.toggle('fa-times', open);
        menu.classList.toggle('fa-bars', !open);
        menu.setAttribute('aria-expanded', String(open));
    });

    // close menu after tapping a link
    navbar.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
}

// close menu on scroll only when it is open (avoids needless work on every scroll event)
window.addEventListener('scroll', () => {
    if (navbar && navbar.classList.contains('active')) closeMenu();
}, { passive: true });

// ---------- Sliders ----------
if (typeof Swiper !== 'undefined') {
    new Swiper('.home-slider', {
        spaceBetween: 20,
        effect: 'fade',
        grabCursor: true,
        loop: true,
        autoHeight: true,
        centeredSlides: true,
        autoplay: {
            delay: 7500,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.home-slider .swiper-pagination',
            clickable: true,
        },
    });

    new Swiper('.blogs-slider', {
        spaceBetween: 20,
        grabCursor: true,
        loop: false,
        autoplay: {
            delay: 7500,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.blogs-slider .swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            991: { slidesPerView: 3 },
        },
    });
}

// ---------- Header blur on scroll ----------
const header = document.querySelector('.header');
function onScrollHeader() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', onScrollHeader, { passive: true });
onScrollHeader();

// ---------- Scroll reveal + count-up numbers ----------
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealSelectors = [
        '.about .image', '.about .content', '.heading',
        '.features .box .content', '.pricing .information', '.pricing .plan',
        '.blogs-slider', '.footer .box', '.stat', '.trainer'
    ];
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(revealSelectors.join(',')).forEach((el) => {
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        el.style.transitionDelay = Math.min(siblings.indexOf(el), 4) * 0.12 + 's';
        el.classList.add('reveal');
        io.observe(el);
    });

    const countIO = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const end = parseInt(el.dataset.count, 10);
            const start = performance.now();
            const dur = 1200;
            (function tick(now) {
                const p = Math.min((now - start) / dur, 1);
                el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
                if (p < 1) requestAnimationFrame(tick);
            })(start);
            countIO.unobserve(el);
        });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(el => { el.textContent = '0'; countIO.observe(el); });
}
