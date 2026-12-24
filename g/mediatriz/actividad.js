// Capítulo 10, sección 5: un punto sobre la mediatriz.
const MEDIATRIZ = (() => {
  // Mediatriz: punto medio m y dirección unitaria n.
  const eje = e => { const d = dist(e.A, e.B); return { m: { x: (e.A.x + e.B.x) / 2, y: (e.A.y + e.B.y) / 2 }, u: { x: (e.B.x - e.A.x) / d, y: (e.B.y - e.A.y) / d }, n: { x: -(e.B.y - e.A.y) / d, y: (e.B.x - e.A.x) / d } }; };
  const enEje = (e, t) => { const { m, n } = eje(e); return { x: m.x + t * n.x, y: m.y + t * n.y }; };
  // Hasta dónde llega la recta dentro de la caja.
  const tramo = (e, c) => { const { m, n } = eje(e); let a = -99, b = 99; for (const [p, v, i, s] of [[m.x, n.x, c.x0, c.x1], [m.y, n.y, c.y0, c.y1]]) if (Math.abs(v) > 1e-9) { const r = [(i - p) / v, (s - p) / v].sort((x, y) => x - y); a = Math.max(a, r[0]); b = Math.min(b, r[1]); } return [a, b]; };
  const alto = (e, p) => { const { m, n } = eje(e); return (p.x - m.x) * n.x + (p.y - m.y) * n.y; };
  const lado = e => { const { m, u } = eje(e); return (e.P.x - m.x) * u.x + (e.P.y - m.y) * u.y; };
  const IMAN = .15;
  const ubicar = (e, g) => { const [a, b] = tramo(e, g.caja()); e.P = enEje(e, entre(e.t, a, b)); e.enRecta = true; };
  const punta = id => ({
    nombre: 'Punto ' + id, en: e => e[id],
    mover(e, p, g, paso) {
      const c = g.caja(30), q = { x: entre(p.x, c.x0, c.x1), y: entre(p.y, c.y0, c.y1) };
      if (dist(q, e[id === 'A' ? 'B' : 'A']) < 3) return;
      e[id] = q; e.rastro = [];
      if (paso === 0) ubicar(e, g); else { e.enRecta = false; pegar(e, g); }
    }
  });
  // Cerca de la recta, P se apoya en ella: así "iguales" quiere decir iguales.
  const pegar = (e, g) => { if (Math.abs(lado(e)) < IMAN) { e.t = alto(e, e.P); ubicar(e, g); } else e.enRecta = false; };
  return {
    cap: 10, titulo: 'Un punto sobre la mediatriz', ruta: '10/equidistan', alto: 290, k: 34, ox: 180, oy: 158,
    inicio(e) { e.A = { x: -3, y: 0 }; e.B = { x: 3, y: 0 }; e.t = 2; e.rastro = []; e.P = { x: 0, y: 2 }; e.enRecta = true; },
    entra(e, paso, g) { e.rastro = []; if (paso === 0) { e.t = alto(e, e.P); ubicar(e, g); } },
    asas: {
      A: punta('A'), B: punta('B'),
      P: {
        nombre: 'Punto P', en: e => e.P,
        mover(e, p, g, paso, tecla) {
          const c = g.caja();
          if (paso === 0) { const { n } = eje(e); e.t = alto(e, p); if (tecla && Math.abs(n.y) > .3 && Math.abs(p.y - e.P.y) < 1e-9) return; ubicar(e, g); return; }
          e.P = { x: entre(p.x, c.x0, c.x1), y: entre(p.y, c.y0, c.y1) };
          pegar(e, g);
          const u = e.rastro[e.rastro.length - 1];
          if (!u || dist(u, e.P) > .34) { e.rastro.push({ ...e.P, c: e.enRecta ? 'pc' : lado(e) < 0 ? 'pa' : 'pb' }); if (e.rastro.length > 400) e.rastro.shift(); }
        }
      }
    },
    dibujo(e, g) {
      const { m, u, n } = eje(e), [a, b] = tramo(e, g.caja(4));
      const fuera = p => { const s = p === e.A ? -1 : 1; return [s * u.x * 24, -s * u.y * 24 + (Math.abs(u.x) > .5 ? 20 : 0)]; };
      const lp = lado(e) < 0 ? -1 : 1;
      return e.rastro.map(q => `<g opacity=".55">${g.pto(q, q.c, 3.5)}</g>`).join('')
        + g.seg(enEje(e, a), enEje(e, b), 'fino') + g.seg(e.A, e.B) + g.recto(m, u, n)
        + g.seg(e.P, e.A, 'la') + g.seg(e.P, e.B, 'lb')
        + g.txt(e.A, 'A', ...fuera(e.A)) + g.txt(e.B, 'B', ...fuera(e.B)) + g.txt(e.P, 'P', lp * u.x * 22, -lp * u.y * 22 - 14);
    },
    datos(e) {
      const a = dist(e.P, e.A), b = e.enRecta ? a : dist(e.P, e.B);
      const d = !e.enRecta && num(a) === num(b) ? 2 : 1;
      return barra('PA', [[a / 10, 'fa']], num(a, d)) + barra('PB', [[b / 10, 'fb']], num(b, d)) + `<p class="estado">${e.enRecta ? 'PA = PB' : a < b ? 'Más cerca de A' : 'Más cerca de B'}</p>`;
    },
    pasos: [
      { q: 'Mové P por la mediatriz. Mové también A y B. ¿Qué pasa con PA y PB?', ops: ['Cambian, pero siempre son iguales', 'Miden siempre lo mismo, no cambian', 'A veces PA es mayor y a veces PB'], ok: 0,
        no: { 1: 'Alejá P del segmento y mirá los números.', 2: 'Compará las dos barras mientras movés P.' },
        si: 'Sí. En la mediatriz, P está siempre a la misma distancia de A que de B.' },
      { q: 'P ya se puede salir de la recta. ¿A cuál de los dos puntos queda más cerca?', ops: ['Siempre a A', 'Al que está de su mismo lado de la recta', 'Al que está más arriba'], ok: 1,
        no: { 0: 'Llevá P al otro lado de la recta y mirá las barras.', 2: 'Mové P de un lado al otro, siempre a la misma altura.' },
        si: 'Sí. La mediatriz separa el plano en dos partes: de un lado está más cerca A y del otro, B.' },
      { q: 'Buscá un punto fuera de la recta que tenga PA = PB. ¿Qué encontraste?', ops: ['Encontré uno', 'No aparece ninguno'], ok: 1,
        no: { 0: 'Mirá bien ese punto: cuando las barras se igualan, P está sobre la recta.' },
        si: 'No hay ninguno. Mover muchos puntos ayuda a sospecharlo; lo que lo asegura para todos es la demostración del libro.' }
    ],
    cierre: '¡Muy bien! Ahora explicá con tus palabras qué tienen en común los puntos de la mediatriz.'
  };
})();
