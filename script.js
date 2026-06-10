document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.getElementById('navbar');
    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const offset = 80;
                const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        });
    });

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) counterObserver.observe(statsSection);

    function animateCounters() {
        document.querySelectorAll('.stat-number').forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const duration = 2000;
            const startTime = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(easeOut * target);

                counter.textContent = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
        });
    }

    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.addEventListener('click', () => {
            featureItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    let featureIndex = 0;
    setInterval(() => {
        featureIndex = (featureIndex + 1) % featureItems.length;
        featureItems.forEach(i => i.classList.remove('active'));
        featureItems[featureIndex].classList.add('active');
    }, 4000);

    const form = document.getElementById('signupForm');
    const successEl = document.getElementById('signupSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();

        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const role = document.getElementById('role').value;

        let isValid = true;

        if (!name) {
            showError('fullName', 'nameError', 'Please enter your full name.');
            isValid = false;
        } else if (name.length < 2) {
            showError('fullName', 'nameError', 'Name must be at least 2 characters.');
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showError('email', 'emailError', 'Please enter your email address.');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('email', 'emailError', 'Please enter a valid email address.');
            isValid = false;
        }

        if (!role) {
            showError('role', 'roleError', 'Please select your role.');
            isValid = false;
        }

        if (!isValid) return;

        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');

        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-flex';

        setTimeout(() => {
            form.style.display = 'none';
            successEl.style.display = 'block';
        }, 1500);
    });

    document.getElementById('fullName').addEventListener('blur', function () {
        const val = this.value.trim();
        if (val && val.length < 2) {
            showError('fullName', 'nameError', 'Name must be at least 2 characters.');
        } else {
            clearError('fullName', 'nameError');
        }
    });

    document.getElementById('email').addEventListener('blur', function () {
        const val = this.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (val && !emailRegex.test(val)) {
            showError('email', 'emailError', 'Please enter a valid email address.');
        } else {
            clearError('email', 'emailError');
        }
    });

    function showError(inputId, errorId, message) {
        document.getElementById(inputId).classList.add('error');
        document.getElementById(errorId).textContent = message;
    }

    function clearError(inputId, errorId) {
        document.getElementById(inputId).classList.remove('error');
        document.getElementById(errorId).textContent = '';
    }

    function clearErrors() {
        ['fullName', 'email', 'role'].forEach(id => {
            document.getElementById(id).classList.remove('error');
        });
        ['nameError', 'emailError', 'roleError'].forEach(id => {
            document.getElementById(id).textContent = '';
        });
    }

    window.addEventListener('mousemove', (e) => {
        const shapes = document.querySelectorAll('.hero-bg-shapes .shape');
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        shapes.forEach((shape, i) => {
            const speed = (i + 1) * 8;
            shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    }, { passive: true });

});
