// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// --- Lenis Smooth Scrolling ---
const lenis = new Lenis({
  lerp: 0.1,
  wheelMultiplier: 1.1,
  gestureVelocityMultiplier: 1.5,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// --- Master Animation Sequence ---
document.addEventListener("DOMContentLoaded", () => {

  // 1. Preloader / Hero Entrance
  const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

  heroTl.from('.hero-main h1', {
    y: 100,
    opacity: 0,
    duration: 1.4,
    skewY: 7,
    delay: 0.5
  })
  .from('.hero-main p, .hero-main .btn', {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.2
  }, "-=1")
  .from('.stats-bar div', {
    scaleX: 0,
    transformOrigin: "left center",
    duration: 1.2,
    stagger: 0.1
  }, "-=0.8")
  .from('.stat-number, .stat-label', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    stagger: 0.1
  }, "-=1");

  // 2. Scroll-Triggered Headings (Reveals like Salo.uk)
  gsap.utils.toArray('h2').forEach(heading => {
    gsap.from(heading, {
      scrollTrigger: {
        trigger: heading,
        start: "top 90%",
        toggleActions: "play none none none"
      },
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });
  });

  // 3. Quadrant Card Stagger (Salo.uk style)
  gsap.from('.quadrant-card', {
    scrollTrigger: {
      trigger: '.quadrant-grid',
      start: "top 80%",
    },
    y: 100,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: "power4.out"
  });

  // 4. Parallax Project Backgrounds (Ironclad style)
  gsap.utils.toArray('.system-bg, .project-image').forEach(bg => {
    gsap.fromTo(bg, {
      yPercent: -15,
      scale: 1.1
    }, {
      yPercent: 15,
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: bg.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  });

  // 5. Scroll-driven Rotating Badge
  gsap.to('.rotating-badge-wrap', {
    scrollTrigger: {
      trigger: '.rotating-badge-wrap',
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    },
    rotation: 360,
    ease: "none"
  });

  // 6. Sticky Header Logic
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      if (self.direction === 1) {
        document.querySelector('.site-header').classList.add('scrolled');
      } else {
        if (window.scrollY < 80) {
          document.querySelector('.site-header').classList.remove('scrolled');
        }
      }
    }
  });

});
