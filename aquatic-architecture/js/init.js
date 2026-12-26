// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  lerp: 0.1,
  wheelMultiplier: 1,
  gestureVelocityMultiplier: 2,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Basic GSAP reveal animation
gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll('.card').forEach((card) => {
  gsap.from(card, {
    opacity: 0,
    y: 50,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: card,
      start: "top 80%",
    },
  });
});
