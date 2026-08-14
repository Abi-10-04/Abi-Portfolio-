/* ==========================================================================
   S. Abinaya — Portfolio Script
   Handles: nav toggle, scroll spy, reveal animations, hero panel typing
   effect, back-to-top, and contact form validation.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     Navbar: background on scroll + scroll progress bar
     ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 10);
    backToTop.classList.toggle('visible', scrollY > 500);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------
     Mobile navigation toggle
     ------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active', isActive);
    navToggle.setAttribute('aria-expanded', String(isActive));
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------
     Active navigation link on scroll (scroll-spy)
     ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  sections.forEach((section) => spyObserver.observe(section));

  /* ------------------------------------------------------------------
     Scroll reveal animations
     ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------
     Hero panel: typed route + JSON "response" reveal
     ------------------------------------------------------------------ */
  const typedRouteEl = document.getElementById('typedRoute');
  const jsonOutputEl = document.getElementById('jsonOutput');

  const routeText = '/api/v1/developer';
  const responseData = {
    name: 'S. Abinaya',
    role: 'Python Full Stack Developer',
    stack: ['Django', 'React.js', 'MySQL', 'REST API'],
    status: 'open_to_work'
  };

  function typeRoute() {
    if (!typedRouteEl) return;
    let i = 0;
    typedRouteEl.textContent = '';
    const interval = setInterval(() => {
      typedRouteEl.textContent += routeText[i];
      i++;
      if (i >= routeText.length) {
        clearInterval(interval);
        renderJSON();
      }
    }, 45);
  }

  function renderJSON() {
    if (!jsonOutputEl) return;
    const lines = [
      '{',
      `  "name": "${responseData.name}",`,
      `  "role": "${responseData.role}",`,
      `  "stack": [${responseData.stack.map((s) => `"${s}"`).join(', ')}],`,
      `  "status": "${responseData.status}"`,
      '}'
    ];
    jsonOutputEl.textContent = '';
    let li = 0;
    const interval = setInterval(() => {
      jsonOutputEl.textContent += (li > 0 ? '\n' : '') + lines[li];
      li++;
      if (li >= lines.length) clearInterval(interval);
    }, 110);
  }

  // Only run the animation once the hero panel scrolls into view
  const heroPanel = document.querySelector('.hero-panel');
  if (heroPanel) {
    const heroObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            typeRoute();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    heroObserver.observe(heroPanel);
  }

  /* ------------------------------------------------------------------
     Contact form validation (front-end only)
     ------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email address.',
    subject: (v) => v.trim().length >= 3 || 'Please enter a subject.',
    message: (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.'
  };

  function validateField(field) {
    const input = document.getElementById(field);
    const errorEl = document.getElementById(`${field}Error`);
    const result = validators[field](input.value);
    const row = input.closest('.form-row');

    if (result === true) {
      row.classList.remove('invalid');
      errorEl.textContent = '';
      return true;
    } else {
      row.classList.add('invalid');
      errorEl.textContent = result;
      return false;
    }
  }

  if (form) {
    Object.keys(validators).forEach((field) => {
      const input = document.getElementById(field);
      input.addEventListener('blur', () => validateField(field));
      input.addEventListener('input', () => {
        if (input.closest('.form-row').classList.contains('invalid')) {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const allValid = Object.keys(validators)
        .map(validateField)
        .every(Boolean);

      if (!allValid) {
        formSuccess.textContent = '';
        return;
      }

      // No backend is connected — this simply confirms the data is valid.
      formSuccess.textContent = "Thanks! This form is front-end only right now, so connect a backend or a form service to actually deliver messages.";
      form.reset();
    });
  }

});