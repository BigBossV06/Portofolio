/**
 * ==========================================================================
 * AHMED ABDEEN — AI & MACHINE LEARNING PORTFOLIO
 * Vanilla ES6+ Interactivity, Animations, Dynamic Templates & Validation
 * ==========================================================================
 */

'use strict';

/**
 * --------------------------------------------------------------------------
 * EDITABLE PORTFOLIO DATA
 * Populate the arrays below when you are ready to display real items.
 * Leaving an array empty (`[]`) preserves the clean empty-state / placeholders.
 * --------------------------------------------------------------------------
 */
const PORTFOLIO_DATA = {
  /**
   * Example certification object:
   * {
   *   title: 'Machine Learning Specialization',
   *   issuer: 'Organization Name',
   *   issueDate: 'Month Year',
   *   credentialId: 'ID-123456',
   *   verifyUrl: 'https://example.com/verify/123456',
   *   image: 'assets/cert-placeholder.svg'
   * }
   */
  certifications: [],

  /**
   * Example project object:
   * {
   *   title: 'Customer Churn Prediction Model',
   *   description: 'End-to-end supervised classification pipeline with EDA, feature engineering, and model evaluation.',
   *   technologies: ['Python', 'Pandas', 'Scikit-learn'],
   *   thumbnail: 'assets/project-placeholder.svg',
   *   category: 'Machine Learning', // Matches filter pills: 'Machine Learning', 'Data Analysis', 'AI Systems'
   *   githubUrl: 'https://github.com/username/repo',
   *   demoUrl: 'https://example.com/demo'
   * }
   */
  projects: [],

  /**
   * Example testimonial object:
   * {
   *   quote: 'Verified feedback from a mentor, collaborator, or client.',
   *   authorName: 'Person Name',
   *   authorRole: 'Title, Organization',
   *   avatarUrl: '' // Optional image path; falls back to author initials if empty
   * }
   */
  testimonials: []
};

/* ==========================================================================
   ACCESSIBILITY & ENVIRONMENT CHECKS
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ==========================================================================
   1. NAVIGATION, SCROLL PROGRESS & BACK-TO-TOP
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const sections = Array.from(document.querySelectorAll('main > section[id]'));

  const closeMenu = () => {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // Update header appearance, scroll progress bar, and back-to-top visibility
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', scrollTop > 420);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  // Highlight active navigation link based on visible section
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute('data-nav-link') === id;
        link.classList.toggle('is-active', isMatch);
      });
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/* ==========================================================================
   2. SCROLL REVEAL ANIMATIONS & CUSTOMIZABLE STAT COUNTERS
   ========================================================================== */
function initScrollReveal() {
  const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!revealElements.length) return;

  // Apply light stagger delays for sibling cards inside grids
  const staggeredGroups = document.querySelectorAll(
    '.stats-grid, .skills__categories, .projects__grid, .services__grid'
  );
  staggeredGroups.forEach((group) => {
    const items = group.querySelectorAll('[data-reveal]');
    items.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index * 80, 320)}ms`);
    });
  });

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
    animateStatCounters();
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');

        if (entry.target.classList.contains('stats-grid')) {
          animateStatCounters();
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

function animateStatCounters() {
  const statValues = document.querySelectorAll('[data-stat-value]');
  statValues.forEach((el) => {
    const rawTarget = (el.getAttribute('data-stat-target') || '').trim();
    const numericTarget = Number(rawTarget);

    // Do not fabricate numbers when placeholder target is empty
    if (!rawTarget || Number.isNaN(numericTarget)) return;

    if (prefersReducedMotion) {
      el.textContent = String(numericTarget);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = String(Math.round(numericTarget * eased));
      if (elapsed < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  });
}

/* ==========================================================================
   3. DYNAMIC RENDERERS (CERTIFICATIONS, PROJECTS, TESTIMONIALS)
   ========================================================================== */
function renderCertifications() {
  const grid = document.getElementById('certificationsGrid');
  const emptyState = document.getElementById('certificationsEmptyState');
  const template = document.getElementById('certificationCardTemplate');
  if (!grid || !template) return;

  const items = PORTFOLIO_DATA.certifications;
  if (!Array.isArray(items) || items.length === 0) return;

  if (emptyState) emptyState.remove();

  items.forEach((cert) => {
    const clone = template.content.cloneNode(true);
    const logo = clone.querySelector('.cert-card__logo');
    const date = clone.querySelector('.cert-card__date');
    const title = clone.querySelector('.cert-card__title');
    const issuer = clone.querySelector('.cert-card__issuer');
    const credentialId = clone.querySelector('.cert-card__credential-id');
    const verifyBtn = clone.querySelector('.cert-card__verify');

    if (logo) {
      logo.src = cert.image || 'assets/cert-placeholder.svg';
      logo.alt = `${cert.issuer || 'Issuing organization'} badge`;
    }
    if (date) date.textContent = cert.issueDate || '';
    if (title) title.textContent = cert.title || 'Untitled Certification';
    if (issuer) issuer.textContent = cert.issuer || '';
    if (credentialId) {
      credentialId.textContent = cert.credentialId ? `Credential ID: ${cert.credentialId}` : '';
    }
    if (verifyBtn) {
      if (cert.verifyUrl) {
        verifyBtn.href = cert.verifyUrl;
      } else {
        verifyBtn.classList.add('is-disabled');
        verifyBtn.setAttribute('aria-disabled', 'true');
      }
    }

    grid.appendChild(clone);
  });
}

function initProjectsSection() {
  const grid = document.getElementById('projectsGrid');
  const emptyBanner = document.getElementById('projectsEmptyBanner');
  const template = document.getElementById('projectCardTemplate');
  const filterButtons = Array.from(document.querySelectorAll('#projectFilters .filter-btn'));
  if (!grid || !template) return;

  const projects = PORTFOLIO_DATA.projects;
  const hasRealProjects = Array.isArray(projects) && projects.length > 0;

  const renderProjectList = (category = 'all') => {
    if (!hasRealProjects) return;

    if (emptyBanner) emptyBanner.hidden = true;
    grid.innerHTML = '';

    const filtered =
      category === 'all'
        ? projects
        : projects.filter((item) => item.category === category);

    if (filtered.length === 0) {
      const msg = document.createElement('p');
      msg.className = 'section-subtitle';
      msg.textContent = `No projects found under "${category}" yet.`;
      grid.appendChild(msg);
      return;
    }

    filtered.forEach((project) => {
      const clone = template.content.cloneNode(true);
      const img = clone.querySelector('.project-card__img');
      const cat = clone.querySelector('.project-card__category');
      const title = clone.querySelector('.project-card__title');
      const desc = clone.querySelector('.project-card__description');
      const tags = clone.querySelector('.project-card__tags');
      const github = clone.querySelector('.project-card__github');
      const demo = clone.querySelector('.project-card__demo');

      if (img) {
        img.src = project.thumbnail || 'assets/project-placeholder.svg';
        img.alt = `${project.title || 'Project'} preview`;
      }
      if (cat) cat.textContent = project.category || 'AI / ML';
      if (title) title.textContent = project.title || 'Untitled Project';
      if (desc) desc.textContent = project.description || '';

      if (tags && Array.isArray(project.technologies)) {
        project.technologies.forEach((tech) => {
          const li = document.createElement('li');
          li.className = 'tag';
          li.textContent = tech;
          tags.appendChild(li);
        });
      }

      if (github) {
        if (project.githubUrl) {
          github.href = project.githubUrl;
        } else {
          github.classList.add('is-disabled');
          github.setAttribute('aria-disabled', 'true');
        }
      }

      if (demo) {
        if (project.demoUrl) {
          demo.href = project.demoUrl;
        } else {
          demo.classList.add('is-disabled');
          demo.setAttribute('aria-disabled', 'true');
        }
      }

      grid.appendChild(clone);
    });

    bindInteractiveCards();
  };

  if (hasRealProjects) {
    renderProjectList('all');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((item) => item.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (hasRealProjects) {
        renderProjectList(btn.getAttribute('data-filter') || 'all');
      }
    });
  });
}

function initTestimonialsCarousel() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsContainer = document.getElementById('carouselDots');
  const emptyNotice = document.getElementById('testimonialsEmptyNotice');
  const template = document.getElementById('testimonialCardTemplate');
  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  // Replace placeholder slides if real testimonials exist
  if (Array.isArray(PORTFOLIO_DATA.testimonials) && PORTFOLIO_DATA.testimonials.length > 0 && template) {
    track.innerHTML = '';
    if (emptyNotice) {
      emptyNotice.textContent = 'Verified feedback from collaborators, mentors, and clients.';
    }

    PORTFOLIO_DATA.testimonials.forEach((item, idx) => {
      const clone = template.content.cloneNode(true);
      const card = clone.querySelector('.testimonial-card');
      const text = clone.querySelector('.testimonial-card__text');
      const avatar = clone.querySelector('.testimonial-card__avatar');
      const name = clone.querySelector('.testimonial-card__name');
      const role = clone.querySelector('.testimonial-card__role');

      if (card) {
        card.setAttribute('aria-label', `${idx + 1} of ${PORTFOLIO_DATA.testimonials.length}`);
      }
      if (text) text.textContent = item.quote || '';
      if (name) name.textContent = item.authorName || '';
      if (role) role.textContent = item.authorRole || '';

      if (avatar) {
        if (item.avatarUrl) {
          const img = document.createElement('img');
          img.src = item.avatarUrl;
          img.alt = item.authorName ? `${item.authorName} avatar` : 'Author avatar';
          img.loading = 'lazy';
          avatar.appendChild(img);
        } else {
          const initials = (item.authorName || 'AA')
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0].toUpperCase())
            .join('');
          avatar.textContent = initials || 'AA';
        }
      }

      track.appendChild(clone);
    });
  }

  const slides = Array.from(track.children);
  if (!slides.length) return;

  let currentIndex = 0;
  dotsContainer.innerHTML = '';

  const dots = slides.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel__dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Go to testimonial ${idx + 1}`);
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);
    return dot;
  });

  const goToSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

    dots.forEach((dot, idx) => {
      const active = idx === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  };

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Keyboard navigation inside carousel region
  const carouselEl = document.getElementById('testimonialCarousel');
  if (carouselEl) {
    carouselEl.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') goToSlide(currentIndex - 1);
      if (event.key === 'ArrowRight') goToSlide(currentIndex + 1);
    });
  }

  goToSlide(0);
}

/* ==========================================================================
   4. NEURAL NETWORK CANVAS BACKGROUND
   ========================================================================== */
function initNeuralBackground() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let animationFrameId = null;
  const pointer = { x: null, y: null, radius: 140 };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Keep particle count light for smooth 60fps performance
    const targetCount = Math.min(Math.max(Math.floor((width * height) / 24000), 22), 68);
    nodes = Array.from({ length: targetCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.8 + 1.1
    }));
  };

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);
    const maxDist = width < 640 ? 110 : 145;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];

      if (!prefersReducedMotion) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        if (pointer.x !== null && pointer.y !== null) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointer.radius && dist > 1) {
            node.x -= (dx / dist) * 0.35;
            node.y -= (dy / dist) * 0.35;
          }
        }
      }

      // Draw node
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(213, 176, 176, 0.58)';
      ctx.fill();

      // Connect nearby nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j];
        const dist = Math.hypot(node.x - other.x, node.y - other.y);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.24;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(213, 176, 176, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Connect nodes near desktop pointer
      if (pointer.x !== null && pointer.y !== null) {
        const pointerDist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
        if (pointerDist < pointer.radius) {
          const alpha = (1 - pointerDist / pointer.radius) * 0.35;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(244, 240, 235, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(drawFrame);
    }
  };

  if (supportsFinePointer && !prefersReducedMotion) {
    window.addEventListener(
      'mousemove',
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      },
      { passive: true }
    );
    window.addEventListener('mouseleave', () => {
      pointer.x = null;
      pointer.y = null;
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    } else if (!document.hidden && !prefersReducedMotion && !animationFrameId) {
      animationFrameId = requestAnimationFrame(drawFrame);
    }
  });

  window.addEventListener('resize', () => {
    resize();
    if (prefersReducedMotion) drawFrame();
  });

  resize();
  drawFrame();
}

/* ==========================================================================
   5. DESKTOP MOUSE ANIMATIONS (CURSOR, GLOW, MAGNETIC BUTTONS, CARD TILT)
   ========================================================================== */
function initMouseEffects() {
  if (!supportsFinePointer || prefersReducedMotion) return;

  const cursorWrapper = document.getElementById('customCursor');
  const cursorRing = document.getElementById('cursorRing');
  const cursorDot = document.getElementById('cursorDot');
  const cursorGlow = document.getElementById('cursorGlow');

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let ringX = targetX;
  let ringY = targetY;
  let hasMoved = false;

  const updateCursorLoop = () => {
    ringX += (targetX - ringX) * 0.16;
    ringY += (targetY - ringY) * 0.16;

    if (cursorRing) {
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    }
    if (cursorDot) {
      cursorDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    }
    if (cursorGlow) {
      cursorGlow.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    }

    requestAnimationFrame(updateCursorLoop);
  };

  window.addEventListener(
    'mousemove',
    (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasMoved) {
        hasMoved = true;
        if (cursorWrapper) cursorWrapper.classList.add('is-visible');
        if (cursorGlow) cursorGlow.classList.add('is-visible');
      }

      const hoveredInteractive = event.target.closest(
        'a, button, input, textarea, .interactive-card, .skill-chip'
      );
      if (cursorWrapper) {
        cursorWrapper.classList.toggle('is-hovering', Boolean(hoveredInteractive));
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    hasMoved = false;
    if (cursorWrapper) cursorWrapper.classList.remove('is-visible');
    if (cursorGlow) cursorGlow.classList.remove('is-visible');
  });

  requestAnimationFrame(updateCursorLoop);

  // Magnetic Buttons
  const magneticElements = document.querySelectorAll('.magnetic');
  magneticElements.forEach((el) => {
    el.addEventListener('mousemove', (event) => {
      const rect = el.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate3d(${(offsetX * 0.2).toFixed(2)}px, ${(offsetY * 0.2).toFixed(2)}px, 0)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  bindInteractiveCards();
}

function bindInteractiveCards() {
  if (!supportsFinePointer || prefersReducedMotion) return;

  const cards = document.querySelectorAll('.interactive-card');
  cards.forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const relX = event.clientX - rect.left;
      const relY = event.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${relX}px`);
      card.style.setProperty('--mouse-y', `${relY}px`);

      const rotateY = ((relX / rect.width) - 0.5) * 4;
      const rotateX = ((0.5 - (relY / rect.height))) * 4;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ==========================================================================
   6. CONTACT FORM VALIDATION (HONEST STATIC-SITE FEEDBACK)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  const fields = {
    fullName: {
      input: document.getElementById('fullName'),
      error: document.getElementById('fullNameError'),
      validate: (value) => {
        if (!value.trim()) return 'Please enter your full name.';
        if (value.trim().length < 2) return 'Full name must be at least 2 characters.';
        return '';
      }
    },
    emailAddress: {
      input: document.getElementById('emailAddress'),
      error: document.getElementById('emailAddressError'),
      validate: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return 'Please enter your email address.';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(trimmed)) return 'Please enter a valid email address.';
        return '';
      }
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subjectError'),
      validate: (value) => {
        if (!value.trim()) return 'Please enter a subject.';
        if (value.trim().length < 3) return 'Subject must be at least 3 characters.';
        return '';
      }
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (value) => {
        if (!value.trim()) return 'Please enter your message.';
        if (value.trim().length < 10) return 'Message must be at least 10 characters.';
        return '';
      }
    }
  };

  const validateField = (fieldKey) => {
    const field = fields[fieldKey];
    if (!field || !field.input || !field.error) return true;

    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) return;

    field.input.addEventListener('blur', () => validateField(key));
    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map((key) => validateField(key));
    const isFormValid = results.every(Boolean);

    if (!isFormValid) {
      statusEl.hidden = false;
      statusEl.classList.add('is-error');
      statusEl.textContent = 'Please fix the highlighted fields before submitting.';

      const firstInvalid = Object.values(fields).find(
        (f) => f.input && f.input.getAttribute('aria-invalid') === 'true'
      );
      if (firstInvalid && firstInvalid.input) firstInvalid.input.focus();
      return;
    }

    // Static site honesty: do not claim an email was sent when no backend is configured
    statusEl.hidden = false;
    statusEl.classList.remove('is-error');
    statusEl.textContent =
      'Validation passed. This portfolio is currently a static front-end without a connected email server, so no message was transmitted. Please configure a form endpoint or reach out via the contact email link.';
  });
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderCertifications();
  initProjectsSection();
  initTestimonialsCarousel();
  initScrollReveal();
  initNeuralBackground();
  initMouseEffects();
  initContactForm();
});
