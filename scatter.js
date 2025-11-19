document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.gallery-card');

    cards.forEach(card => {
        // Random rotation between -6deg and 6deg
        const rotation = Math.random() * 12 - 6;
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
