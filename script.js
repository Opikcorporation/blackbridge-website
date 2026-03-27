/* ============================================
   BLACKBRIDGE PARTNERS — SCRIPT
   ============================================ */

(function () {
    'use strict';

    // --- Language Switcher ---
    var currentLang = 'en';

    function setLanguage(lang) {
        if (!TRANSLATIONS[lang]) return;
        currentLang = lang;
        var dict = TRANSLATIONS[lang];

        // Set dir and lang attributes
        if (lang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ar');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', lang);
        }

        // Translate text content
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        // Translate innerHTML (for elements with <br> etc.)
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        // Update active button
        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });
    }

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // --- Mobile navigation toggle ---
    var navToggle = document.getElementById('nav-toggle');
    var navLinks = document.getElementById('nav-links');

    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on any nav link or CTA click
    document.querySelectorAll('#nav-links a, .nav-cta').forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // --- Fade-in on scroll (Intersection Observer) ---
    var fadeTargets = document.querySelectorAll(
        '.section-header, .body-text, .body-text--lead, .stat-block, .stat, ' +
        '.step, .bridge-card, .compliance-card, .contact-block, ' +
        '.contact-disclaimer, .bridge-intro, .contact-main, .contact-details, ' +
        '.contact-cta, .highlight-block, .partner-stats, .whoweare-content, .trust-bar'
    );

    fadeTargets.forEach(function (el) {
        el.classList.add('fade-in');
    });

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.08 });

    fadeTargets.forEach(function (el) {
        observer.observe(el);
    });

    // --- Animated Counters ---
    function animateCounter(el, target, suffix, duration) {
        var start = 0;
        var startTime = null;
        var isFloat = target % 1 !== 0;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease out cubic
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = Math.round(eased * target);
            if (isFloat) current = (eased * target).toFixed(0);
            el.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                var text = el.textContent.trim();

                // Parse number and suffix
                var match = text.match(/^(\$?)([\d.]+)(.*)$/);
                if (match) {
                    var prefix = match[1];
                    var num = parseFloat(match[2]);
                    var suffix = match[3];
                    el.textContent = prefix + '0' + suffix;
                    animateCounter(el, num, suffix, 1800);
                    // Re-add prefix after animation
                    var origSuffix = suffix;
                    setTimeout(function () {
                        el.textContent = prefix + Math.round(num) + origSuffix;
                    }, 1850);
                }
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number, .partner-stat-number, .highlight-number').forEach(function (el) {
        counterObserver.observe(el);
    });

    // --- Nav theme: light/dark based on section behind ---
    var nav = document.getElementById('nav');
    var allSections = document.querySelectorAll('.hero, .section');

    function updateNavTheme() {
        var navBottom = nav.offsetHeight;
        var onLight = false;

        allSections.forEach(function (section) {
            var rect = section.getBoundingClientRect();
            if (rect.top < navBottom && rect.bottom > 0) {
                if (section.classList.contains('section--light')) {
                    onLight = true;
                }
            }
        });

        if (onLight) {
            nav.classList.add('nav--on-light');
        } else {
            nav.classList.remove('nav--on-light');
        }
    }

    window.addEventListener('scroll', updateNavTheme, { passive: true });
    updateNavTheme();

    // --- Active nav link highlight ---
    var sections = document.querySelectorAll('section[id]');

    function highlightNav() {
        var scrollY = window.scrollY + 200;
        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            var link = document.querySelector('.nav-links-desktop a[href="#' + id + '"]');
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    link.style.opacity = '1';
                    link.style.color = '#fff';
                } else {
                    link.style.opacity = '';
                    link.style.color = '';
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });

    // --- Staggered fade-in delays ---
    document.querySelectorAll('.step').forEach(function (step, i) {
        step.style.transitionDelay = (i * 0.08) + 's';
    });
    document.querySelectorAll('.bridge-card').forEach(function (card, i) {
        card.style.transitionDelay = (i * 0.12) + 's';
    });
    document.querySelectorAll('.compliance-card').forEach(function (card, i) {
        card.style.transitionDelay = (i * 0.1) + 's';
    });
    document.querySelectorAll('.contact-block').forEach(function (block, i) {
        block.style.transitionDelay = (i * 0.12) + 's';
    });

    // --- Section Parallax ---
    var parallaxSections = document.querySelectorAll('.section-header, .highlight-number, .stat-number');
    var parallaxTicking = false;
    window.addEventListener('scroll', function () {
        if (!parallaxTicking) {
            parallaxTicking = true;
            requestAnimationFrame(function () {
                parallaxSections.forEach(function (el) {
                    var rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        var offset = (rect.top - window.innerHeight / 2) * 0.04;
                        el.style.transform = 'translateY(' + offset + 'px)';
                    }
                });
                parallaxTicking = false;
            });
        }
    }, { passive: true });

    // --- Bridge cards 3D cursor effect ---
    document.querySelectorAll('.bridge-card').forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
            // Clear any staggered fade-in delay on first interaction
            card.style.transitionDelay = '0s';
            card.style.transition = 'transform 0.18s ease-out, border-color 0.22s ease-out';

            var rect = card.getBoundingClientRect();
            var x = e.clientX - rect.left;
            var y = e.clientY - rect.top;
            var centerX = rect.width / 2;
            var centerY = rect.height / 2;

            var rotateX = ((y - centerY) / centerY) * -8;
            var rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = 'perspective(900px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
        });

        card.addEventListener('mouseleave', function () {
            card.style.transform = '';
        });
    });

    // --- Hero parallax: title slides down-right + shrinks ---
    var heroTitle = document.querySelector('.hero-title');
    var heroDesc = document.querySelector('.hero-desc');
    var vh = window.innerHeight;
    var heroTicking = false;

    window.addEventListener('scroll', function () {
        if (!heroTicking) {
            heroTicking = true;
            requestAnimationFrame(function () {
                var scrollY = window.scrollY;
                if (scrollY < vh * 1.5) {
                    var progress = scrollY / vh;

                    if (heroTitle) {
                        var titleY = scrollY * 0.55;
                        var titleX = scrollY * 0.2;
                        var titleScale = 1 - progress * 0.45;
                        heroTitle.style.transform = 'translate(' + titleX + 'px, ' + titleY + 'px) scale(' + Math.max(titleScale, 0.4) + ')';
                        heroTitle.style.transformOrigin = 'left bottom';
                    }

                    if (heroDesc) {
                        var descOpacity = 1 - Math.min(progress * 2.2, 1);
                        heroDesc.style.opacity = Math.max(descOpacity, 0);
                    }
                }
                heroTicking = false;
            });
        }
    }, { passive: true });

})();
