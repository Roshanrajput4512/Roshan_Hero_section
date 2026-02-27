// Register the GSAP scroll trigger plugin
gsap.registerPlugin(ScrollTrigger);

// Initial Load Intro Animation (Runs when the DOM is fully loaded)
document.addEventListener('DOMContentLoaded', () => {

    // Reveal the stats box
    gsap.set('.stats-box', { visibility: 'visible' });

    const introTl = gsap.timeline();

    introTl
        // Parallax-like load of the background track text
        .from('.track-dark .hero-text', {
            x: 100,
            opacity: 0,
            duration: 1.5,
            ease: "power3.out"
        })
        .from('.track-green .hero-text', {
            x: 100,
            opacity: 0,
            duration: 1.5,
            ease: "power3.out"
        }, "<")
        // Pop in the car
        .fromTo('.car-container',
            {
                left: '-20vw',
                opacity: 0
            },
            {
                left: '15vw',
                opacity: 1,
                duration: 1.5,
                ease: "power4.out"
            },
            "-=1.2"
        )
        // Reveal the stats boxes with a stagger
        .from('.stats-box', {
            y: 50,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "back.out(1.5)"
        }, "-=1.0")
        // Fade in the green track at the end for effect
        .fromTo('.track-green',
            { width: '0vw' },
            { width: '15vw', duration: 1, ease: "power2.out" },
            "-=1.5");

    // Scroll-based Animations
    // ----------------------------------------------------

    // Create a scrubbing timeline tied to scroll position
    const scrollTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",      // Element top hits viewport top
            end: "+=2500",         // Pinned for 2000px of scrolling for a long smooth effect
            pin: true,             // Pin the hero section during scroll
            scrub: 1,              // Smooth scrubbing (1 sec catch-up time)
            // markers: true       // Set to true to debug scroll start/end zones
        }
    });

    // Animate the text sliding slightly left for parallax
    scrollTl.to('.track-inner', {
        x: '-60vw',
        ease: "none"
    }, 0);

    // Animate the green slice expanding from 15vw to 100vw
    scrollTl.to('.track-green', {
        width: '100vw',
        ease: "none"
    }, 0);

    // Animate the car driving from 15vw to 100vw
    scrollTl.to('.car-container', {
        left: '160vw',
        ease: "none"
    }, 0);

    // Fade out the stats boxes gently as we scroll
    scrollTl.to('.stats-box', {
        opacity: 0,
        y: (i, target) => target.closest('.top-stats') ? -50 : 50,
        stagger: 0.05,
        ease: "power1.inOut",
        duration: 0.3
    }, 0);
});
