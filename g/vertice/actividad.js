// Capítulo 11, sección 3.2: mover un vértice. AB = 6 y C sobre una paralela a 4 de distancia: área 12, perímetro mínimo 16.
const VERTICE = (() => {
  const A = { x: -3, y: 0 }, B = { x: 3, y: 0 }, ALT = 4;
  const C = e => ({ x: e.x, y: ALT }), per = e => 6 + dist(A, C(e)) + dist(B, C(e));
  return {
    cap: 11, titulo: 'Mover un vértice', ruta: '11/piezas', alto: 236, k: 34, ox: 180, oy: 190,
    inicio(e) { e.x = -1.6; },
    asas: {
      C: {
        nombre: 'Vértice C', en: C, salto: .2,
        // De a veinteavos; en el medio se detiene, también con las flechas del teclado.
        mover(e, p, g, paso, tecla) { const k = g.caja(20); let x = Math.round(entre(p.x, k.x0, k.x1) * 20) / 20; if (Math.abs(x) < (tecla ? .11 : .2)) x = 0; e.x = x; }
      }
    },
    dibujo(e, g) {
      const c = C(e), pie = { x: e.x, y: 0 }, k = g.caja(0), s = e.x > 0 ? -1 : 1;
      let cuad = '';
      for (let x = -5; x <= 5; x++) cuad += g.seg({ x, y: -1 }, { x, y: 5 }, 'cuad');
      for (let y = -1; y <= 5; y++) cuad += g.seg({ x: k.x0, y }, { x: k.x1, y }, 'cuad');
      return cuad + g.seg({ x: k.x0, y: ALT }, { x: k.x1, y: ALT }, 'fino') + g.pol([A, B, c])
        + (Math.abs(e.x) > 3 ? g.seg({ x: Math.sign(e.x) * 3, y: 0 }, pie, 'fino guion') : '')
        + g.seg(c, pie, 'fino guion') + g.recto(pie, { x: s, y: 0 }, { x: 0, y: 1 })
        + g.seg(A, B) + g.seg(A, c, 'la') + g.seg(B, c, 'lb') + g.pto(A) + g.pto(B)
        + g.txt(A, 'A', -4, 19) + g.txt(B, 'B', 4, 19) + g.txt(c, 'C', 0, -22) + g.txt({ x: 0, y: 0 }, '6', 0, 17, 'ch') + g.txt({ x: e.x, y: 1 }, '4', s * 11, 0, 'ch');
    },
    datos: e => `<div style="--et:84px">${barra('Área', [[12 / 26, 'fc']], '12')}<div style="height:7px"></div>${barra('Perímetro', [[6 / 26, 'ft'], [dist(A, C(e)) / 26, 'fa'], [dist(B, C(e)) / 26, 'fb']], num(per(e), 2))}</div>`,
    pasos: [
      { q: 'Mové C por la paralela a AB. ¿Qué cambia?', ops: ['El área', 'El perímetro', 'Los dos'], ok: 1, cortas: true,
        no: { 0: 'Mirá las barras mientras C se mueve.', 2: 'Mirá la barra del área mientras C se mueve.' },
        si: 'Sí. El triángulo se estira y su perímetro cambia, pero el área es siempre 12.' },
      { q: '¿Por qué el área no cambia?', ops: ['Porque los lados miden lo mismo', 'Porque la base y la altura son las mismas', 'Porque el perímetro es el mismo'], ok: 1,
        no: { 0: 'Mirá los lados azul y naranja mientras C se mueve.', 2: 'Mirá la barra del perímetro mientras C se mueve.' },
        si: 'Sí. C está siempre a 4 de la recta AB: 6 · 4 ÷ 2 = 12.' },
      { q: 'Llevá C al lugar donde el perímetro es el menor.', boton: 'Es acá',
        probar: e => e.x === 0 || `Acá el perímetro es ${num(per(e), 2)}. Hay un lugar con uno menor.`,
        si: 'Sí, es 16. C está justo sobre la mitad de AB y los otros dos lados son iguales: el triángulo es isósceles.' }
    ],
    cierre: '¡Muy bien! Ahora dibujá dos triángulos distintos que tengan la misma área.'
  };
})();
