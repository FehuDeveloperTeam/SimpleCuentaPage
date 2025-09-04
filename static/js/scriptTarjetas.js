document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.team-member-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Inclinación en eje X (max 10 grados)
            const rotateY = ((x - centerX) / centerX) * 10;  // Inclinación en eje Y (max 10 grados)

            card.style.transform = `translateY(-5px) scale(1.03) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    });
});