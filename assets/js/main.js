/**
 * Portfolio interactions
 * - Navbar scroll state + active link
 * - Scroll reveal animations (IntersectionObserver)
 * - Typing effect for hero roles
 * - Contact form mailto handler
 * - Scroll-to-top button
 * - Mobile nav auto-close
 */
(function () {
  'use strict';

  // ---------- Navbar scroll ----------
  const nav = document.getElementById('siteNav');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  const forceSolidNav = nav && nav.dataset.solid === 'true';
  function handleScroll() {
    const scrolled = forceSolidNav ? true : window.scrollY > 20;
    if (nav) nav.classList.toggle('scrolled', scrolled);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ---------- Scroll-to-top ----------
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Active nav link on scroll ----------
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link[href^="#"]'));

  function updateActiveLink() {
    const offset = 140;
    let currentId = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.id;
      }
    });
    navLinks.forEach(function (link) {
      const matches = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('active', matches);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  window.addEventListener('load', updateActiveLink);

  // ---------- Mobile nav close on link click ----------
  const navMenu = document.getElementById('navMenu');
  if (navMenu) {
    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (navMenu.classList.contains('show')) {
          const toggler = document.querySelector('.nav-toggler');
          if (toggler) toggler.click();
        }
      });
    });
  }

  // ---------- Scroll reveal (Framer-motion-like) ----------
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero elements are animated by CSS keyframes, mark them visible
  document.querySelectorAll('.hero-section .reveal').forEach(function (el) {
    el.classList.add('visible');
  });

  if (!prefersReduced && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      // Skip hero reveals (already handled)
      if (el.closest('.hero-section')) return;
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything
    revealElements.forEach(function (el) { el.classList.add('visible'); });
  }

  // ---------- Typing effect ----------
  const typedEl = document.getElementById('typedText');
  const roles = [
    'Freelancer',
    'Software Engineer',
    'Full-Stack Developer',
    'Data Engineer',
    'Data Analyst',
    'Python & Automation Specialist',
    'Dashboard Developer'
  ];

  if (typedEl && !prefersReduced) {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let tickDelay = 90;

    function type() {
      const current = roles[roleIndex];
      if (isDeleting) {
        charIndex--;
        typedEl.textContent = current.substring(0, charIndex);
        tickDelay = 38;
      } else {
        charIndex++;
        typedEl.textContent = current.substring(0, charIndex);
        tickDelay = 85;
      }

      if (!isDeleting && charIndex === current.length) {
        // Pause at full word
        tickDelay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        tickDelay = 350;
      }

      setTimeout(type, tickDelay);
    }

    // Start after a short delay so hero fade-in looks nice
    setTimeout(type, 1200);
  } else if (typedEl) {
    typedEl.textContent = roles[0];
  }

  // ---------- Contact form (mailto) ----------
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = 'form-feedback show ' + type;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = (document.getElementById('name').value || '').trim();
      const email = (document.getElementById('email').value || '').trim();
      const subject = (document.getElementById('subject').value || '').trim();
      const message = (document.getElementById('message').value || '').trim();

      if (!name || !email || !subject || !message) {
        showFeedback('Please fill in all fields before sending.', 'error');
        return;
      }

      // Basic email check
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        showFeedback('Please enter a valid email address.', 'error');
        return;
      }

      var mailSubject = encodeURIComponent(subject + ' - Portfolio Contact from ' + name);
      var mailBody = encodeURIComponent(
        'Hi Your Name,\n\n' +
        message +
        '\n\n---\n' +
        'From: ' + name + '\n' +
        'Email: ' + email
      );

      var mailto = 'mailto:your.email@example.com?subject=' + mailSubject + '&body=' + mailBody;

      // Show a friendly note then open mail client
      showFeedback('Opening your email app with the message pre-filled. If nothing opens, you can email me directly at your.email@example.com.', 'success');

      window.location.href = mailto;
      form.reset();
    });
  }

  // ---------- Footer year ----------
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

