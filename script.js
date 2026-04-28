/* ============================================================
   WAJID PANHWER — PORTFOLIO JAVASCRIPT
   Sidebar, Nav, Scroll, Skills Animation, Form
   ============================================================ */

(function () {
  'use strict';

  /* ── DOM REFERENCES ── */
  const hamburger     = document.getElementById('hamburger');
  const sidebar       = document.getElementById('sidebar');
  const overlay       = document.getElementById('sidebarOverlay');
  const sidebarClose  = document.getElementById('sidebarClose');
  const navLinks      = document.querySelectorAll('.nav-link');
  const scrollLinks   = document.querySelectorAll('.scroll-link');
  const navbar        = document.getElementById('navbar');
  const skillFills    = document.querySelectorAll('.skill-fill');
  const contactForm   = document.getElementById('contactForm');
  const sections      = document.querySelectorAll('.page');

  /* ── SIDEBAR TOGGLE ── */
  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  });
  sidebarClose.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  /* Close sidebar on nav link click */
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          closeSidebar();
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 300);
        }
      }
    });
  });

  /* Smooth scroll for .scroll-link buttons */
  scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ── NAVBAR SCROLL SHADOW ── */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  }, { passive: true });

  /* ── ACTIVE NAV LINK ON SCROLL ── */
  function updateActiveLink() {
    let currentId = '';
    const offset = window.innerHeight * 0.4;

    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top < offset) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.page === currentId);
    });
  }
  updateActiveLink();

  /* ── SKILL BARS ANIMATION (Intersection Observer) ── */
  const skillsSection = document.getElementById('skills');
  let skillsAnimated = false;

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !skillsAnimated) {
        skillsAnimated = true;
        skillFills.forEach(fill => {
          const target = fill.getAttribute('data-width');
          fill.style.width = target + '%';
        });
      }
    });
  }, { threshold: 0.3 });

  if (skillsSection) skillObserver.observe(skillsSection);

  /* ── SCROLL REVEAL (generic fade-in for cards) ── */
  const revealTargets = document.querySelectorAll(
    '.service-card, .project-card, .testimonial-card, .gallery-item, .skill-item, .about-info-card, .contact-detail'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${(i % 6) * 0.06}s`;
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  /* Add reveal styles */
  const revealStyle = document.createElement('style');
  revealStyle.textContent = `
    .service-card,
    .project-card,
    .testimonial-card,
    .gallery-item,
    .skill-item,
    .about-info-card,
    .contact-detail {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.55s ease, transform 0.55s ease, border-color 0.35s ease, box-shadow 0.35s ease;
    }
    .service-card.revealed,
    .project-card.revealed,
    .testimonial-card.revealed,
    .gallery-item.revealed,
    .skill-item.revealed,
    .about-info-card.revealed,
    .contact-detail.revealed {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(revealStyle);

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ── CONTACT FORM ── */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const original = btn.innerHTML;

      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.disabled = false;
        contactForm.reset();
      }, 3500);
    });
  }

  /* ── KEYBOARD: close sidebar with Escape ── */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  /* ── HERO image fallback ── */
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      img.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e)';
      img.removeAttribute('src');
    });
  });

})();
