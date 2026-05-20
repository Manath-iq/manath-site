document.addEventListener('DOMContentLoaded', () => {
  // Ensure GSAP and ScrollTrigger are loaded
  if (typeof gsap === 'undefined') {
    console.warn('GSAP is not loaded. Skipping animations.');
    return;
  }
  
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ==========================================================================
  // 1. ENTRY ANIMATIONS (GSAP Timeline)
  // ==========================================================================
  const tl = gsap.timeline({
    defaults: {
      ease: 'power4.out',
      duration: 1.4
    }
  });

  // Set initial states for elements
  gsap.set('.logo', { y: -20, opacity: 0 });
  gsap.set('.btn-get-started', { y: -20, opacity: 0 });
  gsap.set('.paragraphs-col .para-wrap p', { y: 30, opacity: 0 });
  gsap.set('#cloudDivider', { yPercent: 50, y: 60, opacity: 0 }); // keeps translateY(50%) centering but slides down and hides

  // Run animation sequence (Background image remains static)
  tl.to('.logo', {
    y: 0,
    opacity: 1,
    duration: 1.2
  })
  .to('.btn-get-started', {
    y: 0,
    opacity: 1,
    duration: 1.2
  }, '-=1.0')
  .to('.title-line .word', {
    y: '0%',
    opacity: 1,
    stagger: 0.06,
    duration: 1.2,
    ease: 'cubic-bezier(0.16, 1, 0.3, 1)'
  }, '-=1.0')
  .to('.paragraphs-col .para-wrap p', {
    y: 0,
    opacity: 0.9,
    stagger: 0.15,
    duration: 1.4
  }, '-=0.8')
  .to('#cloudDivider', {
    y: 0,
    opacity: 1,
    duration: 1.6,
    ease: 'power3.out'
  }, '-=1.2');

  // ==========================================================================
  // 2. FOREGROUND CONTENT PARALLAX (Mouse-Move)
  // ==========================================================================
  const foreground = document.getElementById('heroForeground');
  
  if (foreground) {
    window.addEventListener('mousemove', (e) => {
      // PERFORMANCE OPTIMIZATION: Only run parallax if Hero Section is visible
      if (window.scrollY > window.innerHeight) return;

      const { clientX, clientY } = e;
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Calculate translation offset (-15px to +15px) for a subtle elegant float
      const moveX = ((clientX / width) - 0.5) * 30;
      const moveY = ((clientY / height) - 0.5) * 30;

      gsap.to(foreground, {
        x: moveX,
        y: moveY,
        duration: 1.5,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    });
  }

  // ==========================================================================
  // 3. MAGNETIC BUTTON PHYSICS
  // ==========================================================================
  const magneticButton = document.getElementById('btnGetStarted');

  if (magneticButton) {
    const xTo = gsap.quickTo(magneticButton, 'x', { duration: 0.8, ease: 'power3.out' });
    const yTo = gsap.quickTo(magneticButton, 'y', { duration: 0.8, ease: 'power3.out' });

    magneticButton.addEventListener('mousemove', (e) => {
      const rect = magneticButton.getBoundingClientRect();
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;
      
      const distX = e.clientX - buttonCenterX;
      const distY = e.clientY - buttonCenterY;

      const pullForce = 0.35;
      xTo(distX * pullForce);
      yTo(distY * pullForce);
      
      gsap.to(magneticButton, {
        scale: 1.04,
        duration: 0.6,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    });

    magneticButton.addEventListener('mouseleave', () => {
      xTo(0);
      yTo(0);
      
      gsap.to(magneticButton, {
        scale: 1,
        duration: 0.8,
        ease: 'elastic.out(1, 0.3)',
        overwrite: 'auto'
      });
    });
  }

  // ==========================================================================
  // 4. SCROLL-TRIGGERED REVEALS (Red Section)
  // ==========================================================================
  if (typeof ScrollTrigger !== 'undefined') {
    // 3.1 Logo scale-in reveal
    gsap.to('#redLogo', {
      scrollTrigger: {
        trigger: '#redSection',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      scale: 1,
      opacity: 1,
      duration: 1.2,
      ease: 'power3.out'
    });

    // 3.2 Tagline slide-up reveal
    gsap.to('.red-tagline-wrap', {
      scrollTrigger: {
        trigger: '#redSection',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      },
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: 'power3.out'
    });

    // 3.3 Calligraphic signature elastic bounce reveal
    gsap.to('#redSignature', {
      scrollTrigger: {
        trigger: '#redSection',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      },
      scale: 1,
      opacity: 1,
      duration: 1.8,
      ease: 'elastic.out(1, 0.45)'
    });

    // 3.4 Paragraphs description slide-up reveal
    gsap.to('.red-desc-wrap', {
      scrollTrigger: {
        trigger: '#redSection',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      },
      y: 0,
      opacity: 1,
      duration: 1.4,
      ease: 'power3.out'
    });

    // 3.5 Footer banner slide-up reveal
    gsap.to('.footer-image-wrap', {
      scrollTrigger: {
        trigger: '.site-footer',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      },
      y: 0,
      opacity: 1,
      duration: 1.4,
      ease: 'power3.out'
    });
  }
});
