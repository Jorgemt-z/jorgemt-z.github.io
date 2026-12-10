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

// ── Demostración del flujo ──────────────────────────────────
// Recorre un caso real paso a paso: llega un lead, n8n lo procesa
// y en segundos sale a WhatsApp, al CRM y al reporte. Luego se repite.
(() => {
  const demo = document.querySelector('.demo');
  if (!demo) return;

  const svgNS = 'http://www.w3.org/2000/svg';
  const body = demo.querySelector('.demo__body');
  const svg = demo.querySelector('[data-wires]');
  const status = demo.querySelector('[data-status]');
  const timer = demo.querySelector('[data-timer]');
  const nodeIn = demo.querySelector('[data-node="in"]');
  const hub = demo.querySelector('[data-node="hub"]');
  const outs = [...demo.querySelectorAll('[data-node="out"]')];
  const tasks = [...demo.querySelectorAll('[data-task]')];
  const fields = [...demo.querySelectorAll('[data-type]')];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TOTAL_SEG = 2.8; // duración "real" que se muestra al final

  // ── Cables entre pasos (se recalculan si cambia el tamaño) ──
  let wires = [];
  const wired = new Set(); // cables que ya se llenaron en la ejecución actual

  function anchor(el, side) {
    const b = body.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - b.left + r.width / 2, y: (side === 'bottom' ? r.bottom : r.top) - b.top };
  }

  function drawWires() {
    svg.innerHTML = '';
    const pairs = [[nodeIn, hub], ...outs.map((o) => [hub, o])];
    wires = pairs.map(([from, to], i) => {
      const a = anchor(from, 'bottom');
      const z = anchor(to, 'top');
      const dy = (z.y - a.y) / 2;
      const d = `M${a.x} ${a.y} C${a.x} ${a.y + dy} ${z.x} ${z.y - dy} ${z.x} ${z.y}`;
      const base = document.createElementNS(svgNS, 'path');
      base.setAttribute('d', d); base.setAttribute('class', 'wire');
      const fill = document.createElementNS(svgNS, 'path');
      fill.setAttribute('d', d); fill.setAttribute('class', 'wire-fill');
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('r', 4); dot.setAttribute('class', 'wire-dot');
      svg.append(base, fill, dot);
      const len = fill.getTotalLength();
      fill.style.strokeDasharray = len;
      fill.style.strokeDashoffset = wired.has(i) ? 0 : len;
      return { fill, dot, len };
    });
  }

  // Llena un cable y mueve un punto de luz por él
  function flow(i, ms) {
    const w = wires[i];
    wired.add(i);
    return new Promise((resolve) => {
      const t0 = performance.now();
      w.dot.style.opacity = 1;
      function frame(now) {
        if (!wires[i]) return resolve();
        const cur = wires[i];
        const p = Math.min(1, (now - t0) / ms);
        const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const pt = cur.fill.getPointAtLength(cur.len * e);
        cur.dot.setAttribute('cx', pt.x); cur.dot.setAttribute('cy', pt.y);
        cur.fill.style.strokeDashoffset = cur.len * (1 - e);
        if (p < 1) requestAnimationFrame(frame);
        else { cur.dot.style.opacity = 0; resolve(); }
      }
      requestAnimationFrame(frame);
    });
  }

  // ── Utilidades de la secuencia ──
  let run = 0;
  const cancelled = (id) => id !== run;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function type(dd, id) {
    const text = dd.dataset.type;
    dd.classList.add('is-typing');
    for (let i = 1; i <= text.length; i++) {
      if (cancelled(id)) return;
      dd.textContent = text.slice(0, i);
      await wait(32);
    }
    dd.classList.remove('is-typing');
  }

  let clock;
  function startClock(ms) {
    const t0 = performance.now();
    clearInterval(clock);
    clock = setInterval(() => {
      const s = Math.min(TOTAL_SEG, ((performance.now() - t0) / ms) * TOTAL_SEG);
      timer.textContent = s.toFixed(1).replace('.', ',') + ' s';
    }, 80);
  }
  function stopClock() {
    clearInterval(clock);
    timer.textContent = TOTAL_SEG.toFixed(1).replace('.', ',') + ' s';
  }

  function setStatus(state, text) { demo.dataset.state = state; status.textContent = text; }

  function reset() {
    clearInterval(clock);
    wired.clear();
    demo.querySelectorAll('.is-active, .is-done, .is-running, .is-typing')
      .forEach((el) => el.classList.remove('is-active', 'is-done', 'is-running', 'is-typing'));
    fields.forEach((dd) => { dd.textContent = ''; });
    timer.textContent = '0,0 s';
    setStatus('idle', 'esperando lead');
    drawWires();
  }

  function showFinal() {
    fields.forEach((dd) => { dd.textContent = dd.dataset.type; });
    [nodeIn, hub, ...outs, ...tasks].forEach((el) => el.classList.add('is-done'));
    for (let i = 0; i <= outs.length; i++) wired.add(i);
    drawWires();
    stopClock();
    setStatus('done', 'completado');
  }

  // ── La historia, paso a paso ──
  async function play() {
    const id = ++run;
    reset();
    await wait(700); if (cancelled(id)) return;

    // 1. Llega el lead
    setStatus('running', 'ejecutando');
    startClock(4300);
    nodeIn.classList.add('is-active');
    for (const dd of fields) { await type(dd, id); if (cancelled(id)) return; }
    nodeIn.classList.replace('is-active', 'is-done');
    await flow(0, 550); if (cancelled(id)) return;

    // 2. n8n procesa
    hub.classList.add('is-active');
    for (const li of tasks) {
      li.classList.add('is-running');
      await wait(480); if (cancelled(id)) return;
      li.classList.replace('is-running', 'is-done');
    }
    hub.classList.replace('is-active', 'is-done');

    // 3. Sale a los tres destinos al mismo tiempo
    await Promise.all(outs.map((_, i) => flow(i + 1, 600))); if (cancelled(id)) return;
    for (const o of outs) {
      o.classList.add('is-active');
      await wait(140); if (cancelled(id)) return;
    }
    await wait(250);
    outs.forEach((o) => o.classList.replace('is-active', 'is-done'));
    stopClock();
    setStatus('done', 'completado');

    // Pausa para leer el resultado y se repite
    await wait(4200); if (cancelled(id)) return;
    if (visible) play();
  }

  // ── Solo se anima mientras está en pantalla ──
  let visible = false;
  new ResizeObserver(() => drawWires()).observe(body);

  if (reduceMotion) { showFinal(); return; }

  new IntersectionObserver(([entry]) => {
    const was = visible;
    visible = entry.isIntersecting && !document.hidden;
    if (visible && !was) play();
    if (!visible && was) run++; // detiene la secuencia en curso
  }, { threshold: 0.35 }).observe(demo);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { visible = false; run++; }
    else if (demo.getBoundingClientRect().top < innerHeight) { visible = true; play(); }
  });

  reset();
})();
