// Capítulo 10, sección 3: dos circunferencias que se mueven. AB = 7, AC = 5 y BC es el radio que cambia.
const CIRCUNFERENCIAS = (() => {
  const A = { x: 0, y: 0 }, B = { x: 7, y: 0 };
  // Corte de arriba. Con 2 y con 12 las circunferencias se tocan en un solo punto, sobre la recta AB.
  const corte = r => { if (r < 2 || r > 12) return null; const x = (49 + 25 - r * r) / 14; return { x, y: Math.sqrt(Math.max(0, 25 - x * x)) }; };
  const hay = r => r > 2 && r < 12;
  return {
    cap: 10, titulo: 'Dos circunferencias que se mueven', ruta: '10/triangulo', alto: 262, k: 17.6, ox: 124, oy: 131,
    inicio(e) { e.r = 4; },
    asas: {
      R: {
        nombre: 'Radio de la circunferencia de centro B', en: e => ({ x: B.x - e.r, y: 0 }), salto: .1,
        // De a décimas, para llegar justo a 2 y a 12.
        mover(e, p) { e.r = Math.round(entre(B.x - p.x, .5, 13) * 10) / 10; }
      }
    },
    dibujo(e, g) {
      const C = corte(e.r), t = hay(e.r);
      return (t ? g.pol([A, B, C]) : '') + g.circ(A, 5, 'fino') + g.circ(B, e.r, 'fino')
        + g.seg(A, B) + g.seg(B, { x: B.x - e.r, y: 0 }, 'fino guion')
        + (C ? g.seg(A, C, 'la') + g.seg(B, C, 'lb') + g.pto(C) : '') + g.pto(A) + g.pto(B)
        + g.txt(A, 'A', -13, 14) + g.txt(B, 'B', 14, 13) + (C ? g.txt(C, 'C', 0, -16) : '');
    },
    datos(e) {
      // Arriba, la varilla mayor; abajo, las otras dos juntas.
      const v = [['AB', 7, 'ft'], ['AC', 5, 'fa'], ['BC', e.r, 'fb']].sort((a, b) => b[1] - a[1]), m = v[0], o = v.slice(1), n = 14;
      return `<div style="--et:72px">${barra(m[0], [[m[1] / n, m[2]]], num(m[1]))}<div style="height:5px"></div>${barra(o.map(x => x[0]).join(' + '), o.map(x => [x[1] / n, x[2]]), num(o[0][1] + o[1][1]))}</div>`
        + `<p class="estado">Radio de B: ${num(e.r)} · ${hay(e.r) ? 'Hay triángulo' : corte(e.r) ? 'A, B y C quedan alineados' : 'No se cortan'}</p>`;
    },
    pasos: [
      { q: 'Mové el punto verde y achicá de a poco la circunferencia de B. ¿Con qué radio desaparece el triángulo?', cortas: true, ops: ['1', '2', '3'], ok: 1,
        no: { 0: 'Con 1 no hay triángulo, pero desapareció antes.', 2: 'Con 3 todavía hay triángulo.' },
        si: 'Sí. Con 2, 5 + 2 = 7: los dos lados justo cubren AB y C queda sobre el segmento.' },
      { q: 'Ahora agrandala. ¿Con qué radio vuelve a desaparecer?', cortas: true, ops: ['7', '10', '12'], ok: 2,
        no: { 0: 'Con 7 hay triángulo. Seguí agrandando.', 1: 'Con 10 hay triángulo. Seguí agrandando.' },
        si: 'Sí. Con 12, el lado mayor pasa a ser BC y 7 + 5 = 12: los tres puntos quedan alineados otra vez.' },
      { q: 'Compará las dos barras. ¿Cuándo hay triángulo?', ops: ['Cuando la de arriba es más corta', 'Cuando las dos son iguales', 'Cuando la de arriba es más larga'], ok: 0,
        no: { 1: 'Poné el radio en 2 y mirá qué pasa con C.', 2: 'Poné el radio en 1 y mirá si se cortan.' },
        si: 'Sí. Hay triángulo cuando la longitud mayor es menor que la suma de las otras dos.' }
    ],
    cierre: '¡Muy bien! Ahora elegí tres longitudes y decidí, sin dibujar, si forman un triángulo.'
  };
})();
