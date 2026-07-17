// Ano no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Menu mobile
const navToggle = document.getElementById('navToggle');
const mainNav = document.querySelector('.main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Botão flutuante do WhatsApp: só aparece após rolar um pouco
const fab = document.querySelector('.fab-whatsapp');
const heroHeight = document.querySelector('.hero')?.offsetHeight || 400;

window.addEventListener('scroll', () => {
  if (window.scrollY > heroHeight * 0.6) {
    fab.classList.add('is-visible');
  } else {
    fab.classList.remove('is-visible');
  }
}, { passive: true });

// Animação suave de entrada dos elementos
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-in'));
}
