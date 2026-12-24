// Capítulo 11, sección 3.1: un paralelogramo que no se desarma. A, B y D se mueven; C = B + D − A.
const PARALELOGRAMO = (() => {
  const G = 180 / Math.PI;
  const c = e => ({ x: e.B.x + e.D.x - e.A.x, y: e.B.y + e.D.y - e.A.y });
  const angulo = (v, p, q) => { const a = Math.atan2(p.y - v.y, p.x - v.x) - Math.atan2(q.y - v.y, q.x - v.x), d = Math.abs(a) % (2 * Math.PI); return (d > Math.PI ? 2 * Math.PI - d : d) * G; };
  const enA = e => angulo(e.A, e.B, e.D);
  // A está sobre la circunferencia de diámetro BD justo cuando el ángulo A es recto.
  const medio = e => ({ x: (e.B.x + e.D.x) / 2, y: (e.B.y + e.D.y) / 2 });
  const cabe = (p, k) => p.x >= k.x0 && p.x <= k.x1 && p.y >= k.y0 && p.y <= k.y1;
  // Cerca del ángulo recto, el vértice se acomoda: así 90° quiere decir 90°.
  function iman(e, id) {
    if (Math.abs(enA(e) - 90) > 1.5) return;
    if (id === 'A') { const m = medio(e), r = dist(e.B, e.D) / 2, d = dist(e.A, m); e.A = { x: m.x + (e.A.x - m.x) * r / d, y: m.y + (e.A.y - m.y) * r / d }; }
    else { const o = e[id === 'B' ? 'D' : 'B'], q = e[id], l = dist(o, e.A), n = { x: -(o.y - e.A.y) / l, y: (o.x - e.A.x) / l }, t = (q.x - e.A.x) * n.x + (q.y - e.A.y) * n.y; e[id] = { x: e.A.x + t * n.x, y: e.A.y + t * n.y }; }
  }
  const recta = e => Math.abs(enA(e) - 90) < 1e-6;
  const vertice = id => ({
    nombre: 'Vértice ' + id, en: e => e[id], pasos: id === 'A' ? undefined : [0, 1],
    mover(e, p, g) {
      const k = g.caja(24), q = { ...e, [id]: { x: entre(p.x, k.x0, k.x1), y: entre(p.y, k.y0, k.y1) } };
      // C también tiene que quedar a la vista, y la figura no se puede aplastar.
      const C = c(q);
      if (!cabe(C, k)) { const s = id === 'A' ? -1 : 1, dx = entre(C.x, k.x0, k.x1) - C.x, dy = entre(C.y, k.y0, k.y1) - C.y; q[id] = { x: q[id].x + s * dx, y: q[id].y + s * dy }; }
      const a = enA(q);
      if (a < 12 || a > 168 || dist(q.A, q.B) < 1.3 || dist(q.A, q.D) < 1.3 || !cabe(q[id], k)) return;
      e[id] = q[id]; iman(e, id);
    }
  });
  return {
    cap: 11, titulo: 'Un paralelogramo que no se desarma', ruta: '11/piezas', alto: 270, k: 34, ox: 180, oy: 135,
    inicio(e) { e.A = { x: -3, y: -1.7 }; e.B = { x: 1.6, y: -1.7 }; e.D = { x: -1.4, y: 1.7 }; e.v = []; },
    // La tercera pregunta deja quietos B y D y arranca con lugar para los rectángulos.
    entra(e, paso, g, ya) { if (paso === 2 && !ya) { e.B = { x: 2, y: -1.5 }; e.D = { x: -2, y: 1.5 }; e.A = { x: -3.2, y: -2 }; e.v = []; } if (paso < 2) e.v = []; },
    asas: { A: vertice('A'), B: vertice('B'), D: vertice('D') },
    dibujo(e, g, paso, ya) {
      const { A, B, D } = e, C = c(e), m = medio(e);
      const fuera = p => { const d = dist(p, m) || 1; return [(p.x - m.x) / d * 23, -(p.y - m.y) / d * 23]; };
      const u = (p, q) => ({ x: (q.x - p.x) / dist(p, q), y: (q.y - p.y) / dist(p, q) });
      return (paso >= 2 && ya ? g.circ(m, dist(B, D) / 2, 'fino guion') : '') + g.pol([A, B, C, D])
        + (recta(e) ? [[A, B, D], [B, C, A], [C, D, B], [D, A, C]].map(([v, p, q]) => g.recto(v, u(v, p), u(v, q), 13)).join('') : '')
        + g.seg(A, B, 'la') + g.seg(D, C, 'la') + g.seg(A, D, 'lb') + g.seg(B, C, 'lb')
        + (paso >= 2 ? e.v.map(p => g.pto(p, 'pc', 5)).join('') : '') + [B, C, D].map(p => g.pto(p)).join('')
        + [['A', A], ['B', B], ['C', C], ['D', D]].map(([s, p]) => g.txt(p, s, ...fuera(p))).join('');
    },
    datos(e) {
      const ab = num(dist(e.A, e.B)), ad = num(dist(e.A, e.D)), a = recta(e) ? 90 : Math.round(enA(e)), b = 180 - a;
      return `<div class="pares"><span class="pa">AB = ${ab}</span><span class="pa">DC = ${ab}</span><span class="pb">AD = ${ad}</span><span class="pb">BC = ${ad}</span><span>A = ${a}°</span><span>C = ${a}°</span><span>B = ${b}°</span><span>D = ${b}°</span></div>`;
    },
    pasos: [
      { q: 'Mové A, B y D. C se acomoda solo, para que los lados opuestos sigan paralelos. ¿Qué lados miden siempre lo mismo?', ops: ['Los opuestos', 'Los que comparten un vértice', 'Los cuatro'], ok: 0,
        no: { 1: 'Estirá la figura y compará AB con AD.', 2: 'Estirá la figura y compará AB con AD.' },
        si: 'Sí. AB = DC y AD = BC, aunque la figura cambie.' },
      { q: '¿Y qué ángulos son siempre iguales?', ops: ['Los que están sobre un mismo lado', 'Los cuatro', 'Los opuestos'], ok: 2,
        no: { 0: 'Compará los ángulos A y B mientras inclinás la figura.', 1: 'Compará los ángulos A y B mientras inclinás la figura.' },
        si: 'Sí. A = C y B = D. Además, dos ángulos sobre un mismo lado suman 180°.' },
      { q: 'Ahora B y D quedan fijos. Encontrá tres lugares de A donde se forme un rectángulo.',
        avance: e => `Encontraste ${e.v.length} de 3.`,
        logro(e) { if (recta(e) && e.v.every(p => dist(p, e.A) > 1)) e.v.push({ ...e.A }); return e.v.length >= 3 ? this.si : null; },
        si: '¡Los tres! Hay muchos más: A tiene que formar un ángulo de 90° con B y D, y todos esos lugares están en una circunferencia de diámetro BD.' }
    ],
    cierre: '¡Muy bien! Ahora explicá por qué alcanza con un ángulo recto para que los cuatro sean rectos.'
  };
})();
