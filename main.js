/* ============================================================
   ADARSH INTER COLLEGE — main.js
   Small vanilla-JS enhancements. All existing functionality
   (menu toggle, Gmail compose forms, map) is untouched.
   ============================================================ */
(function () {
    'use strict';

    /* ---------- Mail compose helper (desktop: Gmail web, phone: mail app) ------
       The Gmail web-compose URL is unreliable on phones, so mobile devices get a
       mailto: link that opens their default mail app with the same pre-filled
       details. Desktop keeps the existing Gmail compose tab. */
    function isMobile() {
        return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent) ||
            (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    }

    window.aicOpenCompose = function (to, subject, body) {
        var gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) +
            '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        var mailtoUrl = 'mailto:' + encodeURIComponent(to) +
            '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        if (isMobile()) {
            window.location.href = mailtoUrl;
        } else {
            window.open(gmailUrl, '_blank');
        }
    };

    /* ---------- Sticky navbar: shadow + compact once scrolled ---------- */
    var nav = document.querySelector('nav.navTop');
    var toTop = null;

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        if (nav) nav.classList.toggle('scrolled', y > 10);
        if (toTop) toTop.classList.toggle('show', y > 600);
    }

    /* ---------- Back-to-top button ---------- */
    toTop = document.createElement('button');
    toTop.className = 'to-top';
    toTop.type = 'button';
    toTop.setAttribute('aria-label', 'Back to top');
    toTop.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
    toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(toTop);

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu (same .active class as before) ---------- */
    var menuBtn = document.getElementById('menu-btn');
    var menuClose = document.getElementById('menu-close');
    var menuList = document.querySelector('nav .navigation ul');

    function openMenu() {
        if (!menuList) return;
        menuList.classList.add('active');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        if (!menuList) return;
        menuList.classList.remove('active');
        document.body.classList.remove('menu-open');
    }

    if (menuBtn && menuList) {
        menuBtn.addEventListener('click', openMenu);
        menuBtn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openMenu();
            }
        });
    }
    if (menuClose && menuList) {
        menuClose.addEventListener('click', closeMenu);
    }
    if (menuList) {
        menuList.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', closeMenu);
        });
    }

    /* ---------- Gentle scroll-reveal with stagger ---------- */
    var revealEls = Array.prototype.slice.call(document.querySelectorAll(
        '.fea-box, .profiles, #photo-gallery .gallery, ' +
        '#about-container .about-img, #about-container .about-text, ' +
        '#contact .getin, #contact .form, .footer-col'
    ));

    if ('IntersectionObserver' in window && revealEls.length) {
        revealEls.forEach(function (el) {
            el.classList.add('reveal');
            // Stagger cards inside the same grid
            var parent = el.parentElement;
            var sibs = parent ? Array.prototype.filter.call(parent.children, function (c) {
                return c.classList && c.classList.contains('reveal');
            }) : [];
            var idx = sibs.indexOf(el);
            if (idx > 0) el.style.transitionDelay = Math.min(idx * 80, 320) + 'ms';
        });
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

    /* ---------- Gallery: wrap tiles for premium hover overlay ---------- */
    var gallery = document.querySelector('.gallery');
    if (gallery) {
        gallery.querySelectorAll('img').forEach(function (img) {
            if (img.parentElement.classList.contains('tile')) return;
            var tile = document.createElement('figure');
            tile.className = 'tile';
            img.parentNode.insertBefore(tile, img);
            tile.appendChild(img);
        });
    }

    /* ---------- Gallery lightbox (with caption + close button) ---------- */
    if (gallery) {
        var lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Photo preview');

        var closeBtn = document.createElement('button');
        closeBtn.className = 'lb-close';
        closeBtn.type = 'button';
        closeBtn.setAttribute('aria-label', 'Close preview');
        closeBtn.innerHTML = '&times;';

        var bigImg = document.createElement('img');
        bigImg.alt = '';

        var caption = document.createElement('div');
        caption.className = 'lb-caption';

        lightbox.appendChild(closeBtn);
        lightbox.appendChild(bigImg);
        lightbox.appendChild(caption);
        document.body.appendChild(lightbox);

        function closeLightbox() {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
        }

        closeBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            closeLightbox();
        });
        lightbox.addEventListener('click', closeLightbox);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeLightbox();
        });

        gallery.addEventListener('click', function (e) {
            var img = e.target.closest('img');
            if (!img) return;
            bigImg.src = img.src;
            bigImg.alt = img.alt;
            caption.textContent = img.alt;
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }
})();
