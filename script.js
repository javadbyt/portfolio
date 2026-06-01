document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = navLinks.querySelectorAll('a');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }
        });
    });
    const langBtn = document.getElementById('langBtn');
    let currentLang = 'fa';
    langBtn.addEventListener('click', () => {
        currentLang = (currentLang === 'fa') ? 'en' : 'fa';
        const body = document.body;
        if (currentLang === 'en') {
            body.classList.remove('fa');
            body.classList.add('en');
            body.setAttribute('lang', 'en');
            body.setAttribute('dir', 'ltr');
            langBtn.textContent = 'فا';
        } else {
            body.classList.remove('en');
            body.classList.add('fa');
            body.setAttribute('lang', 'fa');
            body.setAttribute('dir', 'rtl');
            langBtn.textContent = 'EN';
        }
        if (window.innerWidth <= 768) {
            navLinks.classList.remove('active');
        }
    });
});
