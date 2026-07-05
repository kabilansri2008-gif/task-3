const loader = document.getElementById('loader');
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const backToTop = document.getElementById('backToTop');
const scrollProgress = document.getElementById('scrollProgress');
const year = document.getElementById('year');
const typingText = document.getElementById('typingText');

const phrases = ['Frontend Developer', 'UI Engineer', 'Creative Coder'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const fullText = phrases[phraseIndex];

  if (!typingText) return;

  typingText.textContent = fullText.slice(0, charIndex);

  if (!isDeleting && charIndex < fullText.length) {
    charIndex++;
    setTimeout(typeLoop, 90);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 50);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
    setTimeout(typeLoop, 850);
  }
}

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? scrollTop / height : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
  backToTop.classList.toggle('show', scrollTop > 500);
}

function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach((item) => observer.observe(item));
}

function setTheme(theme) {
  document.body.classList.toggle('light', theme === 'light');
  const icon = themeToggle?.querySelector('i');
  if (icon) {
    icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  localStorage.setItem('portfolio-theme', theme);
}

function initTheme() {
  const savedTheme = localStorage.getItem('portfolio-theme');
  const preferredTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(preferredTheme);
}

function initActiveNav() {
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((section) => observer.observe(section));
}

function toggleMenu() {
  navLinks.classList.toggle('show');
  hamburger.classList.toggle('active');
}

window.addEventListener('load', () => {
  loader.classList.add('hidden');
  setTimeout(() => loader.remove(), 450);
  typeLoop();
  updateScrollProgress();
});

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    navLinks.classList.remove('show');
  }
});

document.querySelectorAll('.contact-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thanks for your message! This is a demo form.');
    form.reset();
  });
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

themeToggle?.addEventListener('click', () => {
  const isLight = document.body.classList.contains('light');
  setTheme(isLight ? 'dark' : 'light');
});

hamburger?.addEventListener('click', toggleMenu);

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 760) {
      navLinks.classList.remove('show');
    }
  });
});

if (year) {
  year.textContent = new Date().getFullYear();
}

initTheme();
initReveal();
initActiveNav();
