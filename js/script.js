// Script for Portfolio Interactions

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Sticky Navigation
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       Typing Effect (Removed)
       ========================================================================== */
    // The previous design used a typing effect which is not needed in the Pollio theme.

    /* ==========================================================================
       Scroll Reveal Animation
       ========================================================================== */
    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        var windowHeight = window.innerHeight;
        var elementVisible = 150;

        reveals.forEach((reveal) => {
            var elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }

    // Trigger on load and on scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // init

    /* ==========================================================================
       About Section Tabs
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                tabBtns.forEach(t => {
                    t.classList.remove('active', 'text-accent');
                    t.classList.add('text-muted');
                });
                
                // Add active to clicked
                btn.classList.add('active', 'text-accent');
                btn.classList.remove('text-muted');
                
                // You would add panel switching logic here if needed.
            });
        });
    }
});
