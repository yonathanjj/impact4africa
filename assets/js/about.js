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

          // --- Leadership Section Animation (Restored) ---
          gsap.utils.toArray('.leader-block').forEach(block => {
              const image = block.querySelector('.leader-image');
              const details = block.querySelector('.leader-details');
              const isReversed = block.querySelector('.leader-grid').classList.contains('reverse');

              gsap.from(image, {
                  x: isReversed ? 100 : -100,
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

          // --- Core Teams Animation (Redesigned) ---
          gsap.utils.toArray('.core-team-group').forEach(group => {
              gsap.from(group.querySelectorAll('.team-member-card'), {
                  opacity: 0,
                  y: 50,
                  duration: 0.8,
                  stagger: 0.1,
                  ease: 'power3.out',
                  scrollTrigger: {
                      trigger: group,
                      start: 'top 80%'
                  }
              });
          });

          // --- Experts Section Animation (Updated) ---
          const expertsSection = document.querySelector('.experts-section');
          if(expertsSection) {
              const tlExperts = gsap.timeline({
                  scrollTrigger: {
                      trigger: expertsSection,
                      start: 'top 75%'
                  }
              });
              tlExperts.from('.experts-text h2', { opacity: 0, x: -50, duration: 1, ease: 'power3.out' })
                       .from('.expert-placeholder', {
                           opacity: 0,
                           scale: 0.5,
                           stagger: 0.04, /* Faster stagger for more items */
                           ease: 'back.out(1.7)'
                       }, '-=0.5');
          }
      }