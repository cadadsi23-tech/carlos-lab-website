document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    const contactForm = document.getElementById('contactForm');
    const bookingForm = document.getElementById('bookingForm');
    
    const checkResultsBtn = document.getElementById('checkResultsBtn');
    const bookingBtn = document.querySelector('a[href="#contacto"].btn-outline'); // Hero button
    const scheduleBtn = document.querySelector('.hero-btns a[href="#contacto"]'); // Fixed selector below
    
    const modals = document.querySelectorAll('.modal');
    const bookingModal = document.getElementById('bookingModal');
    const resultsModal = document.getElementById('resultsModal');
    const serviceDetailModal = document.getElementById('serviceDetailModal');
    const closeButtons = document.querySelectorAll('.close-modal');
    
    const searchBtn = document.getElementById('searchBtn');
    const resultsSearch = document.getElementById('resultsSearch');
    const resultsDisplay = document.getElementById('resultsDisplay');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.padding = '0';
            navbar.style.background = 'rgba(255, 255, 255, 0.8)';
        }
    });

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Modal Operations
    window.closeModal = () => {
        modals.forEach(m => m.classList.remove('active'));
        document.body.style.overflow = 'auto';
        // Reset results portal if closing
        setTimeout(() => {
            if(resultsSearch) resultsSearch.classList.remove('hidden');
            if(resultsDisplay) resultsDisplay.classList.add('hidden');
        }, 300);
    };

    const openModal = (modal) => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    // Service Detail Interaction
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const url = card.getAttribute('data-url');
            if (url) {
                window.location.href = url;
            }
        });
    });

    checkResultsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(resultsModal);
    });

    // Hero "Agendar Cita" button - change from scroll to modal
    const heroBookingBtn = document.querySelector('.hero-btns .btn-outline');
    if (heroBookingBtn) {
        heroBookingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(bookingModal);
        });
    }

    closeButtons.forEach(btn => btn.addEventListener('click', closeModal));
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) closeModal();
    });

    // Results Portal Logic (Mock)
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const code = document.getElementById('orderCode').value.trim();
            if (code) {
                searchBtn.textContent = 'Buscando...';
                searchBtn.disabled = true;
                
                setTimeout(() => {
                    resultsSearch.classList.add('hidden');
                    resultsDisplay.classList.remove('hidden');
                    searchBtn.textContent = 'Buscar';
                    searchBtn.disabled = false;
                }, 1200);
            } else {
                alert('Por favor ingrese un código de orden.');
            }
        });
    }

    // Booking Form logic
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = bookingForm.querySelector('button');
            btn.textContent = 'Procesando...';
            
            setTimeout(() => {
                alert('¡Cita Pre-agendada! Nos comunicaremos con usted para confirmar la hora exacta.');
                closeModal();
                btn.textContent = 'Confirmar Cita';
                bookingForm.reset();
            }, 1500);
        });
    }

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        if (anchor.id === 'checkResultsBtn') return; // Skip portal btn
        
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navLinks.classList.remove('active');
            }
        });
    });

    // Contact Form
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            setTimeout(() => {
                alert('¡Gracias! Su mensaje ha sido enviado con éxito.');
                btn.textContent = 'Enviar Mensaje';
                btn.disabled = false;
                contactForm.reset();
            }, 1500);
        });
    }

    // Reveal Animations using Intersection Observer
    const revealOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    document.querySelectorAll('.service-card, .about-text, .contact-card, .stat-item, .process-step').forEach(el => {
        el.classList.add('reveal-hidden');
        revealObserver.observe(el);
    });
});

// Dynamic Reveal Styles
const style = document.createElement('style');
style.textContent = `
    .reveal-hidden { opacity: 0; transform: translateY(30px); transition: all 0.8s ease-out; }
    .reveal-visible { opacity: 1; transform: translateY(0); }
    
    @media (max-width: 768px) {
        .nav-links.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 0;
            width: 100%;
            background: white;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            gap: 1.5rem;
            z-index: 999;
        }
    }
`;
document.head.appendChild(style);
