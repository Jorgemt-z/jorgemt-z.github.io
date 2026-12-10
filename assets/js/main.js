// Menú móvil, borde de la navegación al hacer scroll y animaciones de aparición.

const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');

toggle.addEventListener('click', () => {
  const abierto = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!abierto));
  toggle.setAttribute('aria-label', abierto ? 'Abrir menú' : 'Cerrar menú');
  menu.classList.toggle('is-open', !abierto);
});

// Cierra el menú al elegir una sección
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    menu.classList.remove('is-open');
  }
});

const nav = document.querySelector('.nav');
const marcarScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
marcarScroll();
window.addEventListener('scroll', marcarScroll, { passive: true });

// Aparición suave de los bloques al entrar en pantalla
const bloques = document.querySelectorAll('.project, .building, .steps li, .stack__cols > div, .timeline__col, .contact .wrap');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('is-visible');
        observer.unobserve(entrada.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  bloques.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
