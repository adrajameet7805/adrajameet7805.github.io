document.addEventListener('DOMContentLoaded', () => {
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

    if (hasGsap && !prefersReducedMotion) {
        document.documentElement.classList.add('gsap-ready');
        gsap.registerPlugin(ScrollTrigger);
        if (typeof ScrollToPlugin !== 'undefined') {
            gsap.registerPlugin(ScrollToPlugin);
        }
    }

    /* =========================================
       Page Loading Animation
    ========================================= */
    const loader = document.getElementById('page-loader');
    const dismissLoader = () => {
        if (loader && !loader.classList.contains('is-loaded')) {
            loader.classList.add('is-loaded');
        }
    };

    if (loader) {
        if (prefersReducedMotion) {
            dismissLoader();
        } else {
            setTimeout(dismissLoader, 420);
        }
        window.addEventListener('load', dismissLoader);
    }

    /* =========================================
       Scroll Progress, Navbar State & Back-To-Top
    ========================================= */
    const scrollProgress = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScrollUI = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${pct}%`;
        }
        if (navbar) {
            navbar.classList.toggle('is-scrolled', scrollTop > 40);
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', scrollTop > 420);
        }
    };

    window.addEventListener('scroll', handleScrollUI, { passive: true });
    handleScrollUI();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            if (hasGsap && typeof ScrollToPlugin !== 'undefined' && !prefersReducedMotion) {
                gsap.to(window, { duration: 0.8, scrollTo: { y: 0 }, ease: 'power3.inOut' });
            } else {
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
        });
    }

    /* =========================================
       Animated Typing Effect (Hero)
    ========================================= */
    const typingEl = document.getElementById('typing-text');
    if (typingEl && !prefersReducedMotion) {
        const phrases = [
            'Turning Data into Business Decisions',
            'Python, SQL & Excel Analytics',
            'Multimodal NLP & Sentiment Insights',
            'Machine Learning & BI Dashboards'
        ];
        let phraseIndex = 0;
        let charIndex = phrases[0].length;
        let isDeleting = true;

        const tickTyping = () => {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                charIndex--;
                typingEl.textContent = currentPhrase.slice(0, charIndex);
                if (charIndex <= 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    setTimeout(tickTyping, 320);
                    return;
                }
                setTimeout(tickTyping, 34);
            } else {
                charIndex++;
                typingEl.textContent = currentPhrase.slice(0, charIndex);
                if (charIndex >= currentPhrase.length) {
                    isDeleting = true;
                    setTimeout(tickTyping, 1900);
                    return;
                }
                setTimeout(tickTyping, 58);
            }
        };

        setTimeout(tickTyping, 1800);
    }

    /* =========================================
       Custom Cursor (High-Performance quickTo)
    ========================================= */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (!isTouchDevice && !prefersReducedMotion && hasGsap && cursorDot && cursorOutline) {
        document.body.classList.add('custom-cursor-active');

        const moveDotX = gsap.quickTo(cursorDot, 'x', { duration: 0.04, ease: 'power2.out' });
        const moveDotY = gsap.quickTo(cursorDot, 'y', { duration: 0.04, ease: 'power2.out' });
        const moveOutX = gsap.quickTo(cursorOutline, 'x', { duration: 0.16, ease: 'power2.out' });
        const moveOutY = gsap.quickTo(cursorOutline, 'y', { duration: 0.16, ease: 'power2.out' });

        window.addEventListener('mousemove', (e) => {
            moveDotX(e.clientX);
            moveDotY(e.clientY);
            moveOutX(e.clientX);
            moveOutY(e.clientY);
        }, { passive: true });

        const interactiveEls = document.querySelectorAll('a, button, .premium-card, .filter-btn');
        interactiveEls.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursorOutline, {
                    scale: 1.65,
                    borderColor: 'rgba(34, 211, 238, 0.85)',
                    duration: 0.22
                });
            });
            el.addEventListener('mouseleave', () => {
                gsap.to(cursorOutline, {
                    scale: 1,
                    borderColor: 'rgba(6, 182, 212, 0.45)',
                    duration: 0.22
                });
            });
        });
    }

    /* =========================================
       GSAP Hero & Scroll-Triggered Section Reveals
    ========================================= */
    const sections = document.querySelectorAll('section[id]');

    if (hasGsap && !prefersReducedMotion) {
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.25 });

        heroTl
            .fromTo('.hero-badge', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, autoAlpha: 1 })
            .fromTo('.hero-title', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, autoAlpha: 1 }, '-=0.4')
            .fromTo('.hero-subtitle', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, autoAlpha: 1 }, '-=0.45')
            .fromTo('.hero-typing-wrap', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, autoAlpha: 1 }, '-=0.4')
            .fromTo('.hero-tagline', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, autoAlpha: 1 }, '-=0.4')
            .fromTo('.hero-buttons', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, autoAlpha: 1 }, '-=0.35')
            .fromTo('.hero-socials', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, autoAlpha: 1 }, '-=0.35')
            .fromTo('.hero-visual', { y: 26, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.85, autoAlpha: 1 }, '-=0.75');

        sections.forEach((sec) => {
            if (sec.id === 'home') return;
            const reveals = sec.querySelectorAll('.gs-reveal');
            if (reveals.length > 0) {
                gsap.fromTo(
                    reveals,
                    { y: 32, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        autoAlpha: 1,
                        duration: 0.75,
                        stagger: 0.09,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: sec,
                            start: 'top 84%',
                            once: true
                        }
                    }
                );
            }
        });
    }

    /* =========================================
       Animated Counters
    ========================================= */
    const counterEls = document.querySelectorAll('.counter-num');
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        if (Number.isNaN(target)) return;
        if (prefersReducedMotion) {
            el.textContent = String(target);
            return;
        }

        const startVal = target > 100 ? target - 30 : 0;
        const duration = 1100;
        const startTime = performance.now();

        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(startVal + (target - startVal) * eased);
            el.textContent = String(current);
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = String(target);
            }
        };

        requestAnimationFrame(step);
    };

    if (counterEls.length > 0 && 'IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.4 }
        );
        counterEls.forEach((el) => counterObserver.observe(el));
    }

    /* =========================================
       Mobile Navigation Toggle
    ========================================= */
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.nav-links');

    const closeMobileNav = () => {
        if (!mobileNav || !hamburger) return;
        mobileNav.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    };

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileNav.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar') && mobileNav.classList.contains('active')) {
                closeMobileNav();
            }
        });
    }

    /* =========================================
       Smooth Scrolling & Active Nav Highlighting
    ========================================= */
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId.length <= 1) return;

            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            e.preventDefault();
            closeMobileNav();

            if (hasGsap && typeof ScrollToPlugin !== 'undefined' && !prefersReducedMotion) {
                gsap.to(window, {
                    duration: 0.8,
                    scrollTo: { y: targetEl, offsetY: 75 },
                    ease: 'power3.inOut'
                });
            } else {
                const topOffset = targetEl.getBoundingClientRect().top + window.scrollY - 75;
                window.scrollTo({ top: topOffset, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
        });
    });

    const navItems = document.querySelectorAll('.nav-link');
    if ('IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.id;
                        navItems.forEach((item) => {
                            item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
        );
        sections.forEach((sec) => navObserver.observe(sec));
    }

    /* =========================================
       Skills Category Filter
    ========================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-filter');

            filterBtns.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            const visibleCards = [];
            skillCards.forEach((card) => {
                const matches = category === 'all' || card.getAttribute('data-category') === category;
                card.classList.toggle('is-hidden', !matches);
                if (matches) visibleCards.push(card);
            });

            if (hasGsap && !prefersReducedMotion && visibleCards.length > 0) {
                gsap.fromTo(
                    visibleCards,
                    { y: 12, opacity: 0 },
                    { y: 0, opacity: 1, autoAlpha: 1, duration: 0.3, stagger: 0.035, ease: 'power2.out' }
                );
                ScrollTrigger.refresh();
            }
        });
    });

    /* =========================================
       Premium Card Glow & Subtle Tilt
    ========================================= */
    const cards = document.querySelectorAll('.premium-card:not(.resume-dialog)');
    cards.forEach((card) => {
        const glow = card.querySelector('.card-glow');

        card.addEventListener('mousemove', (e) => {
            if (!hasGsap || prefersReducedMotion) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (glow) {
                gsap.to(glow, {
                    x: x - rect.width / 2,
                    y: y - rect.height / 2,
                    duration: 0.12,
                    ease: 'none'
                });
            }

            if (!isTouchDevice) {
                const normX = (x / rect.width - 0.5) * 2;
                const normY = (y / rect.height - 0.5) * 2;

                gsap.to(card, {
                    rotateY: normX * 4,
                    rotateX: -normY * 4,
                    duration: 0.4,
                    ease: 'power2.out',
                    transformPerspective: 1000
                });
            }
        });

        card.addEventListener('mouseleave', () => {
            if (!hasGsap || prefersReducedMotion) return;
            if (glow) gsap.to(glow, { x: 0, y: 0, duration: 0.3 });
            if (!isTouchDevice) {
                gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.45, ease: 'power2.out' });
            }
        });
    });

    /* =========================================
       Magnetic Button Hover Effect
    ========================================= */
    const magneticButtons = document.querySelectorAll('.btn:not(.btn-outline-status)');
    if (!isTouchDevice && !prefersReducedMotion && hasGsap) {
        magneticButtons.forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const bx = e.clientX - rect.left - rect.width / 2;
                const by = e.clientY - rect.top - rect.height / 2;

                gsap.to(btn, { x: bx * 0.18, y: by * 0.18, duration: 0.28, ease: 'power3.out' });
            });
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.35)' });
            });
        });
    }

    /* =========================================
       Resume Modal (Preview & Print to PDF)
    ========================================= */
    const openResumeBtn = document.getElementById('open-resume-btn');
    const resumeModal = document.getElementById('resume-modal');
    const printResumeBtn = document.getElementById('print-resume-btn');
    const closeResumeTriggers = document.querySelectorAll('[data-close-resume]');

    const closeResumeModal = () => {
        if (!resumeModal) return;
        resumeModal.hidden = true;
        document.body.style.overflow = '';
    };

    if (openResumeBtn && resumeModal) {
        openResumeBtn.addEventListener('click', () => {
            resumeModal.hidden = false;
            document.body.style.overflow = 'hidden';
        });

        closeResumeTriggers.forEach((el) => el.addEventListener('click', closeResumeModal));
    }

    if (printResumeBtn) {
        printResumeBtn.addEventListener('click', () => {
            window.print();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileNav();
            closeResumeModal();
        }
    });

    /* =========================================
       Copy-to-Clipboard Buttons
    ========================================= */
    const copyBtns = document.querySelectorAll('.copy-btn');
    copyBtns.forEach((btn) => {
        btn.addEventListener('click', async () => {
            const text = btn.getAttribute('data-copy');
            if (!text) return;
            try {
                await navigator.clipboard.writeText(text);
                const icon = btn.querySelector('i');
                btn.classList.add('copied');
                if (icon) icon.className = 'fas fa-check';
                setTimeout(() => {
                    btn.classList.remove('copied');
                    if (icon) icon.className = 'far fa-copy';
                }, 1800);
            } catch {
                // Clipboard unavailable in restricted context; anchor link remains usable.
            }
        });
    });

    /* =========================================
       Static Contact Form (Mailto Composer)
    ========================================= */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.submit-btn');
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            const senderName = nameInput ? nameInput.value.trim() : '';
            const senderEmail = emailInput ? emailInput.value.trim() : '';
            const messageBody = messageInput ? messageInput.value.trim() : '';

            const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Visitor'}`);
            const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageBody}`);

            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Opening Email Client...';
            btn.disabled = true;

            window.location.href = `mailto:adrajameet7805@gmail.com?subject=${subject}&body=${body}`;
            form.reset();

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.disabled = false;
            }, 2500);
        });
    }
});
