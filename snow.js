document.addEventListener('DOMContentLoaded', () => {
    const snowContainer = document.createElement('div');
    snowContainer.id = 'snow-container';
    document.body.appendChild(snowContainer);

    const snowflakeCount = 50;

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
});
