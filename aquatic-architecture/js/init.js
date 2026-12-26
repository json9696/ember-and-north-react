// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  lerp: 0.1,
  wheelMultiplier: 1,
  gestureVelocityMultiplier: 1.5,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// --- Animations ---

// 1. Text Split & Reveal (Hero)
const heroTitle = document.querySelector('h1');
if (heroTitle) {
  // Simple word reveal since we don't have SplitText plugin license
  const words = heroTitle.innerText.split(' ');
  heroTitle.innerHTML = words.map(word => `<span class="word-wrapper" style="overflow:hidden; display:inline-block;"><span class="word" style="display:inline-block;">${word}</span></span>`).join(' ');

  gsap.from('.word', {
    y: '100%',
    duration: 1,
    stagger: 0.05,
    ease: "power4.out",
    delay: 0.2
  });
}

// 2. Fade In Subtitles & Buttons
gsap.from('.hero p, .hero .btn', {
  opacity: 0,
  y: 20,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out",
  delay: 0.8
});

// 3. Hero Media Reveal
gsap.from('.hero-media', {
  scale: 0.9,
  opacity: 0,
  duration: 1.5,
  ease: "power4.out",
  delay: 0.5
});

// 4. Parallax effect for project images
document.querySelectorAll('.project-card').forEach(card => {
  const image = card.querySelector('.project-image');

  gsap.fromTo(image, {
    scale: 1.2
  }, {
    scale: 1,
    ease: "none",
    scrollTrigger: {
      trigger: card,
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });
});

// 5. Staggered reveal for Disciplines section
gsap.from('.card', {
  opacity: 0,
  y: 40,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: '.card',
    start: "top 85%",
  }
});

// 6. Reveal "Masterpieces in water" section title
gsap.from('.section h2', {
  opacity: 0,
  x: -30,
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: '.section h2',
    start: "top 90%",
  }
});
