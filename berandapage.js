// Animasi Counter menggunakan Intersection Observer
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-count');
            }
        });
    }, { 
        threshold: 0.1 
    });

    // Menargetkan semua elemen yang memiliki class .animate-count
    document.querySelectorAll('.animate-count').forEach(el => observer.observe(el));
});