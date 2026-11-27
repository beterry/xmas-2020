document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.gallery-card');

    cards.forEach(card => {
        // Random rotation between -3deg and 3deg. Keep this small: a tilted card's
        // corner swings into its neighbor, and the .gallery gap in the CSS must
        // cover the worst case (two neighbors tilted opposite ways).
        const rotation = Math.random() * 6 - 3;
        // Random translation between -5px and 5px
        const x = Math.random() * 10 - 5;
        const y = Math.random() * 10 - 5;

        card.style.setProperty('--rotate', `${rotation}deg`);
        card.style.setProperty('--translate-x', `${x}px`);
        // We don't set translate-y here because it conflicts with the scroll reveal
        // But we can add a small offset to the scroll reveal's target 0 if we wanted, 
        // but let's stick to X and Rotation for the "messy" look to avoid complexity.
    });
});
