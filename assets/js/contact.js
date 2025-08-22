// assets/js/contact.js

document.addEventListener('DOMContentLoaded', () => {

    gsap.registerPlugin(ScrollTrigger);

    // --- 1. Contact Hero & Form Animation ---
    const contactGrid = document.querySelector('.contact-grid');
    if (contactGrid) {
        gsap.from('.contact-info > *, .contact-form-wrapper > *', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
                trigger: contactGrid,
                start: 'top 80%'
            }
        });
    }

    // --- 2. Presence Section Animation ---
    const presenceSection = document.querySelector('.presence-section');
    if (presenceSection) {
        gsap.from('.presence-section .section-title, .presence-section .map-location', {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.2,
            scrollTrigger: {
                trigger: presenceSection,
                start: 'top 80%'
            }
        });
    }

    // --- 3. FAQ Accordion Logic & Animation ---
    const faqSection = document.querySelector('.faq-section');
    if (faqSection) {
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                // Close other open items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                // Toggle the clicked item
                item.classList.toggle('active');
            });
        });

        // Animate FAQ section on scroll
        gsap.from('.faq-section .section-title, .faq-item', {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
                trigger: faqSection,
                start: 'top 80%'
            }
        });
    }

});