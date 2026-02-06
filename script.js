// ===== DUPLICATE BREAKING NEWS FOR SEAMLESS LOOP =====
const breakingText = document.querySelector('.breaking-text');
const originalContent = breakingText.innerHTML;
breakingText.innerHTML = originalContent + originalContent;

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

// Story cards animation
const storyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            storyObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.story-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    storyObserver.observe(card);
});

// Mini cards animation
const miniObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 80);
            miniObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.mini-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateX(-30px)';
    card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    miniObserver.observe(card);
});

// ===== NEWSLETTER FORM =====
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.querySelector('.newsletter-input');
    const button = document.querySelector('.newsletter-submit');
    
    const originalText = button.textContent;
    button.textContent = 'Subscribed!';
    button.style.background = '#10B981';
    input.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
        input.disabled = false;
        input.value = '';
    }, 3000);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || !href) return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== HERO PARALLAX =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < 800) {
        hero.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// ===== NAV SHADOW ON SCROLL =====
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    } else {
        nav.style.boxShadow = 'none';
    }
});

// ===== CONSOLE BRANDING =====
console.log('%c PULSE ', 'background: #FF6B6B; color: white; font-size: 24px; padding: 12px; font-family: "Archivo Black", sans-serif; letter-spacing: -1px;');
console.log('Independent journalism for the digital age 📰');
