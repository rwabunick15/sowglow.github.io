document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Dynamic Styling
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '0.8rem 8%';
            nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        } else {
            nav.style.padding = '1.2rem 8%';
            nav.style.boxShadow = 'none';
        }
    });

    // 2. Pro Form Interaction
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            
            // Modern success animation
            contactForm.style.opacity = '0';
            setTimeout(() => {
                contactForm.innerHTML = `
                    <div class="success-msg" style="animation: fadeInUp 0.5s forwards;">
                        <h2 style="color: var(--primary-green);">Thank you, ${name}!</h2>
                        <p>Our experts will be in touch shortly.</p>
                    </div>
                `;
                contactForm.style.opacity = '1';
            }, 400);
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Interactive Checklist Strike-through
    const checkboxes = document.querySelectorAll('.check-item input');
    
    checkboxes.forEach(box => {
        box.addEventListener('change', (e) => {
            const parent = e.target.parentElement;
            if (e.target.checked) {
                parent.style.textDecoration = 'line-through';
                parent.style.opacity = '0.5';
            } else {
                parent.style.textDecoration = 'none';
                parent.style.opacity = '1';
            }
        });
    });
});