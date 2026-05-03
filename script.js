// Script per transizioni e interazioni

// Imposta il link attivo in base alla pagina attuale
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Effetto di transizione al click dei link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href.startsWith('#')) {
            e.preventDefault();

            // Aggiungi effetto fade-out
            document.querySelector('.page-container').style.animation = 'pageOut 0.4s ease-in forwards';

            setTimeout(() => {
                window.location.href = href;
            }, 400);
        }
    });
});

// Animazione fade-out per il caricamento
const style = document.createElement('style');
style.textContent = `
    @keyframes pageOut {
        0% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Gestione del form di contatto
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Ottieni i valori del form
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        // Crea il link mailto
        const mailtoLink = `mailto:fataleuorg@gmail.com?subject=Messaggio da ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0ADa: ${encodeURIComponent(email)}`;

        // Apri il client email
        window.location.href = mailtoLink;

        // Pulisci il form dopo l'invio
        setTimeout(() => {
            this.reset();
        }, 500);
    });
}

// Scroll animazione per gli elementi
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'none';
            entry.target.offsetHeight; // trigger reflow
            entry.target.style.animation = '';
        }
    });
}, observerOptions);

// Osserva tutti gli elementi animati
document.querySelectorAll('.player-card, .merch-card, .stat-card, .contact-card').forEach(el => {
    observer.observe(el);
});

// Effetto parallax sul hero
const hero = document.querySelector('.hero');
if (hero) {
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (hero) {
            hero.style.backgroundPosition = `center ${scrollY * 0.5}px`;
        }
    });
}

// Aggiungi effetto hover ai pulsanti
document.querySelectorAll('.merch-btn, .social-btn, .contact-btn, .submit-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });

    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Smooth scroll per i link interni
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Aggiungi animazione ai player card al hover
document.querySelectorAll('.player-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.5), inset 0 0 20px rgba(0, 212, 255, 0.1)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

// Log all'avvio
console.log('%c⚔️ Fatal Esports', 'color: #00d4ff; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #00d4ff;');
console.log('%cBenvenuto!', 'color: #c0c0c0; font-size: 14px;');
