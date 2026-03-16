// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Ensure particles.js initializes only when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Preloader ---
    const loaderText = document.getElementById('loader-text');
    const loaderBar = document.getElementById('loader-bar');
    const preloader = document.querySelector('.preloader');
    
    let progress = 0;
    const updateLoader = () => {
        progress += Math.floor(Math.random() * 10) + 1;
        if (progress > 100) progress = 100;
        
        loaderText.textContent = `${progress}%`;
        loaderBar.style.width = `${progress}%`;
        
        if (progress < 100) {
            setTimeout(updateLoader, Math.random() * 50 + 30);
        } else {
            // Once loaded, fade out and start entrance animations
            gsap.to(preloader, {
                yPercent: -100,
                duration: 1,
                ease: "power4.inOut",
                delay: 0.5,
                onComplete: () => {
                    initHeroAnimations();
                }
            });
        }
    };
    updateLoader();

    // --- 2. Custom Cursor ---
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    
    // Smooth follow
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Immediate jump for dot
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });
    
    // Request animation frame for smooth outer circle delay
    const renderCursor = () => {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        requestAnimationFrame(renderCursor);
    };
    renderCursor();
    
    // Hover Effects
    const hoverTargets = document.querySelectorAll('.hover-target, a, button');
    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            cursor.classList.add('hovering');
            cursorDot.classList.add('hovering');
        });
        target.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovering');
            cursorDot.classList.remove('hovering');
        });
    });

    // --- 3. Navigation Scroll Effect ---
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');
    
    let menuOpen = false;
    hamburger.addEventListener('click', () => {
        menuOpen = !menuOpen;
        if(menuOpen) {
            mobileMenu.classList.add('active');
            hamburger.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            mobileMenu.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            menuOpen = false;
        });
    });

    // --- 4. Particles JS Configuration ---
    particlesJS('particles-js', {
        particles: {
            number: { value: 60, density: { enable: true, value_area: 800 } },
            color: { value: "#3b82f6" },
            shape: { type: "circle" },
            opacity: { value: 0.3, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: "#3b82f6", opacity: 0.1, width: 1 },
            move: { enable: true, speed: 2, direction: "none", random: true, straight: false, out_mode: "out", bounce: false }
        },
        interactivity: {
            detect_on: "canvas",
            events: { onhover: { enable: true, mode: "grab" }, onclick: { enable: true, mode: "push" }, resize: true },
            modes: { grab: { distance: 140, line_linked: { opacity: 0.5 } }, push: { particles_nb: 4 } }
        },
        retina_detect: true
    });

    // --- 5. Typing Effect for Hero ---
    const roles = ["SQL | Excel | Power BI | Python"];
    let mainTl = gsap.timeline({ repeat: -1 });
    
    roles.forEach(role => {
        let tl = gsap.timeline({ repeat: 1, yoyo: true, repeatDelay: 1 });
        tl.to('#typewriter', { duration: role.length * 0.1, text: role, ease: "none" });
        mainTl.add(tl);
    });

    // --- 6. Initial Entrance GSAP ---
    function initHeroAnimations() {
        gsap.from(".reveal-up", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            clearProps: "all"
        });
    }

    // --- 7. ScrollReveal Elements using ScrollTrigger ---
    // Sections setup
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    // Left reveals (e.g., about image)
    const revealLefts = document.querySelectorAll('.reveal-left');
    revealLefts.forEach((el) => {
        gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 80%" },
            x: -50, opacity: 0, duration: 1, ease: "power3.out"
        });
    });

    // Right reveals
    const revealRights = document.querySelectorAll('.reveal-right');
    revealRights.forEach((el) => {
        gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 80%" },
            x: 50, opacity: 0, duration: 1, ease: "power3.out"
        });
    });

    // Staggered Up Reveals (Cards, Skills)
    const projectCards = document.querySelectorAll('.project-card');
    gsap.from(projectCards, {
        scrollTrigger: { trigger: ".projects-grid", start: "top 80%" },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out"
    });

    const skillCards = document.querySelectorAll('.skill-card');
    gsap.from(skillCards, {
        scrollTrigger: { trigger: ".skills-grid", start: "top 80%" },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "back.out(1.5)"
    });

    const certCards = document.querySelectorAll('.cert-card');
    gsap.from(certCards, {
        scrollTrigger: { trigger: ".cert-grid", start: "top 80%" },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out"
    });

    // --- 8. Specific Animations ---
    
    // Number Counters (About Section)
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        let target = parseInt(counter.getAttribute('data-target'));
        ScrollTrigger.create({
            trigger: counter,
            start: "top 85%",
            once: true,
            onEnter: () => {
                gsap.to(counter, {
                    innerHTML: target,
                    duration: 2,
                    snap: { innerHTML: 1 },
                    ease: "power2.out"
                });
            }
        });
    });

    // Skill Progress Bars
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        let width = bar.getAttribute('data-width');
        ScrollTrigger.create({
            trigger: bar.closest('.skills-grid'),
            start: "top 75%",
            once: true,
            onEnter: () => {
                bar.style.width = width;
            }
        });
    });

    // Timeline Fill Line
    const timelineLine = document.querySelector('.timeline-line');
    if (timelineLine) {
        gsap.to(timelineLine, {
            scrollTrigger: {
                trigger: ".timeline-container",
                start: "top center",
                end: "bottom center",
                scrub: true
            },
            "--after-height": "100%", // We modify variable or pseudo directly using GSAP plugin standard approaches
            onUpdate: function() {
                // Manually updating pseudo via inline style since GSAP can't directly target pseudo without css var
                timelineLine.style.setProperty('--after-height', this.progress() * 100 + '%');
            }
        });
        // We ensure css variable is used in stylesheet
        timelineLine.style.cssText = `
            &::after { height: var(--after-height, 0%); }
        `;
        // Better way to handle pseudo line fill:
        // Already styled height: 0% in css. Let's add a div inside if needed, or stick to ScrollTrigger scrub on a span
    }

    // Modal Logic
    const modal = document.getElementById("certModal");
    const modalImg = document.getElementById("certImage");
    const captionText = document.getElementById("certCaption");
    const closeModal = document.querySelector(".close-modal");

    window.openCertModal = function(imgSrc, caption) {
        modal.style.display = "flex"; // Use flex to center
        // small timeout to allow display:flex to apply before adding class for transition
        setTimeout(() => {
            modal.classList.add("show");
        }, 10);
        modalImg.src = imgSrc;
        captionText.innerHTML = caption;
    };

    if (closeModal) {
        closeModal.onclick = function() {
            modal.classList.remove("show");
            setTimeout(() => {
                modal.style.display = "none";
            }, 300); // match transition duration
        };
    }

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.classList.remove("show");
            setTimeout(() => {
                modal.style.display = "none";
            }, 300);
        }
    };

    // Set Copyright Year
    document.getElementById('year').textContent = new Date().getFullYear();

});
