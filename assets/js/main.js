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

// ── Demostración: asistente con IA por WhatsApp ─────────────
// Muestra una conversación real de un consultorio fuera de horario y, al
// lado, lo que hace el sistema por detrás. Recorre tres especialidades.
(() => {
  const demo = document.querySelector('.demo');
  if (!demo) return;

  // Guiones. "user" = paciente, "bot" = asistente, "log" = acción del sistema.
  const ESCENARIOS = [
    {
      nombre: 'Clínica Sonríe', iniciales: 'CS', cita: 'sábado a las 10:00 a. m.',
      pasos: [
        { tipo: 'user', hora: '9:47:02 p. m.', texto: 'Hola, ¿cuánto cuesta un blanqueamiento?' },
        { tipo: 'log', hora: '9:47:02 p. m.', icono: '📥', texto: '<strong>Mensaje recibido</strong> fuera del horario de atención' },
        { tipo: 'log', hora: '9:47:04 p. m.', icono: '🧠', texto: 'La IA entiende qué busca: <strong>blanqueamiento</strong>, interés alto' },
        { tipo: 'bot', hora: '9:47:08 p. m.', texto: '¡Hola! Soy el asistente virtual de Clínica Sonríe 😊 El valor depende de una valoración y la primera es gratis. ¿Te la agendo?' },
        { tipo: 'user', hora: '9:47:30 p. m.', texto: 'Sí, ¿tienen cita el sábado?' },
        { tipo: 'log', hora: '9:47:31 p. m.', icono: '📅', texto: 'Revisa la agenda: <strong>sábado 10:00 y 11:30</strong> disponibles' },
        { tipo: 'bot', hora: '9:47:34 p. m.', texto: 'Tengo el sábado a las 10:00 a. m. o a las 11:30 a. m. ¿Cuál prefieres?' },
        { tipo: 'user', hora: '9:47:51 p. m.', texto: '10:00 porfa' },
        { tipo: 'bot', hora: '9:47:55 p. m.', texto: '¡Listo! Te esperamos el sábado a las 10:00 a. m. Te recuerdo un día antes 👍' },
        { tipo: 'log', hora: '9:47:55 p. m.', icono: '✅', texto: '<strong>Cita creada</strong> en la agenda', bien: true },
        { tipo: 'log', hora: '9:47:56 p. m.', icono: '🔔', texto: 'Paciente guardado en el CRM y <strong>aviso a la asesora</strong> para mañana', bien: true },
      ],
    },
    {
      nombre: 'DermaVida', iniciales: 'DV', cita: 'jueves a las 5:30 p. m.',
      pasos: [
        { tipo: 'user', hora: '9:47:02 p. m.', texto: 'Buenas noches, me salieron unas manchas en la cara, ¿atienden eso?' },
        { tipo: 'log', hora: '9:47:02 p. m.', icono: '📥', texto: '<strong>Mensaje recibido</strong> fuera del horario de atención' },
        { tipo: 'log', hora: '9:47:04 p. m.', icono: '🧠', texto: 'La IA entiende qué busca: <strong>consulta por manchas</strong>, dermatología' },
        { tipo: 'bot', hora: '9:47:08 p. m.', texto: '¡Hola! Soy el asistente virtual de DermaVida. Sí, nuestra dermatóloga trata manchas en la piel. ¿Te agendo una consulta?' },
        { tipo: 'user', hora: '9:47:29 p. m.', texto: 'Sí, ¿qué tienen para el jueves?' },
        { tipo: 'log', hora: '9:47:30 p. m.', icono: '📅', texto: 'Revisa la agenda: <strong>jueves 3:00 y 5:30 p. m.</strong> disponibles' },
        { tipo: 'bot', hora: '9:47:33 p. m.', texto: 'El jueves tengo a las 3:00 p. m. o a las 5:30 p. m. ¿Cuál te sirve?' },
        { tipo: 'user', hora: '9:47:48 p. m.', texto: 'La de 5:30' },
        { tipo: 'bot', hora: '9:47:52 p. m.', texto: '¡Perfecto! Quedas el jueves a las 5:30 p. m. con la dermatóloga. Te recuerdo un día antes 👍' },
        { tipo: 'log', hora: '9:47:52 p. m.', icono: '✅', texto: '<strong>Cita creada</strong> en la agenda', bien: true },
        { tipo: 'log', hora: '9:47:53 p. m.', icono: '🔔', texto: 'Paciente guardado en el CRM y <strong>aviso a la asesora</strong> para mañana', bien: true },
      ],
    },
    {
      nombre: 'FisioActiva', iniciales: 'FA', cita: 'día siguiente a las 12:00 m.',
      pasos: [
        { tipo: 'user', hora: '9:47:02 p. m.', texto: 'Hola, tengo dolor de espalda hace una semana, ¿me pueden atender?' },
        { tipo: 'log', hora: '9:47:02 p. m.', icono: '📥', texto: '<strong>Mensaje recibido</strong> fuera del horario de atención' },
        { tipo: 'log', hora: '9:47:04 p. m.', icono: '🧠', texto: 'La IA entiende qué busca: <strong>dolor de espalda</strong>, fisioterapia' },
        { tipo: 'bot', hora: '9:47:08 p. m.', texto: '¡Hola! Soy el asistente virtual de FisioActiva. Sí, tratamos el dolor de espalda. ¿Te agendo una primera sesión de valoración?' },
        { tipo: 'user', hora: '9:47:27 p. m.', texto: 'Sí, mañana si se puede' },
        { tipo: 'log', hora: '9:47:28 p. m.', icono: '📅', texto: 'Revisa la agenda: <strong>mañana 7:00 a. m. y 12:00 m.</strong> disponibles' },
        { tipo: 'bot', hora: '9:47:31 p. m.', texto: 'Mañana tengo a las 7:00 a. m. o a las 12:00 m. ¿Cuál prefieres?' },
        { tipo: 'user', hora: '9:47:45 p. m.', texto: 'A las 12' },
        { tipo: 'bot', hora: '9:47:49 p. m.', texto: '¡Listo! Te esperamos mañana a las 12:00 m. Lleva ropa cómoda 💪' },
        { tipo: 'log', hora: '9:47:49 p. m.', icono: '✅', texto: '<strong>Cita creada</strong> en la agenda', bien: true },
        { tipo: 'log', hora: '9:47:50 p. m.', icono: '🔔', texto: 'Paciente guardado en el CRM y <strong>aviso a la asesora</strong> para mañana', bien: true },
      ],
    },
  ];

  const $ = (sel) => demo.querySelector(sel);
  const chat = $('[data-chat]');
  const log = $('[data-log]');
  const status = $('[data-status]');
  const presence = $('[data-presence]');
  const nameEl = $('[data-name]');
  const avatar = $('[data-avatar]');
  const booked = $('[data-booked]');
  const tabs = [...demo.querySelectorAll('[data-scn]')];
  const replay = $('[data-replay]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let actual = 0;     // escenario en pantalla
  let run = 0;        // identificador de la ejecución en curso (para cancelar)
  let visible = false;
  let manual = false; // si el visitante eligió una pestaña, no se cambia sola

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const cancelled = (id) => id !== run;

  function setStatus(state, text) { demo.dataset.state = state; status.textContent = text; }

  function scrollChat() { chat.scrollTop = chat.scrollHeight; }

  function addMsg(paso) {
    const el = document.createElement('div');
    el.className = `msg msg--${paso.tipo}`;
    el.innerHTML = (paso.tipo === 'bot' ? '<span class="msg__who">Asistente virtual 🤖</span>' : '')
      + `${paso.texto}<time>${paso.hora.replace(/:\d\d (?=p)/, ' ')}</time>`;
    chat.append(el);
    scrollChat();
  }

  function addLog(paso) {
    log.querySelectorAll('.is-new').forEach((li) => li.classList.remove('is-new'));
    const li = document.createElement('li');
    li.className = 'log__item is-new' + (paso.bien ? ' is-good' : '');
    li.innerHTML = `<span class="log__icon">${paso.icono}</span><time>${paso.hora}</time><p>${paso.texto}</p>`;
    log.append(li);
  }

  function prepare(i) {
    const esc = ESCENARIOS[i];
    actual = i;
    tabs.forEach((t, n) => t.setAttribute('aria-pressed', String(n === i)));
    nameEl.textContent = esc.nombre;
    avatar.textContent = esc.iniciales;
    booked.textContent = esc.cita;
    presence.textContent = 'en línea';
    chat.innerHTML = '';
    log.innerHTML = '';
    demo.classList.remove('is-finished');
    setStatus('idle', 'esperando mensaje');
  }

  function showFinal(i) {
    prepare(i);
    ESCENARIOS[i].pasos.forEach((p) => (p.tipo === 'log' ? addLog(p) : addMsg(p)));
    log.querySelectorAll('.is-new').forEach((li) => li.classList.remove('is-new'));
    demo.classList.add('is-finished');
    setStatus('done', 'cita agendada');
  }

  async function play(i) {
    const id = ++run;
    prepare(i);
    await wait(800); if (cancelled(id)) return;
    setStatus('running', 'atendiendo');

    for (const paso of ESCENARIOS[i].pasos) {
      if (paso.tipo === 'user') {
        await wait(1100); if (cancelled(id)) return;
        addMsg(paso);
      } else if (paso.tipo === 'bot') {
        presence.textContent = 'escribiendo…';
        const typing = document.createElement('div');
        typing.className = 'msg msg--bot msg--typing';
        typing.innerHTML = '<i></i><i></i><i></i>';
        chat.append(typing); scrollChat();
        await wait(1300); if (cancelled(id)) return;
        typing.remove();
        presence.textContent = 'en línea';
        addMsg(paso);
      } else {
        await wait(550); if (cancelled(id)) return;
        addLog(paso);
      }
    }

    await wait(500); if (cancelled(id)) return;
    demo.classList.add('is-finished');
    setStatus('done', 'cita agendada');

    // Pausa para leer el resultado y pasa a la siguiente especialidad
    await wait(6000); if (cancelled(id) || !visible) return;
    play(manual ? i : (i + 1) % ESCENARIOS.length);
  }

  // ── Controles ──
  tabs.forEach((tab, n) => tab.addEventListener('click', () => {
    manual = true;
    reduceMotion ? showFinal(n) : play(n);
  }));
  replay.addEventListener('click', () => (reduceMotion ? showFinal(actual) : play(actual)));

  if (reduceMotion) { showFinal(0); return; }

  // ── Solo se anima mientras está en pantalla ──
  prepare(0);
  new IntersectionObserver(([entry]) => {
    const was = visible;
    visible = entry.isIntersecting && !document.hidden;
    if (visible && !was) play(actual);
    if (!visible && was) run++;
  }, { threshold: 0.3 }).observe(demo);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { visible = false; run++; }
    else if (demo.getBoundingClientRect().top < innerHeight) { visible = true; play(actual); }
  });
})();
