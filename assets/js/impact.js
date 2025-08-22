// assets/js/impact.js

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Hero Animation ---
    // Animate the main headline when the page loads
    gsap.from('.impact-hero-content h1', {
        opacity: 0,
        y: 30, // Start 30px below its final position
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3 // A small delay to ensure the page is ready
    });

    // (Future animations for other sections will be added here)

});




// --- 2. ESG Framework Scrolling Text Animation (TEXT STROKE EFFECT) ---
const frameworkSection = document.querySelector('.esg-framework-section');
if (frameworkSection) {

    gsap.from(frameworkSection.querySelector('.section-title'), {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
            trigger: frameworkSection,
            start: 'top 80%',
        }
    });

    const spans = frameworkSection.querySelectorAll('.scrolling-text span');

    spans.forEach((span) => {
        gsap.to(span, {
            // The magic: Animate the fill color from transparent to solid
            color: 'var(--text-color)', // Animate to the final text color

            scrollTrigger: {
                trigger: span,
                start: 'top 80%',
                end: 'bottom 60%',
                scrub: 1, // Link smoothly to the scrollbar
                // markers: true,
            }
        });
    });
}








// REPLACE your entire previous SDG section block in about.js with this

    // --- 3. SDG Section Animation ---
    const sdgSection = document.querySelector('.sdg-section');
    if (sdgSection) {

        // Animate the section title
        gsap.from(sdgSection.querySelector('.section-title'), {
            opacity: 0,
            y: 30,
            duration: 0.8,
            scrollTrigger: {
                trigger: sdgSection,
                start: 'top 80%',
            }
        });

        // Animate the SDG items with a staggered effect
        gsap.to('.sdg-item', {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1, // This makes them appear one by one
            scrollTrigger: {
                trigger: '.sdg-grid',
                start: 'top 75%'
            }
        });
    }










    // REPLACE your entire previous Report Section block in impact.js with this

        // --- 4. Report Section Animation (Cinematic Redesign) ---
        const reportSection = document.querySelector('.report-section');
        if (reportSection) {

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: reportSection,
                    start: 'top 60%', // Start the animation when the section is a bit more in view
                }
            });

            // The animation sequence
            tl.from('.report-info > *', {
                x: -50, // Slide in from the left
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                stagger: 0.15
            })
            .from('.report-image', {
                x: 50, // Slide in from the right
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out'
            }, "-=0.8"); // Overlap the animations for a smoother, connected feel
        }

