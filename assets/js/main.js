// ==========================================================================
// RETÓRICA - Main JavaScript
// Premium Branding, Publicidad & Social Listening Agency
// ==========================================================================

'use strict';

// --------------------------------------------------------------------------
// SCROLL REVEAL ANIMATIONS
// --------------------------------------------------------------------------

const initScrollReveal = () => {
  const revealElements = document.querySelectorAll('.reveal');

  if (!revealElements.length) return;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    revealElements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);

  revealElements.forEach(el => observer.observe(el));
};

// --------------------------------------------------------------------------
// HEADER SCROLL BEHAVIOR
// --------------------------------------------------------------------------

const initHeaderScroll = () => {
  const header = document.getElementById('header');

  if (!header) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  const updateHeader = () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
};

// --------------------------------------------------------------------------
// MOBILE NAVIGATION
// --------------------------------------------------------------------------

const initMobileNav = () => {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');

  if (!toggle || !menu) return;

  const toggleMenu = () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  };

  toggle.addEventListener('click', toggleMenu);

  // Close menu on link click
  const links = menu.querySelectorAll('.nav__link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (menu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('active')) {
      toggleMenu();
    }
  });
};

// --------------------------------------------------------------------------
// SMOOTH SCROLL
// --------------------------------------------------------------------------

const initSmoothScroll = () => {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      if (href === '#') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const headerHeight = document.getElementById('header')?.offsetHeight || 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
};

// --------------------------------------------------------------------------
// COUNTER ANIMATION
// --------------------------------------------------------------------------

const initCounterAnimation = () => {
  const counters = document.querySelectorAll('[data-count]');

  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-count'), 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    if (prefersReducedMotion) {
      counter.textContent = target;
      return;
    }

    const updateCounter = () => {
      current += step;

      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };

    updateCounter();
  };

  const observerOptions = {
    root: null,
    threshold: 0.5
  };

  const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);

  counters.forEach(counter => observer.observe(counter));
};

// --------------------------------------------------------------------------
// FORM HANDLING
// --------------------------------------------------------------------------

const initFormHandling = () => {
  const form = document.getElementById('contact-form');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Show loading state
    submitBtn.innerHTML = `
      <span>Enviando...</span>
      <svg class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    `;
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Show success state
    submitBtn.innerHTML = `
      <span>¡Enviado!</span>
      <svg class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
    `;

    // Reset form
    form.reset();

    // Reset button after delay
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 3000);
  });

  // Input focus effects
  const inputs = form.querySelectorAll('.form__input, .form__select, .form__textarea');

  inputs.forEach(input => {
    const group = input.closest('.form__group');

    input.addEventListener('focus', () => {
      group?.classList.add('focused');
    });

    input.addEventListener('blur', () => {
      group?.classList.remove('focused');
    });
  });
};

// --------------------------------------------------------------------------
// CURSOR EFFECTS (Optional - Desktop only)
// --------------------------------------------------------------------------

const initCursorEffects = () => {
  // Skip on touch devices
  if ('ontouchstart' in window) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.innerHTML = '<div class="custom-cursor__dot"></div><div class="custom-cursor__ring"></div>';
  document.body.appendChild(cursor);

  const dot = cursor.querySelector('.custom-cursor__dot');
  const ring = cursor.querySelector('.custom-cursor__ring');

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
  });

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;

    requestAnimationFrame(animateRing);
  };

  animateRing();

  // Hover effects
  const hoverElements = document.querySelectorAll('a, button, .service-card, .listening-card');

  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovering');
    });

    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovering');
    });
  });

  // Add cursor styles dynamically
  const style = document.createElement('style');
  style.textContent = `
    .custom-cursor {
      pointer-events: none;
      position: fixed;
      top: 0;
      left: 0;
      z-index: 9999;
      mix-blend-mode: difference;
    }

    .custom-cursor__dot {
      position: absolute;
      width: 8px;
      height: 8px;
      background: #fff;
      border-radius: 50%;
      transition: transform 0.1s ease;
    }

    .custom-cursor__ring {
      position: absolute;
      width: 32px;
      height: 32px;
      border: 1px solid rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      transition: width 0.2s ease, height 0.2s ease, border-color 0.2s ease;
    }

    .custom-cursor.hovering .custom-cursor__ring {
      width: 48px;
      height: 48px;
      border-color: rgba(194, 93, 58, 0.8);
    }

    @media (max-width: 1023px) {
      .custom-cursor {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);
};

// --------------------------------------------------------------------------
// PARALLAX EFFECTS (Subtle)
// --------------------------------------------------------------------------

const initParallax = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) return;

  const heroGlow = document.querySelector('.hero__glow');

  if (!heroGlow) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        heroGlow.style.transform = `translateX(-50%) translateY(${scrollY * 0.3}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
};

// --------------------------------------------------------------------------
// INITIALIZE ALL MODULES
// --------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initHeaderScroll();
  initMobileNav();
  initSmoothScroll();
  initCounterAnimation();
  initFormHandling();
  initParallax();

  // Optional: Enable custom cursor on desktop
  // initCursorEffects();

  console.log('%c retórica ', 'background: #C25D3A; color: #FFFBF7; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-family: Georgia, serif;', 'Donde los datos se convierten en decisiones.');
});
