// Motor común de las cuatro actividades: dibuja, deja arrastrar los puntos y lleva las preguntas.
// Cada actividad describe su figura en unidades (y hacia arriba); el dibujo mide 360 de ancho.
const ANCHO = 360;
const num = (x, d = 1) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(d).replace('.', ',').replace(/,0+$/, '');
const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const entre = (x, a, b) => Math.min(Math.max(x, a), b);
const barra = (nombre, partes, valor) => `<div class="fila"><span>${nombre}</span><span class="barra">${partes.map(([w, c]) => `<i class="${c}" style="width:${entre(w * 100, 0, 100)}%"></i>`).join('')}</span><span>${valor}</span></div>`;

function lienzo(o) {
  const X = x => o.ox + o.k * x, Y = y => o.oy - o.k * y, f = n => n.toFixed(2);
  return {
    X, Y,
    // Zona donde se puede mover un punto, en unidades.
    caja: (m = 20) => ({ x0: (m - o.ox) / o.k, x1: (ANCHO - m - o.ox) / o.k, y0: (o.oy - o.alto + m) / o.k, y1: (o.oy - m) / o.k }),
    seg: (p, q, c = 'ln') => `<line class="${c}" x1="${f(X(p.x))}" y1="${f(Y(p.y))}" x2="${f(X(q.x))}" y2="${f(Y(q.y))}"/>`,
    circ: (p, r, c = 'ln') => `<circle class="${c}" cx="${f(X(p.x))}" cy="${f(Y(p.y))}" r="${f(r * o.k)}"/>`,
    pto: (p, c = 'fijo', r = 4.5) => `<circle class="${c}" cx="${f(X(p.x))}" cy="${f(Y(p.y))}" r="${r}"/>`,
    pol: (ps, c = 'rell') => `<polygon class="${c}" points="${ps.map(p => f(X(p.x)) + ',' + f(Y(p.y))).join(' ')}"/>`,
    // dx y dy corren el texto, en puntos del dibujo.
    txt: (p, s, dx = 0, dy = 0, c = '') => `<text class="${c}" x="${f(entre(X(p.x) + dx, 12, ANCHO - 12))}" y="${f(entre(Y(p.y) + dy, 12, o.alto - 12))}">${s}</text>`,
    // Marca de ángulo recto en p, hacia las direcciones unitarias u y v.
    recto: (p, u, v, s = 9) => { const a = s / o.k; return `<path class="ln" style="stroke-width:1.5" d="M${[[u.x, u.y], [u.x + v.x, u.y + v.y], [v.x, v.y]].map(([x, y]) => f(X(p.x + a * x)) + ' ' + f(Y(p.y + a * y))).join('L')}"/>`; }
  };
}

function actividad(o, raiz = '../') {
  const $ = s => document.querySelector(s), NS = 'http://www.w3.org/2000/svg', svg = $('#fig');
  const g = lienzo(o), e = {}, hechos = new Set();
  let paso = 0;
  document.title = o.titulo + ' · Matemática 1';
  $('#cap').textContent = `Matemática 1 · Capítulo ${o.cap}`;
  $('h1').textContent = o.titulo;
  svg.setAttribute('viewBox', `0 0 ${ANCHO} ${o.alto}`);
  svg.setAttribute('class', 'nuevo');
  svg.innerHTML = '<g></g>';
  const capa = svg.firstChild;

  const asas = Object.entries(o.asas).map(([id, a]) => {
    const el = document.createElementNS(NS, 'g');
    el.setAttribute('class', 'asa'); el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); el.dataset.id = id;
    el.setAttribute('aria-label', a.nombre + '. Se mueve con el dedo, el mouse o las flechas del teclado.');
    el.innerHTML = '<circle class="zona" r="27"/><circle class="halo" r="16"/><circle class="pto" r="8.5"/>';
    svg.append(el);
    let ag = null; // por dónde se agarró el punto, para que no salte al tocarlo
    const aca = ev => { const m = svg.getScreenCTM().inverse(), q = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m); return { x: (q.x - o.ox) / o.k, y: (o.oy - q.y) / o.k }; };
    el.addEventListener('pointerdown', ev => { if (ev.button) return; const q = aca(ev), p = a.en(e); ag = { x: p.x - q.x, y: p.y - q.y }; el.setPointerCapture(ev.pointerId); svg.removeAttribute('class'); });
    el.addEventListener('pointermove', ev => { if (!ag) return; const q = aca(ev); mover(id, { x: q.x + ag.x, y: q.y + ag.y }, false); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, () => { ag = null; });
    el.addEventListener('touchstart', ev => ev.preventDefault(), { passive: false });
    el.addEventListener('keydown', ev => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key];
      if (!d) return;
      ev.preventDefault(); svg.removeAttribute('class');
      const p = a.en(e), s = a.salto || .3;
      mover(id, { x: p.x + d[0] * s, y: p.y + d[1] * s }, true);
    });
    return { id, a, el };
  });

  function mover(id, p, tecla) {
    o.asas[id].mover(e, p, g, paso, tecla);
    const q = o.pasos[paso];
    if (q && q.logro && !hechos.has(paso)) {
      const r = q.logro(e);
      if (r) { hechos.add(paso); preguntar(r); } else avance();
    }
    pintar();
  }
  function pintar() {
    capa.innerHTML = o.dibujo(e, g, paso, hechos.has(paso));
    for (const { a, el } of asas) {
      const ver = !a.pasos || a.pasos.includes(Math.min(paso, o.pasos.length - 1)), p = a.en(e);
      el.style.display = ver ? '' : 'none';
      el.setAttribute('transform', `translate(${g.X(p.x).toFixed(2)} ${g.Y(p.y).toFixed(2)})`);
    }
    $('#datos').innerHTML = o.datos(e);
  }
  const avance = () => { const q = o.pasos[paso], el = $('#avance'); if (el && q.avance) el.textContent = q.avance(e); };

  function preguntar(msj) {
    const c = $('#paso'), n = o.pasos.length;
    const nums = `<div class="nums">${o.pasos.map((_, i) => `<button type="button" data-p="${i}" class="${hechos.has(i) ? 'ok' : ''}" ${i === paso ? 'aria-current="step"' : ''} aria-label="Pregunta ${i + 1}"><span>${i + 1}</span></button>`).join('')}</div>`;
    if (paso === n) {
      c.innerHTML = nums + `<div class="fin"><img src="${raiz}intensifica/img/magia.png" alt=""><p class="preg">${o.cierre}</p><a class="btn" href="${raiz}intensifica/#${o.ruta}">Practicar este tema</a><button type="button" class="btn sec" id="otra">Volver a empezar</button></div>`;
      $('#otra').onclick = () => { hechos.clear(); ir(0); };
    } else {
      const q = o.pasos[paso], ya = hechos.has(paso);
      let h = nums + `<p class="preg">${q.q}</p>`;
      if (q.ops) h += `<div class="ops ${q.cortas ? 'fila3' : ''}">${q.ops.map((t, i) => `<button type="button" data-o="${i}" ${ya ? 'disabled' : ''} class="${ya && i === q.ok ? 'si' : ''}">${t}</button>`).join('')}</div>`;
      if (q.boton && !ya) h += `<button type="button" class="btn" id="aca">${q.boton}</button>`;
      if (q.avance && !ya) h += `<p class="msj" id="avance">${q.avance(e)}</p>`;
      h += `<p class="msj" id="msj" role="status" ${ya ? '' : 'hidden'}>${ya ? msj || q.si : ''}</p>`;
      if (ya) h += `<button type="button" class="btn" id="sigue">${paso === n - 1 ? 'Terminar' : 'Seguir'}</button>`;
      c.innerHTML = h;
      const aviso = t => { const m = $('#msj'); m.hidden = false; m.textContent = t; };
      c.querySelectorAll('[data-o]').forEach(b => { b.onclick = () => { const i = +b.dataset.o; if (i === q.ok) { hechos.add(paso); pintar(); preguntar(); } else { b.classList.add('no'); aviso(q.no[i]); } }; });
      if ($('#aca')) $('#aca').onclick = () => { const r = q.probar(e); if (r === true) { hechos.add(paso); pintar(); preguntar(); } else aviso(r); };
      if (ya) { $('#sigue').onclick = () => ir(paso + 1); if (msj !== undefined || document.activeElement === document.body) $('#sigue').focus({ preventScroll: true }); }
    }
    c.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => ir(+b.dataset.p); });
  }
  function ir(i) { if (i !== paso) scrollTo(0, 0); paso = i; (o.entra || (() => {}))(e, paso, g, hechos.has(paso)); pintar(); preguntar(); }

  new Image().src = raiz + 'intensifica/img/magia.png';
  o.inicio(e, g);
  ir(0);
  return { e, ir, pintar };
}
