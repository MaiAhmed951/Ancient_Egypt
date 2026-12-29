const langOptions = document.querySelectorAll('.lang-option');
const languageSwitcher = document.querySelector('.language-switcher');
const nav = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');

let currentLang = 'ar';

function updateLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    langOptions.forEach((btn) => {
        const active = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    languageSwitcher?.classList.toggle('english', currentLang === 'en');
}

langOptions.forEach((option) => {
    option.addEventListener('click', () => {
        updateLanguage(option.dataset.lang);
    });
});

updateLanguage('ar');

if (nav && navLinks) {
    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'menu-toggle';
    menuBtn.textContent = '☰';
    menuBtn.setAttribute('aria-label', 'القائمة / Menu');
    menuBtn.setAttribute('aria-expanded', 'false');

    nav.prepend(menuBtn);

    function setMenu(open) {
        navLinks.classList.toggle('menu-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.textContent = open ? '×' : '☰';
    }

    menuBtn.addEventListener('click', () => {
        setMenu(!navLinks.classList.contains('menu-open'));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('click', (event) => {
        if (!nav.contains(event.target)) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenu(false);
    });
}