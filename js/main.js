document.addEventListener('DOMContentLoaded', () => {

    // ========================================
    // Nav — scroll effect
    // ========================================
    const nav = document.getElementById('nav');

    const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();

    // ========================================
    // Hero — fade-in on load (staggered)
    // ========================================
    window.addEventListener('load', () => {
        document.querySelectorAll('.hero .fade-in').forEach(el => el.classList.add('visible'));
    });

    // ========================================
    // Scroll reveal — all sections except hero
    // ========================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section:not(.hero) .fade-in').forEach(el => observer.observe(el));

    // ========================================
    // Hero — parallax + hover scale
    // ========================================
    const heroImage   = document.querySelector('.hero-image');
    const heroWrapper = document.querySelector('.hero-image-wrapper');
    const heroSection = document.querySelector('.hero');

    if (heroImage && heroWrapper) {
        let parallaxY = 0;
        let isHovered = false;

        const applyTransform = (animated) => {
            heroImage.style.transition = animated
                ? 'transform 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                : 'none';
            const scale = isHovered ? 'scale(1.05)' : 'scale(1)';
            heroImage.style.transform = `translateY(${parallaxY}px) ${scale}`;
        };

        window.addEventListener('scroll', () => {
            if (window.pageYOffset < heroSection.offsetHeight) {
                parallaxY = window.pageYOffset * 0.3;
                applyTransform(false);
            }
        }, { passive: true });

        heroWrapper.addEventListener('mouseenter', () => { isHovered = true;  applyTransform(true); });
        heroWrapper.addEventListener('mouseleave', () => { isHovered = false; applyTransform(true); });
    }

    // ========================================
    // Modal — image viewer with prev/next
    // ========================================
    const modal       = document.getElementById('modal');
    const modalImg    = modal.querySelector('.modal-img');
    const modalCap    = modal.querySelector('.modal-caption');
    const modalClose  = modal.querySelector('.modal-close');
    const modalBg     = modal.querySelector('.modal-bg');
    const modalPrev   = modal.querySelector('.modal-prev');
    const modalNext   = modal.querySelector('.modal-next');

    let gallery = [];
    let current = 0;

    const show = () => {
        const img = gallery[current];
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modalCap.textContent = img.dataset.caption || img.alt;
        modalPrev.classList.toggle('hidden', current === 0);
        modalNext.classList.toggle('hidden', current === gallery.length - 1);
    };

    const open = (imgs, index) => {
        gallery = imgs;
        current = index;
        show();
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const close = () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const prev = () => { if (current > 0)                  { current--; show(); } };
    const next = () => { if (current < gallery.length - 1) { current++; show(); } };

    // Gallery strips — each strip is its own navigation group
    document.querySelectorAll('.gallery-strip').forEach(strip => {
        const imgs = [...strip.querySelectorAll('img')];
        imgs.forEach((img, i) => img.addEventListener('click', () => open(imgs, i)));
    });

    // Other works — all images navigate together
    const otherImgs = [...document.querySelectorAll('.other-item img')];
    otherImgs.forEach((img, i) => img.addEventListener('click', () => open(otherImgs, i)));

    // Controls
    modalClose.addEventListener('click', close);
    modalBg.addEventListener('click', close);
    modalPrev.addEventListener('click', prev);
    modalNext.addEventListener('click', next);

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape')      close();
        if (e.key === 'ArrowLeft')   prev();
        if (e.key === 'ArrowRight')  next();
    });

    // ========================================
    // Mobile burger menu
    // ========================================
    const burger   = document.getElementById('nav-burger');
    const navLinks = document.getElementById('nav-links');

    burger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        burger.classList.toggle('open', isOpen);
        burger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            burger.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // ========================================
    // Smooth scroll for nav links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
