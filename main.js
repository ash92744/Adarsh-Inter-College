/* ============================================================
   ADARSH INTER COLLEGE — main.js
   Small vanilla-JS enhancements. All existing functionality
   (menu toggle, Gmail compose forms, map) is untouched.
   ============================================================ */
(function () {
    'use strict';

    /* ---------- Sticky navbar: subtle shadow once scrolled ---------- */
    var nav = document.querySelector('nav.navTop');
    function onScroll() {
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu (same .active class as before) ---------- */
    var menuBtn = document.getElementById('menu-btn');
    var menuClose = document.getElementById('menu-close');
    var menuList = document.querySelector('nav .navigation ul');

    if (menuBtn && menuList) {
        menuBtn.addEventListener('click', function () {
            menuList.classList.add('active');
        });
        // Keyboard support for the menu button
        menuBtn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                menuList.classList.add('active');
            }
        });
    }
    if (menuClose && menuList) {
        menuClose.addEventListener('click', function () {
            menuList.classList.remove('active');
        });
    }
    // Close the menu after tapping a link (mobile)
    if (menuList) {
        menuList.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                menuList.classList.remove('active');
            });
        });
    }

    /* ---------- Gentle scroll-reveal (IntersectionObserver) ---------- */
    var revealEls = document.querySelectorAll(
        '.fea-box, .profiles, #photo-gallery .gallery, ' +
        '#about-container .about-img, #about-container .about-text, ' +
        '#contact .getin, #contact .form, .footer-col'
    );
    if ('IntersectionObserver' in window && revealEls.length) {
        revealEls.forEach(function (el) { el.classList.add('reveal'); });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { io.observe(el); });
    }

    /* ---------- Gallery lightbox ---------- */
    var gallery = document.querySelector('.gallery');
    if (gallery) {
        var lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Photo preview');
        var bigImg = document.createElement('img');
        bigImg.alt = '';
        lightbox.appendChild(bigImg);
        document.body.appendChild(lightbox);

        function closeLightbox() {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
        }

        lightbox.addEventListener('click', closeLightbox);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeLightbox();
        });

        gallery.addEventListener('click', function (e) {
            var img = e.target.closest('img');
            if (!img) return;
            bigImg.src = img.src;
            bigImg.alt = img.alt;
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }
})();
