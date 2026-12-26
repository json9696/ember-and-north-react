// Register all GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Flip);

// Initialize Lenis Smooth Scrolling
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

// Sync Lenis with ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// --- Master Animation Suite ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. SplitText / Word Reveal for Headings
  const headings = document.querySelectorAll('h1, h2');
  headings.forEach(heading => {
    if (heading.dataset.animated) return;
    heading.dataset.animated = "true";

    const text = heading.innerText;
    const words = text.split(' ');
    heading.innerHTML = words.map(w => `<span style="display:inline-block; overflow:hidden; vertical-align:top;"><span class="word-inner" style="display:inline-block; transform:translateY(100%); opacity:0;">${w}&nbsp;</span></span>`).join('');

    gsap.to(heading.querySelectorAll('.word-inner'), {
      y: '0%',
      opacity: 1,
      duration: 1.2,
      stagger: 0.04,
      ease: "power4.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });
  });

  // 2. Parallax and Scale Effect for Images / Media
  gsap.utils.toArray('.project-image, .hero-media, .card').forEach(el => {
    gsap.fromTo(el, {
      y: 40,
      opacity: 0,
      scale: 0.95
    }, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.4,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none none"
      }
    });
  });

  // 3. Interactive Portfolio Filtering using GSAP Flip (if on projects page)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectGrid = document.querySelector('.portfolio-grid');

  if (filterBtns.length > 0 && projectGrid) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        const cards = projectGrid.querySelectorAll('.project-card');

        // Capture state
        const state = Flip.getState(cards);

        cards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });

        // Play flip animation
        Flip.from(state, {
          duration: 0.8,
          ease: "power3.inOut",
          absolute: true,
          stagger: 0.05,
          onEnter: elements => gsap.fromTo(elements, {opacity: 0, scale: 0.8}, {opacity: 1, scale: 1, duration: 0.5}),
          onLeave: elements => gsap.to(elements, {opacity: 0, scale: 0.8, duration: 0.5})
        });
      });
    });
  }

  // 4. Interactive Before / After Slider
  const slider = document.querySelector('.ba-slider');
  if (slider) {
    const handle = slider.querySelector('.ba-handle');
    const beforeImg = slider.querySelector('.ba-before');
    let isDown = false;

    window.addEventListener('mouseup', () => isDown = false);
    slider.addEventListener('mousedown', () => isDown = true);
    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const rect = slider.getBoundingClientRect();
      let x = e.clientX - rect.left;
      if (x < 0) x = 0;
      if (x > rect.width) x = rect.width;
      const percent = (x / rect.width) * 100;
      beforeImg.style.width = `${percent}%`;
      handle.style.left = `${percent}%`;
    });
  }
});
