// assets/js/about.js

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Hero Content Animation ---
    // Animate the headline and paragraph when the page loads
    gsap.from('.about-hero-content > *', {
        opacity: 0,
        y: 40, // Start 40px below final position
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2, // Animate h1 then p sequentially
        delay: 0.3
    });



});



// REPLACE the entire Mission & Values Animation block in about.js with this

    // --- 2. Pillars Section Animation ---
    const pillarsSection = document.querySelector('.pillars-section');
    if (pillarsSection) {

        // Animate the main header
        gsap.from('.pillars-header', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: pillarsSection,
                start: 'top 80%',
            }
        });

        // Animate the Mission & Vision cards
        gsap.to('.mission-vision-grid .pillar-card', {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
                trigger: '.mission-vision-grid',
                start: 'top 75%',
            }
        });

        // Animate the Core Values cards with their own trigger
        gsap.to('.core-values-grid .pillar-card', {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
                trigger: '.core-values-grid',
                start: 'top 80%',
            }
        });
    }





    // REPLACE your entire Team Section block in about.js with this

        // --- 3. TEAM SECTION (DEFINITIVE REDESIGN) ---
        const teamSection = document.querySelector('.team-section');
        if (teamSection) {

            // Animate the main header
            gsap.from('.team-intro-header > *', {
                opacity: 0, y: 30, stagger: 0.2,
                scrollTrigger: { trigger: '.team-intro-header', start: 'top 85%' }
            });

            // Animate each leader block as it scrolls into view
            gsap.utils.toArray('.leader-block').forEach(block => {
                const image = block.querySelector('.leader-image');
                const details = block.querySelector('.leader-details');
                const isReversed = block.querySelector('.leader-grid').classList.contains('reverse');

                gsap.from(image, {
                    x: isReversed ? 100 : -100, // Slide from opposite sides
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: block, start: 'top 70%' }
                });
                gsap.from(details.children, {
                    x: isReversed ? -100 : 100,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    stagger: 0.1,
                    scrollTrigger: { trigger: block, start: 'top 70%' }
                });
            });

            // Tabs Logic
            const tabsNav = document.querySelector('.tabs-nav');
            if (tabsNav) {
                const tabPanels = document.querySelectorAll('.tab-panel');
                tabsNav.addEventListener('click', (e) => {
                    if (e.target.matches('.tab-btn')) {
                        tabsNav.querySelector('.active').classList.remove('active');
                        e.target.classList.add('active');
                        const targetId = e.target.dataset.tab;
                        tabPanels.forEach(panel => { panel.classList.remove('active'); if (panel.id === targetId) { panel.classList.add('active'); } });
                    }
                });
            }

            // Draggable Carousel Logic for Desktop
            document.querySelectorAll('.team-carousel-wrapper').forEach(wrapper => {
                let isDown = false, startX, scrollLeft;
                wrapper.addEventListener('mousedown', (e) => { isDown = true; wrapper.classList.add('grabbing'); startX = e.pageX - wrapper.offsetLeft; scrollLeft = wrapper.scrollLeft; });
                wrapper.addEventListener('mouseleave', () => { isDown = false; wrapper.classList.remove('grabbing'); });
                wrapper.addEventListener('mouseup', () => { isDown = false; wrapper.classList.remove('grabbing'); });
                wrapper.addEventListener('mousemove', (e) => {
                    if (!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - wrapper.offsetLeft;
                    const walk = (x - startX) * 2; // Scroll faster
                    wrapper.scrollLeft = scrollLeft - walk;
                });
            });
        }