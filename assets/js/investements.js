// assets/js/investements.js

document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);

    // --- 1. Thesis Section Animation ---
    const thesisSection = document.querySelector('.thesis-section');
    if (thesisSection) {

        // Animate the main header
        gsap.from('.thesis-header h1', {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.thesis-header',
                start: 'top 85%',
            }
        });

        // Animate the three cards with a staggered effect
        gsap.to('.thesis-card', {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.2, // This makes them appear one by one
            scrollTrigger: {
                trigger: '.thesis-grid',
                start: 'top 80%',
            }
        });
    }

    // (Future animations for the Investments page will go here)

});




// Add this new code to the end of investements.js

    // --- 2. Risk Section Animation ---
    const riskSection = document.querySelector('.risk-section');
    if (riskSection) {

        // Animate the main header first
        gsap.from('.risk-header h2', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            scrollTrigger: {
                trigger: '.risk-header',
                start: 'top 85%'
            }
        });

        // Animate each risk item with a stagger effect
        gsap.from('.risk-item', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.2, // This makes them appear one by one
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.risk-list',
                start: 'top 80%'
            }
        });

        // Animate the final conclusion paragraph
        gsap.from('.risk-conclusion p', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            scrollTrigger: {
                trigger: '.risk-conclusion',
                start: 'top 85%'
            }
        });
    }







// REPLACE your entire previous Core Portfolio block in investements.js with this

    // --- 3. Core Portfolio Section (DEFINITIVE VERSION) ---
    const portfolioSection = document.querySelector('.core-portfolio-section');
    if (portfolioSection) {

        // --- Scroll-Reveal Animations ---
        gsap.from(portfolioSection.querySelector('.section-title'), { opacity: 0, y: 30, scrollTrigger: { trigger: portfolioSection, start: 'top 80%' } });
        gsap.utils.toArray('.portfolio-project').forEach(project => {
            gsap.from(project, { opacity: 0, y: 50, duration: 1, scrollTrigger: { trigger: project, start: 'top 75%' } });
        });

        // --- Carousel Logic ---
        document.querySelectorAll('.project-carousel-wrapper').forEach(carousel => {
            const slides = carousel.querySelectorAll('.carousel-slide');
            const dotsContainer = carousel.querySelector('.carousel-dots');
            let currentIndex = 0;
            let intervalId;

            if (slides.length <= 1) return; // Don't init if only one slide

            slides.forEach((slide, index) => {
                const dot = document.createElement('button');
                dot.classList.add('carousel-dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => { goToSlide(index); resetInterval(); });
                dotsContainer.appendChild(dot);
            });

            const dots = dotsContainer.querySelectorAll('.carousel-dot');

            function goToSlide(index) {
                slides[currentIndex].classList.remove('active');
                dots[currentIndex].classList.remove('active');
                currentIndex = index;
                slides[currentIndex].classList.add('active');
                dots[currentIndex].classList.add('active');
            }

            function nextSlide() { goToSlide((currentIndex + 1) % slides.length); }
            function startInterval() { intervalId = setInterval(nextSlide, 4000); }
            function resetInterval() { clearInterval(intervalId); startInterval(); }
            startInterval();
        });

        // --- Modal Logic ---
        const openModalBtns = document.querySelectorAll('[data-modal-target]');
        const closeModalBtns = document.querySelectorAll('[data-close-modal]');

        function openModal(modal) {
            if (!modal) return;
            document.body.classList.add('modal-active');
            modal.classList.add('active');
            gsap.fromTo(modal.querySelector('.modal-box'),
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power3.out' }
            );
        }

        function closeModal(modal) {
            if (!modal) return;
            document.body.classList.remove('modal-active');
            gsap.to(modal.querySelector('.modal-box'), {
                opacity: 0, y: 30, duration: 0.3, ease: 'power2.in',
                onComplete: () => modal.classList.remove('active')
            });
        }

        openModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = document.querySelector(btn.dataset.modalTarget);
                openModal(modal);
            });
        });

        closeModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = btn.closest('.modal');
                closeModal(modal);
            });
        });
    }