/* ============================================
   DINDA HOMESTAY — script.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- NAVBAR: transparent → solid on scroll ----
    const navbar = document.getElementById('navbar');
    const scrollThreshold = 80;

    function updateNav() {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();

    // ---- HAMBURGER TOGGLE ----
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    // Close menu on link click
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        }
    });

    // ---- SCROLL FADE-IN ANIMATIONS ----
    const fadeTargets = document.querySelectorAll(
        '.about-grid, .room-card, .amenity, .gallery-item, .review-card, .contact-grid'
    );

    fadeTargets.forEach(el => el.classList.add('fade-in'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeTargets.forEach(el => observer.observe(el));

    // ---- SMOOTH SCROLL for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---- BOOKING FORM → WhatsApp ----
    const bookingForm = document.getElementById('bookingForm');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const room = document.getElementById('room').value;
        const message = document.getElementById('message').value.trim();

        if (!name || !checkin || !checkout || !room) {
            alert('Mohon lengkapi semua field yang diperlukan.');
            return;
        }

        // Validate dates
        if (new Date(checkout) <= new Date(checkin)) {
            alert('Tanggal check-out harus setelah check-in.');
            return;
        }

        let waText = `Halo Dinda Homestay, saya ingin booking kamar.\n\n`;
        waText += `Nama: ${name}\n`;
        waText += `Check-in: ${checkin}\n`;
        waText += `Check-out: ${checkout}\n`;
        waText += `Tipe Kamar: ${room}\n`;

        if (message) {
            waText += `Pesan: ${message}\n`;
        }

        waText += `\nTerima kasih!`;

        const encoded = encodeURIComponent(waText);
        window.open(`https://wa.me/6281332560533?text=${encoded}`, '_blank');
    });

    // ---- Set min date for check-in/check-out ----
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');

    checkinInput.setAttribute('min', today);
    checkoutInput.setAttribute('min', today);

    checkinInput.addEventListener('change', () => {
        const nextDay = new Date(checkinInput.value);
        nextDay.setDate(nextDay.getDate() + 1);
        checkoutInput.setAttribute('min', nextDay.toISOString().split('T')[0]);

        // Clear checkout if before new min
        if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
            checkoutInput.value = '';
        }
    });

    // ---- COUNTER ANIMATION for hero stats ----
    function animateValue(element, start, end, suffix, duration) {
        let startTime = null;
        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            element.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    const statsSection = document.querySelector('.hero-stats');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                const statValues = statsSection.querySelectorAll('.stat-value');
                // Only animate the review count (26+)
                if (statValues[1]) {
                    animateValue(statValues[1], 0, 26, '+', 1200);
                }
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);

});
