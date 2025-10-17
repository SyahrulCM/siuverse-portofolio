// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle with persistence
const root = document.documentElement;
const btn = document.getElementById('themeToggle');
const iconSun = document.getElementById('iconSun');
const iconMoon = document.getElementById('iconMoon');

function setTheme(mode) {
  if (mode === 'dark') {
    root.classList.add('dark');
    iconSun.classList.add('hidden');
    iconMoon.classList.remove('hidden');
  } else {
    root.classList.remove('dark');
    iconMoon.classList.add('hidden');
    iconSun.classList.remove('hidden');
  }
}

// init: prefer saved theme, else system
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(saved ?? (prefersDark ? 'dark' : 'light'));

btn.addEventListener('click', () => {
  const nowDark = !root.classList.contains('dark');
  setTheme(nowDark ? 'dark' : 'light');
  localStorage.setItem('theme', nowDark ? 'dark' : 'light');
});


// Scroll Reveal minimalis
(function(){
    const els = document.querySelectorAll('[data-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
    els.forEach((el, i) => {
      if (!el.style.getPropertyValue('--stagger')) {
        el.style.setProperty('--stagger', ((i % 6) * 60) + 'ms');
      }
      el.classList.add('reveal');
      io.observe(el);
    });
  })();
  