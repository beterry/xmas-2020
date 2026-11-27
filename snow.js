document.addEventListener('DOMContentLoaded', () => {
    const snowContainer = document.createElement('div');
    snowContainer.id = 'snow-container';
    document.body.appendChild(snowContainer);

    const snowflakeCount = 30;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');

        // Randomize starting position
        snowflake.style.left = Math.random() * 100 + 'vw';

        // Randomize animation duration and delay for natural feel
        const animationDuration = Math.random() * 3 + 2; // between 2 and 5s
        const animationDelay = Math.random() * 5; // between 0 and 5s

        snowflake.style.animationDuration = `${animationDuration}s`;
        snowflake.style.animationDelay = `${animationDelay}s`;

        // Randomize size
        const size = Math.random() * 5 + 5; // between 5px and 10px
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;

        // Randomize opacity
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;

        snowContainer.appendChild(snowflake);
    }

    // Snow over the scripture and over the Christmas photo, not the photos between.
    // Narrow (one column): snow at the top until the first photo scrolls in.
    // Wide (two columns, scripture panel sticks beside the photos): snow stays
    // inside the scripture panel until the Christmas photo comes into view.
    const cards = document.querySelectorAll('.gallery-card');
    const first = cards[0];
    const last = cards[cards.length - 1];
    const panel = document.querySelector('.inner-content');
    const twoColumn = window.matchMedia('(min-width: 1001px)'); // matches 2026.css breakpoint
    let ticking = false;

    const update = () => {
        ticking = false;
        const h = window.innerHeight;
        const nearTop = first.getBoundingClientRect().top > h * 0.8;
        const nearEnd = last.getBoundingClientRect().top < h * 0.7;
        const inPanel = twoColumn.matches && panel && !nearEnd;

        if (inPanel) {
            const r = panel.getBoundingClientRect();
            const w = document.documentElement.clientWidth;
            snowContainer.style.clipPath =
                `inset(${r.top}px ${w - r.right}px ${h - r.bottom}px ${r.left}px round 8px)`;
        } else {
            snowContainer.style.clipPath = '';
        }
        snowContainer.classList.toggle('hidden', !(inPanel || nearTop || nearEnd));
    };

    const onScroll = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
});
