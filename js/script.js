document.addEventListener('DOMContentLoaded', () => {
    // ==============================
    // 1. Preloader
    // ==============================
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 1000);
        }, 1500);
    });

    // Fallback if load event doesn't fire
    setTimeout(() => {
        if (preloader.style.display !== 'none') {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 1000);
        }
    }, 4000);

    // ==============================
    // 2. Custom Cursor
    // ==============================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Cursor hover effects
    document.querySelectorAll('a, button, .service-card, .gallery-item').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '80px';
            cursorOutline.style.height = '80px';
            cursorOutline.style.backgroundColor = 'rgba(183, 110, 121, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '50px';
            cursorOutline.style.height = '50px';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });

    // ==============================
    // 3. Scroll Progress & Sticky Header
    // ==============================
    const header = document.getElementById('header');
    const scrollProgress = document.querySelector('.scroll-progress');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Scroll Progress
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + "%";

        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Active Link Highlight
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // ==============================
    // 4. Smooth Scroll for Links
    // ==============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==============================
    // 5. Fade-Up Intersection Observer
    // ==============================
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

    // ==============================
    // 6. Counter Animation
    // ==============================
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-value'));
        const duration = 2500;
        const stepTime = 30;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target + (target >= 10 ? '+' : '');
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current);
            }
        }, stepTime);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !countersStarted) {
            countersStarted = true;
            statNumbers.forEach(num => animateCounter(num));
        }
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) counterObserver.observe(statsSection);

    // ==============================
    // 7. Hero Parallax Effect
    // ==============================
    const heroBg = document.querySelector('.hero-bg img');
    window.addEventListener('scroll', () => {
        if (heroBg && window.innerWidth > 1024) {
            let offset = window.pageYOffset;
            heroBg.style.transform = `scale(1.1) translateY(${offset * 0.45}px)`;
        }
    });

    // ==============================
    // 8. Contact Form Simulation
    // ==============================
    const contactForm = document.getElementById('contact-form');
    const successMsg = document.getElementById('success-message');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');

            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.textContent = 'Designing your vision...';

            setTimeout(() => {
                contactForm.style.transition = 'all 0.5s ease';
                contactForm.style.opacity = '0';
                contactForm.style.transform = 'translateY(-20px)';

                setTimeout(() => {
                    contactForm.style.display = 'none';
                    successMsg.style.display = 'block';
                    successMsg.classList.add('fade-up', 'visible');
                }, 500);
            }, 2000);
        });
    }
});