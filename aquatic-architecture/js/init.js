// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, Flip);

// --- Enhanced Animations ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Text Split & Reveal
  document.querySelectorAll('.split-text').forEach(el => {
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
