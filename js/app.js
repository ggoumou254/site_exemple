// ===== Configurazione link progetti (profilo GitHub di Raphael) =====
const PROJECT_LINKS = {
  ecommerce: 'https://github.com/ggoumou254?tab=repositories&q=ecommerce',
  admin: 'https://github.com/ggoumou254?tab=repositories&q=admin',
  creative: 'https://github.com/ggoumou254?tab=repositories&q=portfolio',
  booking: 'https://github.com/ggoumou254?tab=repositories&q=booking',
  landing: 'https://github.com/ggoumou254?tab=repositories&q=landing',
  invoices: 'https://github.com/ggoumou254?tab=repositories&q=invoice'
};

// ===== App init =====
document.addEventListener('DOMContentLoaded', () => {
  // — Menu mobile
  const btn = document.querySelector('.hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (btn && mobileNav) {
    btn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // — Smooth scroll per ancore interne
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id.length <= 1) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (mobileNav && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // — Collegamento pulsanti "Dettagli" ai repo reali/ricerche
  [
    ['#link-ecommerce', PROJECT_LINKS.ecommerce],
    ['#link-admin', PROJECT_LINKS.admin],
    ['#link-creative', PROJECT_LINKS.creative],
    ['#link-booking', PROJECT_LINKS.booking],
    ['#link-landing', PROJECT_LINKS.landing],
    ['#link-invoices', PROJECT_LINKS.invoices]
  ].forEach(([selector, url]) => {
    const el = document.querySelector(selector);
    if (el && typeof url === 'string' && /^https?:\/\//.test(url)) {
      el.setAttribute('href', url);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    }
  });

  // — Dark mode manuale con persistenza + auto (prefers-color-scheme)
  const root = document.documentElement; // <html>
  const toggle = document.getElementById('themeToggle');

  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  function setIcon(theme) {
    if (!toggle) return;
    toggle.innerHTML = theme === 'dark'
      ? '<i class="far fa-sun" aria-hidden="true"></i>'
      : '<i class="far fa-moon" aria-hidden="true"></i>';
  }

  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
    setIcon(saved);
  } else {
    root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    setIcon(prefersDark ? 'dark' : 'light');
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      setIcon(next);
    });
  }

  // — Animazioni on-scroll (IntersectionObserver)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});