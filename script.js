(() => {
    const nav = document.getElementById('nav');
    const toggle = document.querySelector('.nav__toggle');
    const menu = document.getElementById('nav-menu');

    const onScroll = () => {
        nav.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    toggle.addEventListener('click', () => {
        const open = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Open menu');
        });
    });

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const form = document.getElementById('contact-form');
    const status = document.getElementById('cf-status');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            status.className = 'contact__status';
            status.textContent = '';

            const name = form.name.value.trim();
            const email = form.email.value.trim();
            const message = form.message.value.trim();
            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (!name || !emailOk || !message) {
                status.classList.add('is-error');
                status.textContent = 'Please fill in your name, a valid email, and a message.';
                return;
            }

            status.classList.add('is-success');
            status.textContent = '¡Gracias! Your message has been received — we will be in touch soon.';
            form.reset();
        });
    }

    const io = ('IntersectionObserver' in window)
        ? new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
        : null;

    const revealSelectors = [
        '.about__copy', '.about__media',
        '.service', '.gallery__item',
        '.contact__info', '.contact__form', '.section__head'
    ];
    revealSelectors.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => {
            el.classList.add('reveal');
            if (io) io.observe(el); else el.classList.add('is-visible');
        });
    });
})();
