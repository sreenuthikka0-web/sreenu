/* ===== PARTICLE CANVAS ===== */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.7 ? '#7c3aed' : '#00d4ff';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 6;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function initParticles() {
  particles = [];
  const count = Math.floor((canvas.width * canvas.height) / 12000);
  for (let i = 0; i < count; i++) particles.push(new Particle());
}

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.save();
        ctx.globalAlpha = (1 - dist / 120) * 0.12;
        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  animFrame = requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

/* ===== NAVBAR SCROLL & HAMBURGER ===== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  updateActiveNav();
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  hamburger.classList.toggle('active');
  if (hamburger.classList.contains('active')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* ===== TYPED TEXT EFFECT ===== */
const typedEl = document.getElementById('typed');
const roles = [
  'QA Automation Engineer',
  'Tosca Specialist',
  'Manual Testing Expert',
  'AS1 & AS2 Certified',
  'Sr. Software Engineer'
];
let roleIndex = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
  }
  let delay = isDeleting ? 50 : 100;
  if (!isDeleting && charIndex === current.length + 1) {
    delay = 2000; isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }
  setTimeout(typeEffect, delay);
}
typeEffect();

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  let current = 0;
  const step = Math.max(1, Math.floor(target / 40));
  const interval = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(interval); }
    el.textContent = current;
  }, 40);
}

/* ===== SKILL BARS ===== */
function animateSkillBars() {
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const width = bar.getAttribute('data-width');
    bar.style.width = width + '%';
  });
}

/* ===== INTERSECTION OBSERVER — REVEAL + TRIGGERS ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Skills section observer — animate bars when visible
const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { animateSkillBars(); skillsObserver.unobserve(entry.target); }
  });
}, { threshold: 0.2 });

// Counters observer
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
  // Add reveal class to animatable elements
  const revealEls = document.querySelectorAll(
    '.about-card, .about-info, .skill-card, .tl-card, .cert-card, .contact-info, .contact-form, .timeline-company-header'
  );
  revealEls.forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });

  // Skills section
  const skillsSection = document.querySelector('.skills-section');
  if (skillsSection) skillsObserver.observe(skillsSection);

  // Counters
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) counterObserver.observe(heroStats);
});

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '<span>✓ Message Sent!</span>';
      btn.style.background = 'linear-gradient(135deg, #00ff88, #00cc66)';
      contactForm.reset();
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}

/* ===== CARD TILT EFFECT ===== */
document.querySelectorAll('.skill-card, .cert-card, .about-card').forEach(card => {
  card.addEventListener('mousemove', function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -6;
    const rotateY = ((x - cx) / cx) * 6;
    this.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});

/* ===== CURSOR GLOW TRAIL ===== */
const cursor = document.createElement('div');
cursor.className = 'cursor-glow';
cursor.style.cssText = `
  position: fixed; pointer-events: none; z-index: 9999;
  width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: opacity 0.3s;
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

/* ===== ACTIVE NAV LINK STYLE ===== */
const style = document.createElement('style');
style.textContent = `.nav-link.active { color: var(--primary) !important; }
  .nav-link.active::after { width: 100% !important; }`;
document.head.appendChild(style);

/* ===== STAGGERED CARD REVEAL DELAY ===== */
document.querySelectorAll('.skills-grid .skill-card').forEach((card, i) => {
  card.style.transitionDelay = (i * 0.1) + 's';
});
document.querySelectorAll('.cert-grid .cert-card').forEach((card, i) => {
  card.style.transitionDelay = (i * 0.12) + 's';
});

console.log('%c Sreenu Thikka Portfolio ', 'background:#00d4ff;color:#000;font-weight:bold;font-size:14px;padding:6px 12px;border-radius:4px;');
console.log('%c QA Automation Engineer | Tosca Specialist ', 'color:#00d4ff;font-size:11px;');


/* ============================================
   PRICING — BILLING TOGGLE
   ============================================ */
(function () {
  const toggle = document.getElementById('billing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const notes = {
    basic: document.getElementById('note-basic'),
    pro: document.getElementById('note-pro'),
    premium: document.getElementById('note-premium'),
  };

  let isYearly = false;

  function formatNumber(n) {
    return n.toLocaleString('en-IN');
  }

  function switchPrices() {
    priceAmounts.forEach(el => {
      // Fade out
      el.classList.add('price-updating');
      setTimeout(() => {
        const val = isYearly
          ? parseInt(el.getAttribute('data-yearly'))
          : parseInt(el.getAttribute('data-monthly'));
        el.textContent = formatNumber(val);
        el.classList.remove('price-updating');
      }, 200);
    });

    // Update notes
    const noteText = isYearly ? 'Billed annually (20% off)' : 'Billed monthly';
    Object.values(notes).forEach(n => { if (n) n.textContent = noteText; });

    // Update label styles
    if (isYearly) {
      labelMonthly.classList.remove('active-label');
      labelYearly.classList.add('active-label');
    } else {
      labelYearly.classList.remove('active-label');
      labelMonthly.classList.add('active-label');
    }
  }

  // Init
  labelMonthly.classList.add('active-label');

  toggle.addEventListener('click', () => {
    isYearly = !isYearly;
    toggle.classList.toggle('toggled', isYearly);
    toggle.setAttribute('aria-checked', isYearly);
    switchPrices();
  });

  // Keyboard accessibility
  toggle.setAttribute('tabindex', '0');
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle.click();
    }
  });

  // Reveal pricing cards with staggered animation
  document.querySelectorAll('.pricing-card').forEach((card, i) => {
    card.classList.add('reveal');
    card.style.transitionDelay = (i * 0.15) + 's';
  });

  // Add pricing section observer for reveal
  const pricingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        pricingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.pricing-card').forEach(card => pricingObserver.observe(card));
})();
