import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Counter animation logic
        if (entry.target.classList.contains('expertise-stats')) {
          const counters = entry.target.querySelectorAll('.stat-counter');
          counters.forEach(counter => {
            if (!counter.classList.contains('counted')) {
              counter.classList.add('counted');
              const target = parseFloat(counter.getAttribute('data-target'));
              const decimals = parseInt(counter.getAttribute('data-decimals'));
              const duration = 2000; // 2 seconds
              const frameDuration = 1000 / 60; // 60fps
              const totalFrames = Math.round(duration / frameDuration);
              let frame = 0;
              
              const updateCounter = () => {
                frame++;
                const progress = frame === totalFrames ? 1 : 1 - Math.pow(2, -10 * frame / totalFrames);
                const current = target * progress;
                
                if (frame < totalFrames) {
                  counter.innerText = current.toFixed(decimals);
                  requestAnimationFrame(updateCounter);
                } else {
                  counter.innerText = target.toFixed(decimals);
                }
              };
              updateCounter();
            }
          });
        }
      }
    });
  }, observerOptions);

  // Select all elements with animation classes
  const animatedElements = document.querySelectorAll('.animate-up, .animate-left, .animate-right');

  animatedElements.forEach(el => {
    observer.observe(el);
  });

  // Navbar background change on scroll
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-dark');
    } else {
      navbar.classList.remove('navbar-dark');
    }
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});
