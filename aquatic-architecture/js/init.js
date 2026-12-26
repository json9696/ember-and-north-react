// Initialize Lenis smooth scrolling
const lenis = new Lenis({
  lerp: 0.1,
  wheelMultiplier: 1.1,
  gestureVelocityMultiplier: 2,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// --- Interactive Water Ripple Canvas Effect (Active Theory / Resn inspired) ---
const heroSection = document.querySelector('.hero');
if (heroSection) {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '1';
  canvas.style.opacity = '0.4';
  heroSection.style.position = 'relative';
  heroSection.style.overflow = 'hidden';
  heroSection.insertBefore(canvas, heroSection.firstChild);

  const ctx = canvas.getContext('2d');
  let width = canvas.width = heroSection.offsetWidth;
  let height = canvas.height = heroSection.offsetHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = heroSection.offsetWidth;
    height = canvas.height = heroSection.offsetHeight;
  });

  const ripples = [];

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 5,
        maxRadius: 80,
        opacity: 0.8
      });
    }
  });

  function animateRipples() {
    ctx.clearRect(0, 0, width, height);
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(205, 127, 50, ${r.opacity})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      r.radius += 2;
      r.opacity -= 0.02;

      if (r.opacity <= 0 || r.radius >= r.maxRadius) {
        ripples.splice(i, 1);
      }
    }
    requestAnimationFrame(animateRipples);
  }
  animateRipples();
}

// --- GSAP Scroll Animations Across All Pages ---
gsap.utils.toArray('h1, h2').forEach(heading => {
  gsap.from(heading, {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: heading,
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });
});

gsap.utils.toArray('.card, .project-card, .chat-card').forEach((card, i) => {
  gsap.from(card, {
    opacity: 0,
    y: 50,
    duration: 0.9,
    delay: (i % 3) * 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: card,
      start: "top 90%",
      toggleActions: "play none none none"
    }
  });
});
