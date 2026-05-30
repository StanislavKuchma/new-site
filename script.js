// Contact Form Submission Handling
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('.btn-submit');
    const originalText = btn.textContent;
    
    btn.textContent = 'Надсилаємо...';
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        alert('Дякуємо! Ваше повідомлення надіслано. Я зв’яжуся з вами найближчим часом.');
        btn.textContent = originalText;
        btn.disabled = false;
        e.target.reset();
    }, 1500);
});

// Simple Scroll Spy for Navbar background opacity
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        nav.style.padding = '5px 0';
    } else {
        nav.style.boxShadow = 'none';
        nav.style.padding = '15px 0';
    }
});