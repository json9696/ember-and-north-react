// Register GSAP plugins (SplitText, Flip, ScrollTrigger are already loaded via CDN)
gsap.registerPlugin(ScrollTrigger, Flip);

// --- Page Transitions (Simple Simulation) ---
window.addEventListener('load', () => {
  gsap.to('.page-transition', {
    autoAlpha: 0,
    duration: 1,
    ease: "power2.out"
  });
});

// --- Enhanced Animations ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Text Split & Reveal (Advanced)
  document.querySelectorAll('.split-text').forEach(el => {
    // Basic word-based split using GSAP (no external SplitText lib dependency in init.js logic)
    const text = el.innerText;
    el.innerHTML = text.split(' ').map(w => `<span class="word-wrapper" style="overflow:hidden; display:inline-block;"><span class="word" style="display:inline-block; transform:translateY(100%); opacity:0;">${w}&nbsp;</span></span>`).join('');

    gsap.to(el.querySelectorAll('.word'), {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.03,
      ease: "power4.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%"
      }
    });
  });

  // 2. Parallax Overlap Effect
  gsap.utils.toArray('.parallax-image').forEach(img => {
    gsap.to(img, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: img,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  });

  // 3. Staggered Entrance for Cards
  gsap.from('.card, .quadrant-card', {
    scrollTrigger: {
      trigger: '.quadrant-grid, .services-grid',
      start: "top 80%"
    },
    opacity: 0,
    y: 60,
    stagger: 0.15,
    duration: 1,
    ease: "power3.out"
  });

  // 4. Smooth Scrolling (Lenis)
  const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
});
