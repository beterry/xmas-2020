document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);

                // Cleanup after animation finishes to restore fast hover transitions
                setTimeout(() => {
                    entry.target.classList.remove('reveal', 'active');
                    // We need to keep opacity 1, which is default for div, 
                    // but we need to make sure --translate-y is reset if it was set by .active
                    // actually, removing .active removes the override, so it goes back to .gallery-card default (0)
                    // which is what we want.
                }, 800); // Match the CSS transition duration
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });
});
