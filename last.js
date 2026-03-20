// Sparkles generator
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.top = Math.random() * 100 + 'vh';
    sparkle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    document.querySelector('.magic-sparkles').appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 5000);
}
setInterval(createSparkle, 300);

// Floating Hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.setProperty('--start-x', (Math.random() * 200 - 100) + 'vw');
    heart.style.setProperty('--end-x', (Math.random() * 200 - 100) + 'vw');
    heart.style.setProperty('--delay', Math.random() * 5);
    document.querySelector('.floating-hearts').appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}
setInterval(createHeart, 1500);

// GSAP Animations on load
window.addEventListener('load', () => {
    gsap.from('.welcome h1', { opacity: 0, y: 50, duration: 1.5, ease: "back.out(1.7)" });
    gsap.from('.welcome p', { opacity: 0, y: 30, duration: 1.5, delay: 0.5, ease: "power2.out" });

    gsap.utils.toArray('.memory-card').forEach((card, i) => {
        gsap.from(card, {
            opacity: 0,
            y: 80,
            duration: 1.2,
            delay: i * 0.3,
            ease: "back.out(1.5)",
            scrollTrigger: {
                trigger: card,
                start: "top 85%"
            }
        });
    });

    gsap.from('.teddy-love img', {
        scale: 0.6,
        rotation: -10,
        opacity: 0,
        duration: 2,
        delay: 1,
        ease: "elastic.out(1, 0.4)"
    });

    gsap.from('.teddy-text', {
        opacity: 0,
        y: 40,
        duration: 1.5,
        delay: 2,
        ease: "power3.out"
    });
});