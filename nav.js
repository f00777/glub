// Mobile Hamburger Menu Script
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');

    if (!menuToggle || !mobileMenu) return;

    function openMenu() {
        mobileMenu.classList.remove('translate-x-full');
        mobileMenu.classList.add('translate-x-0');
        mobileMenuOverlay.classList.remove('opacity-0', 'pointer-events-none');
        mobileMenuOverlay.classList.add('opacity-100');
        menuIcon.textContent = 'close';
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        mobileMenu.classList.remove('translate-x-0');
        mobileMenu.classList.add('translate-x-full');
        mobileMenuOverlay.classList.remove('opacity-100');
        mobileMenuOverlay.classList.add('opacity-0', 'pointer-events-none');
        menuIcon.textContent = 'menu';
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', function() {
        const isOpen = mobileMenu.classList.contains('translate-x-0');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    mobileMenuOverlay.addEventListener('click', closeMenu);

    // Toggle mobile submenus
    document.querySelectorAll('.mobile-submenu-toggle').forEach(function(toggle) {
        toggle.addEventListener('click', function() {
            const submenu = this.nextElementSibling;
            const arrow = this.querySelector('.mobile-arrow');
            if (submenu.classList.contains('hidden')) {
                submenu.classList.remove('hidden');
                arrow.style.transform = 'rotate(180deg)';
            } else {
                submenu.classList.add('hidden');
                arrow.style.transform = 'rotate(0deg)';
            }
        });
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('a:not(.mobile-submenu-toggle)').forEach(function(link) {
        link.addEventListener('click', closeMenu);
    });
});
