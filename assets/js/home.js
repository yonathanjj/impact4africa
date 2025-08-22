// assets/js/home.js
// NO CHANGES NEEDED: The JS logic is solid. The fixes were in HTML structure and CSS alignment.

// REPLACE the entire hero carousel block in home.js with this

    // =============================================
    // 1. HERO CAROUSEL LOGIC (CSS ANIMATION - FINAL)
    // =============================================
    const heroCarousel = document.querySelector('.hero-carousel');
    if (heroCarousel) {
        const slides = heroCarousel.querySelectorAll('.slide');
        const textSlides = heroCarousel.querySelectorAll('.text-slide');
        const progressBars = heroCarousel.querySelectorAll('.progress-bar');
        const slideDuration = 6; // seconds
        let currentIndex = 0;
        let progressTl; // GSAP timeline for the progress bar

        function goToSlide(newIndex) {
            // Prevent restarting if clicking the active slide
            if (newIndex === currentIndex && progressTl && progressTl.isActive()) return;

            if (progressTl) progressTl.kill(); // Stop the current animation

            // Remove active class from current items
            slides[currentIndex].classList.remove('active');
            textSlides[currentIndex].classList.remove('active');

            currentIndex = newIndex;

            // Add active class to new items. CSS will handle the animation.
            slides[currentIndex].classList.add('active');
            textSlides[currentIndex].classList.add('active');

            // Animate the progress bar for the new slide
            const progressBarInner = progressBars[currentIndex].querySelector('.progress-bar-inner');
            gsap.set('.progress-bar-inner', { width: '0%' }); // Reset all bars

            progressTl = gsap.to(progressBarInner, {
                width: '100%',
                duration: slideDuration,
                ease: 'linear',
                onComplete: () => {
                    const nextIndex = (currentIndex + 1) % slides.length;
                    goToSlide(nextIndex);
                }
            });
        }

        // --- EVENT LISTENERS ---
        progressBars.forEach((bar, index) => {
            bar.addEventListener('click', () => {
                goToSlide(index);
            });
        });

        // --- INITIALIZATION ---
        // Ensure the first slide is visible on page load before starting the animation loop
        slides[0].classList.add('active');
        textSlides[0].classList.add('active');
        goToSlide(0); // Start the carousel
    }




     // ===================================================
        // 2. NEW: INTRO SECTION SCROLL-REVEAL ANIMATION
        // ===================================================
        const introSection = document.querySelector('.intro-section');

        if (introSection) {
            gsap.to(['.intro-heading h2', '.intro-text p'], {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                stagger: 0.2, // Animate one after the other
                scrollTrigger: {
                    trigger: introSection,
                    start: 'top 80%', // Start animation when top of section is 80% down the viewport
                    toggleActions: 'play none none none', // Play once on enter
                    // markers: true // Uncomment to debug trigger position
                }
            });
        }




// REPLACE the entire "WHAT WE DO" SLIDER LOGIC block in home.js with this

// REPLACE the entire "What We Do" SLIDER LOGIC block in home.js with this

    // ===============================================
    // 3. "WHAT WE DO" SLIDER LOGIC (BUTTON-ONLY NAVIGATION)
    // ===============================================
    const whatWeDoSection = document.querySelector('.what-we-do-section');

    if (whatWeDoSection) {
        const sliderTrack = whatWeDoSection.querySelector('.slider-track');
        const prevBtn = whatWeDoSection.querySelector('.slider-btn-prev');
        const nextBtn = whatWeDoSection.querySelector('.slider-btn-next');
        const groups = Array.from(sliderTrack.children);

        let currentIndex = 0;

        function updateSliderPosition() {
            // Calculate the precise scroll position by summing up the widths of previous groups
            let scrollAmount = 0;
            for (let i = 0; i < currentIndex; i++) {
                // Get the full width of the group + its gap
                const gap = parseInt(window.getComputedStyle(sliderTrack).gap);
                scrollAmount += groups[i].offsetWidth + gap;
            }

            // Use GSAP for a smooth animation
            gsap.to(sliderTrack, {
                x: -scrollAmount,
                duration: 1.2,
                ease: 'power4.inOut'
            });

            // Disable/enable buttons based on position
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex === groups.length - 1;
        }

        // --- BUTTON EVENTS ---
        nextBtn.addEventListener('click', () => {
            if (currentIndex < groups.length - 1) {
                currentIndex++;
                updateSliderPosition();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateSliderPosition();
            }
        });

        // --- SCROLL REVEAL ANIMATIONS ---
        gsap.from('.what-we-do-section .section-header h2', { y: 30, opacity: 0, scrollTrigger: { trigger: whatWeDoSection, start: 'top 85%' }});

        // Use a timeline for a more controlled reveal of the slider itself
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.slider-viewport',
                start: 'top 80%',
            }
        });
        tl.from(sliderTrack, { opacity: 0, x: 50, duration: 1 })
          .from('.slider-controls-bottom', { opacity: 0, y: 20, duration: 0.8 }, "-=0.5");

        // Initial setup
        updateSliderPosition();
        window.addEventListener('resize', updateSliderPosition); // Recalculate on resize
    }







// REPLACE the entire "PORTFOLIO SECTION ANIMATION" block in home.js with this

    // ===================================
    // 4. PORTFOLIO SNAPSHOT ANIMATION
    // ===================================
    const snapshotSection = document.querySelector('.pf-snapshot-section');

    if (snapshotSection) {
        // Animate the main "Portfolio" heading
        gsap.from(snapshotSection.querySelector('.section-header h2'), {
            y: 30,
            opacity: 0,
            scrollTrigger: {
                trigger: snapshotSection,
                start: 'top 85%'
            }
        });

        // Animate the cards themselves with a stagger
        gsap.from('.pf-snapshot-card', {
            y: 50,
            opacity: 0,
            scale: 0.95,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.2,
            scrollTrigger: {
                trigger: '.pf-snapshot-grid',
                start: 'top 80%'
            }
        });
    }










// Add this new code to the END of your home.js file

    // ===================================
    // 5. TRUST SECTION ANIMATION
    // ===================================
    const trustSection = document.querySelector('.trust-section');

    if (trustSection) {
        // Animate the main header and paragraph first
        gsap.from('.trust-header > *', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.2,
            scrollTrigger: {
                trigger: '.trust-header',
                start: 'top 85%'
            }
        });

        // Animate the partner and recognition blocks sequentially
        gsap.to('.partners-block, .recognition-block', {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.3, // The delay between each block animating in
            scrollTrigger: {
                trigger: '.trust-grid',
                start: 'top 80%'
            }
        });
    }

