// assets/js/media.js

document.addEventListener('DOMContentLoaded', () => {

    // Animate the portal panel on page load
    const portalPanel = document.querySelector('.portal-panel');

    if (portalPanel) {
        // Use a timeline for better control
        const tl = gsap.timeline({
            delay: 0.3 // Small delay to let page settle
        });

        tl.from(portalPanel, {
            opacity: 0,
            scale: 0.98,
            duration: 0.8,
            ease: 'power3.out'
        })
        .from('.portal-image-wrapper', {
            x: -50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.6") // Overlap animation for a smoother flow
        .from('.portal-form-wrapper > *', {
            x: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1
        }, "-=0.8"); // Overlap again
    }

});