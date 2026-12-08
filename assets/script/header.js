(function () {
    const header = document.querySelector('.header');
    if (!header) return;

    const burger = header.querySelector('.burger-button');
    const mobileMenu = header.querySelector('.mobile-menu');
    const closeBtn = header.querySelector('.mobile-menu__close');
    const alwaysWhite = header.hasAttribute('data-white');
    const DESKTOP = window.matchMedia('(min-width: 1200px)');

    const menuOpen = () => !!mobileMenu && mobileMenu.classList.contains('open');
    const updateBg = () => {
        header.classList.toggle('white', alwaysWhite || window.scrollY > 10 || menuOpen());
    };
    window.addEventListener('scroll', updateBg, { passive: true });
    updateBg();

    const setMenu = (open) => {
        if (!burger || !mobileMenu) return;
        mobileMenu.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
        mobileMenu.setAttribute('aria-hidden', String(!open));
        document.body.classList.toggle('menu-active', open);
        updateBg();
    };

    if (burger && mobileMenu) {
        burger.addEventListener('click', () => setMenu(true));
        if (closeBtn) closeBtn.addEventListener('click', () => setMenu(false));
        mobileMenu.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link) setMenu(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menuOpen()) setMenu(false);
        });
        DESKTOP.addEventListener('change', (e) => e.matches && setMenu(false));
    }

    const dropdownWrap = header.querySelector('.header__dropdown-wrap');
    const dropdownBtn = header.querySelector('.header__menu-btn');
    if (dropdownWrap && dropdownBtn) {
        const setDropdown = (open) => {
            dropdownWrap.classList.toggle('open', open);
            dropdownBtn.setAttribute('aria-expanded', String(open));
        };
        dropdownBtn.addEventListener('click', () => {
            setDropdown(!dropdownWrap.classList.contains('open'));
        });
        document.addEventListener('click', (e) => {
            if (!dropdownWrap.contains(e.target)) setDropdown(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setDropdown(false);
        });
    }
})();

Fancybox.bind("[data-fancybox]", {});
