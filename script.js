// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'فتح القائمة');
    });
  });

  document.addEventListener('click', (e) => {
    if (!navMenu.classList.contains('open')) return;
    const target = e.target;
    if (!(target instanceof Node)) return;
    if (!navMenu.contains(target) && !menuBtn.contains(target)) {
      navMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'فتح القائمة');
    }
  });
}

// Reveal on scroll
const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((el) => observer.observe(el));

// Animated progress in hero mockup
const progressBar = document.getElementById('progressBar');
const progressValue = document.getElementById('progressValue');
let progressDone = false;

function animateProgress() {
  if (progressDone || !progressBar || !progressValue) return;
  const rect = progressBar.getBoundingClientRect();
  const inView = rect.top < window.innerHeight && rect.bottom > 0;
  if (!inView) return;

  progressDone = true;
  let current = 0;
  const target = 92;
  const timer = setInterval(() => {
    current += 2;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    progressBar.style.width = current + '%';
    progressValue.textContent = current + '%';
  }, 20);
}

window.addEventListener('scroll', animateProgress, { passive: true });
window.addEventListener('load', animateProgress);

// Contact form (demo)
const form = document.getElementById('contactForm');
const emailInput = document.getElementById('email');
const formNote = document.getElementById('formNote');

function setNote(message, type) {
  if (!formNote) return;
  formNote.textContent = message;
  formNote.className = 'form-note ' + (type || '');
}

if (form && emailInput) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!email) {
      setNote('من فضلك اكتب البريد الإلكتروني أولًا.', 'error');
      emailInput.focus();
      return;
    }
    if (!valid) {
      setNote('البريد الإلكتروني غير صحيح. جرّب مرة أخرى.', 'error');
      emailInput.focus();
      return;
    }

    setNote('تم الإرسال بنجاح! (هذه نسخة تجريبية للواجهة فقط)', 'success');
    form.reset();
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();