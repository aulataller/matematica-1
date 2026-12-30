// Capítulo 11. En las fórmulas de medida queda escrito el punto, como en el libro.
CAPS[11] = (() => {
const b_ = '<i>b</i>', h_ = '<i>h</i>', d_ = '<i>d</i>', r_ = '<i>r</i>', PI = '<i>π</i>';
const c2 = 'cm<sup>2</sup>', c3 = 'cm<sup>3</sup>';
// Caja en perspectiva
const caja = (a, b, c, { u = 0, t = [], alto = 0 } = {}) => {
  const k = u || Math.min(150 / a, 100 / c, 22), W = a * k, H = c * k, D = b * k * .5, x0 = 170 - (W + D) / 2, y0 = H + D + 10;
  return svg(340, y0 + 30, P([[x0, y0], [x0 + W, y0], [x0 + W, y0 - H], [x0, y0 - H]], 'b') + P([[x0, y0 - H], [x0 + W, y0 - H], [x0 + W + D, y0 - H - D], [x0 + D, y0 - H - D]], 'cl') + P([[x0 + W, y0], [x0 + W + D, y0 - D], [x0 + W + D, y0 - H - D], [x0 + W, y0 - H]], 'g') + T(x0 + W / 2, y0 + 18, t[0] || `${n(a)} cm`) + T(x0 + W + D / 2 + 8, y0 - D / 2 + 12, t[1] || `${n(b)} cm`, 'izq') + T(x0 - 7, y0 - H / 2 + 4, t[2] || `${n(c)} cm`, 'der'), `Caja de ${n(a)} por ${n(b)} por ${n(c)}`);
};
const rectan = (b, h, u = 'cm') => { const k = Math.min(200 / b, 90 / h), W = b * k, H = h * k; return svg(340, H + 32, R(170 - W / 2, 6, W, H, 'g') + T(170, H + 24, `${n(b)} ${u}`) + T(162 - W / 2, H / 2 + 10, `${n(h)} ${u}`, 'der'), `Rectángulo de ${n(b)} por ${n(h)}`); };
// Cuerpo de cubos: h[fila][columna], fila 0 al fondo. Se dibuja de atrás hacia adelante
const cubos = (h, u = 34) => {
  const F_ = h.length, K = h[0].length, alto = Math.max(...h.flat()), d = u * .42, W = K * u + F_ * d, x0 = 170 - W / 2, y0 = 14 + alto * u + F_ * d; let z = '';
  for (let f = 0; f < F_; f++) for (let c = 0; c < K; c++) for (let a = 0; a < h[f][c]; a++) { const X = x0 + c * u + (F_ - 1 - f) * d, Q = y0 - a * u - (F_ - 1 - f) * d; z += P([[X + u, Q], [X + u + d, Q - d], [X + u + d, Q - u - d], [X + u, Q - u]], 'g') + P([[X, Q - u], [X + d, Q - u - d], [X + u + d, Q - u - d], [X + u, Q - u]], 'cl') + P([[X, Q], [X + u, Q], [X + u, Q - u], [X, Q - u]], 'b'); }
  return svg(340, y0 + 28, z + T(x0 + K * u / 2, y0 + 20, 'frente'), `Cuerpo armado con ${h.flat().reduce((a, b) => a + b, 0)} cubos`);
};
// Todo se ve: hacia adelante y hacia la derecha, las columnas no suben
const pila = () => { let h; do { h = [[azar(1, 3), azar(0, 3), azar(0, 2)], [azar(0, 2), azar(0, 2), azar(0, 1)]]; } while (h[0][1] > h[0][0] || h[0][2] > h[0][1] || h[1][1] > h[1][0] || h[1][2] > h[1][1] || h[1].some((v, i) => v > h[0][i]) || h[1][0] === 0 || new Set(vistaN(h)).size < 2); return h; };
const vistaN = h => [h[0].reduce((s, _, c) => s + Math.max(h[0][c], h[1][c]), 0), h.flat().filter(v => v).length, Math.max(...h[0]) + Math.max(...h[1])];
// Caja con vértices: ABCD abajo (A y B adelante) y EFGH arriba, cada uno sobre el que le toca
const VERT = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const ARIS = ['AB', 'BC', 'CD', 'AD', 'EF', 'FG', 'GH', 'EH', 'AE', 'BF', 'CG', 'DH'];
const cajaV = (res = []) => { const q = k => { const [a, b, c] = VERT[k]; return [70 + a * 150 + b * 52, 142 - c * 88 - b * 36]; }; let z = P([q('A'), q('B'), q('F'), q('E')], 'b') + P([q('B'), q('C'), q('G'), q('F')], 'b') + P([q('E'), q('F'), q('G'), q('H')], 'b'); ARIS.forEach(e => z += L(...q(e[0]), ...q(e[1]), res.includes(e) ? 'gr' : 'AD CD DH'.includes(e) ? 'eje' : '')); Object.keys(VERT).forEach(k => { const [a, b] = q(k); const [dx, dy] = { D: [11, -6], F: [-10, 16] }[k] || ['AEH'.includes(k) ? -11 : 11, 'ABC'.includes(k) ? 14 : -4]; z += T(a + dx, b + dy, k, 'f'); }); return svg(340, 166, z, 'Caja de vértices A, B, C y D abajo, y E, F, G y H arriba'); };
const posi = (u, v) => { const d = e => VERT[e[1]].map((w, i) => w - VERT[e[0]][i]), a = d(u), b = d(v); if (a.every((w, i) => Math.abs(w) === Math.abs(b[i]))) return 0; return [...u].some(k => v.includes(k)) ? 1 : 2; };
return {
  num: 11, titulo: 'Medida: perímetro, área y volumen', corto: 'perímetro, área y volumen',
  mapa: [['bordear', 'vistas'], ['rectangulo', 'paralelogramo'], ['piezas', 'cuerpos'], ['circulo', 'volumen']],
  fuera: 'El rombo y el trapecio (sección 3.3, páginas 172 y 173) y los poliedros regulares (sección 4.1, páginas 176 y 177) no tienen ficha propia: si entran, estudialos del libro. Preguntá también si entra el círculo.',
  previo: 'Este capítulo usa la <a href="#10/equidistan">distancia de un punto a una recta</a> (capítulo 10) y cuentas con <a href="#5/decimales">decimales</a> (capítulo 5).',
  pregunta: 'para una mesa con cajón hacen falta cinta para el borde, una lámina para la tapa y saber cuánto entra en el cajón. ¿Qué medís en cada caso?',

  temas: [
    {
      id: 'bordear', t: 'Perímetro, área y volumen', sec: 'Sección 1', pag: '167 y 168', antes: [],
      meta: 'Distinguir perímetro, área y volumen, y ver que no cambian juntos.',
      esencial: [
        ['El perímetro es el largo del borde.', 'Se mide en cm o en m.'],
        ['El área dice cuánto plano cubre una figura.', `Se mide en cuadrados: ${c2}, ${'m<sup>2</sup>'}.`],
        ['El volumen dice cuánto espacio ocupa un cuerpo.', `Se mide en cubos: ${c3}, ${'m<sup>3</sup>'}.`],
        ['Si juntás dos piezas, las áreas se suman.', 'El perímetro no: el lado pegado queda adentro y deja de ser borde.'],
        ['Dos figuras pueden tener el mismo perímetro y distinta área.', '4 por 6 y 2 por 8 tienen 20 cm de borde, y cubren 24 y 16 cuadrados.']
      ],
      fig: () => svg(340, 96, R(70, 8, 60, 60, 'g') + R(130, 8, 60, 60, 'g') + `<line class="eje" x1="130" y1="8" x2="130" y2="68" style="stroke-width:3"/>` + T(100, 88, '5 cm') + T(160, 88, '5 cm') + T(60, 42, '5 cm', 'der') + T(204, 34, 'la unión', 'izq') + T(204, 50, 'no es borde', 'izq'), 'Dos cuadrados de 5 cm pegados por un lado'),
      ejemplo: {
        t: 'Dos placas de 7 cm por 3 cm se pegan por el lado de 7. ¿Qué área y qué perímetro quedan?',
        pasos: [
          ['21 + 21 = 42', `Área en ${c2}: se suma.`],
          ['20 + 20 = 40', 'Los dos bordes, antes de pegar.'],
          ['40 − 2 · 7 = 26', 'Perímetro en cm: el lado pegado se descuenta en las dos placas.'],
          ['2 · (7 + 6) = 26', 'Comprobamos con el rectángulo que quedó, de 7 por 6.']
        ]
      },
      cuidado: 'Más perímetro no quiere decir más área. Con 20 cm de borde podés hacer un rectángulo de 5 por 5 o uno muy finito de 9 por 1.',
      videos: [['mismo-borde', 'El mismo borde, distinta área']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 5)],
          make: k => { const [q, ok, w] = [['¿Qué hay que medir para saber cuánto alambre lleva cercar un terreno?', 0, 'Es el largo del borde.'], ['¿Qué hay que medir para saber cuánta alfombra cubre un piso?', 1, 'Hay que cubrir una superficie.'], ['¿Qué hay que medir para saber cuánta agua entra en una pecera?', 2, 'Es el espacio de adentro.'], ['¿Qué hay que medir para ponerle una cinta al borde de un mantel?', 0, 'Es el largo del borde.'], ['¿Qué hay que medir para saber cuánta pintura lleva una pared?', 1, 'Hay que cubrir una superficie.'], ['¿Qué hay que medir para saber cuánta arena llena un arenero?', 2, 'Es el espacio de adentro.']][k]; const e = ['El perímetro mide un borde.', 'El área mide una superficie que se cubre.', 'El volumen mide un espacio que se llena.']; return {
            q, ok, ops: ['Un perímetro', 'Un área', 'Un volumen'], pistas: ['¿Se bordea, se cubre o se llena?', w], err: [0, 1, 2].filter(i => i !== ok).map(i => [i, e[i]]), por: w }; }
        },
        {
          tipo: 'num', ini: [6, 4], rnd: () => { const b = azar(4, 15); return [b, azar(2, b)]; },
          make: (b, h) => ({
            q: `Calculá el perímetro y el área de este rectángulo.` + rectan(b, h), r: [2 * (b + h), b * h], rot: ['Perímetro (cm)', 'Área (cm²)'],
            pistas: ['Para el perímetro, recorré los cuatro lados.', `Para el área, son ${h} filas de ${b} cuadrados.`],
            err: [[[b * h, 2 * (b + h)], 'Están al revés.'], [[b + h, b * h], 'Sumaste solo dos lados. El borde tiene cuatro.']],
            por: `Perímetro: ${m(`2 · (${b} + ${h}) = ${2 * (b + h)}`)} cm. Área: ${m(`${b} · ${h} = ${b * h}`)} ${c2}.`
          })
        },
        {
          tipo: 'num', ini: [8, 3], rnd: () => { const h = azar(2, 6); return [h + azar(1, 7), h]; },
          make: (b, h) => ({
            q: `Dos placas iguales de ${b} cm por ${h} cm se pegan por el lado de ${h} cm. ¿Cuál es el perímetro de la figura que queda?`, r: 4 * b + 2 * h, u: 'cm',
            pistas: ['Dibujá la figura. ¿Qué lados quedaron adentro?', `Queda un rectángulo de ${2 * b} por ${h}.`],
            err: [[4 * (b + h), 'Sumaste los dos perímetros. El lado pegado ya no es borde.'], [2 * b * h, `Esa es el área, en ${c2}.`], [4 * (b + h) - h, 'El lado pegado se descuenta en las dos placas.'], [2 * b + 4 * h, `Eso sería si se pegaran por el lado de ${b} cm.`]].filter(z => z[0] !== 4 * b + 2 * h),
            por: `${m(`2 · (${2 * b} + ${h}) = ${4 * b + 2 * h}`)} cm.`
          })
        },
        {
          tipo: 'num', ini: [30, 9], rnd: () => { const b = azar(5, 14), h = azar(2, b); return [2 * (b + h), b]; },
          make: (q, b) => ({
            q: `Un rectángulo tiene ${q} cm de perímetro y su base mide ${b} cm. ¿Cuál es su área?`, r: b * (q / 2 - b), u: 'cm²',
            pistas: [`La base y la altura juntas miden la mitad del perímetro: ${q / 2} cm.`, `La altura mide ${m(`${q / 2} − ${b} = ${q / 2 - b}`)} cm.`],
            err: [[q * b, 'Multiplicaste la base por el perímetro. Falta encontrar la altura.'], [q / 2 - b, 'Esa es la altura. Falta el área.'], [b * (q - b), 'Restaste un solo lado al perímetro completo.']].filter(z => z[0] !== b * (q / 2 - b)),
            por: `Altura: ${q / 2 - b} cm. Área: ${m(`${b} · ${q / 2 - b} = ${b * (q / 2 - b)}`)} ${c2}.`
          })
        },
        {
          tipo: 'txt', q: 'Una placa rectangular tiene un agujero en el medio. Si se tapa el agujero, ¿qué pasa con el área y con el borde exterior?',
          modelo: 'El área aumenta: se suma la del agujero. El borde exterior no cambia. Si además contaba el borde del agujero, porque había que lijarlo, ese borde desaparece: el total para lijar disminuye.',
          mirar: ['Distingue qué pasa con el área y qué con el borde.', 'Dice que el borde de afuera sigue igual.']
        }
      ]
    },
    {
      id: 'rectangulo', t: 'El rectángulo y las unidades', sec: 'Sección 2', pag: '168 y 169', antes: ['bordear'],
      meta: 'Explicar base por altura, ampliar y cambiar de unidad.',
      esencial: [
        ['El área del rectángulo es base por altura.', `${m(`A = ${b_} · ${h_}`)}: filas por columnas. Las dos medidas, en la misma unidad.`],
        ['Si se duplican la base y la altura, el área se multiplica por 4.', 'El grande se arma con cuatro copias del chico. El perímetro solo se duplica.'],
        [`${m(`1 dm<sup>2</sup> = 100 ${c2}`)}.`, 'Son 10 filas de 10 cuadrados de 1 cm.'],
        [`${m(`1 m<sup>2</sup> = 10.000 ${c2}`)}.`, 'Son 100 filas de 100.']
      ],
      fig: () => { let z = ''; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) z += R(150 + j * 72, 8 + i * 42, 72, 42, (i + j) % 2 ? 'b' : 'g'); return svg(340, 118, R(24, 50, 72, 42, 'g') + T(60, 110, '6 por 3') + z + T(222, 110, '12 por 6: cuatro copias'), 'Al duplicar los dos lados entran cuatro copias'); },
      ejemplo: {
        t: 'Una mesa mide 1,2 m por 80 cm. ¿Cuál es su área?',
        pasos: [
          ['80 cm = 0,8 m', 'Primero, la misma unidad.'],
          ['1,2 · 0,8 = 0,96', 'Área en m<sup>2</sup>.'],
          ['120 · 80 = 9.600', `Comprobamos en ${c2}: es lo mismo, porque ${m('0,96 · 10.000 = 9.600')}.`]
        ]
      },
      cuidado: `${m(`3 dm<sup>2</sup>`)} no son ${m(`30 ${c2}`)}. Cada decímetro cuadrado tiene 100 centímetros cuadrados: son 300.`,
      videos: [['filas-por-columnas', 'Filas por columnas']],
      ej: [
        {
          tipo: 'num', ini: [3.5, 4], rnd: () => [azar(2, 9) + elegir(0.5, 0.2, 0), azar(2, 9) + elegir(0, 0.5)],
          make: (b, h) => ({
            q: `Un rectángulo mide ${n(b)} cm por ${n(h)} cm. ¿Cuál es su área?`, r: +(b * h).toFixed(4), u: 'cm²',
            pistas: ['Base por altura.', m(`${n(b)} · ${n(h)}`)],
            err: [[+(2 * (b + h)).toFixed(4), 'Ese es el perímetro.'], [+(b + h).toFixed(4), 'Sumaste. Para cubrir, contamos filas por columnas.']].filter(z => Math.abs(z[0] - b * h) > 1e-6),
            por: `${m(`${n(b)} · ${n(h)} = ${n(b * h)}`)} ${c2}.`
          })
        },
        {
          tipo: 'num', ini: [5, 'dm'], rnd: () => { const u = elegir('dm', 'm'); return [u === 'dm' ? azar(2, 40) : elegir(0.5, 1.5, 2, 3, 4), u]; },
          make: (a, u) => { const k = u === 'dm' ? 100 : 10000, l = u === 'dm' ? 10 : 100; return {
            q: `¿Cuántos ${c2} son ${n(a)} ${u}<sup>2</sup>?`, r: a * k, u: 'cm²',
            pistas: [`¿Cuántos centímetros hay en 1 ${u}? ¿Y cuántos cuadrados de 1 cm en un cuadrado de 1 ${u}?`, `Son ${l} filas de ${l}: ${n(k)}.`],
            err: [[a * l, `1 ${u} tiene ${l} cm, pero 1 ${u}<sup>2</sup> tiene ${l} filas de ${l} cuadrados.`]],
            por: `${m(`${n(a)} · ${n(k)} = ${n(a * k)}`)}.`
          }; }
        },
        {
          tipo: 'num', ini: [24, 3], rnd: () => [azar(6, 40), azar(2, 5)],
          make: (a, k) => ({
            q: `Un rectángulo tiene ${a} ${c2} de área. Si se multiplican por ${k} la base y la altura, ¿cuál es la nueva área?`, r: a * k * k, u: 'cm²',
            pistas: ['¿Cuántas copias del chico entran en el grande?', `Entran ${k} filas de ${k} copias.`],
            err: [[a * k, `Por ${k} se multiplica el perímetro. En el grande entran ${k} filas de ${k} copias.`], [a + k * k, 'Las copias se multiplican, no se suman.']],
            por: `${m(`${a} · ${k} · ${k} = ${a * k * k}`)} ${c2}.`
          })
        },
        {
          tipo: 'num', ini: [120, 80, 20], rnd: () => { const l = elegir(10, 20, 25); return [l * azar(4, 12), l * azar(3, 9), l]; },
          make: (a, b, l) => ({
            q: `¿Cuántas baldosas cuadradas de ${l} cm de lado cubren un piso de ${n(a / 100)} m por ${n(b / 100)} m?`, r: a / l * b / l,
            pistas: ['¿Cuántas entran a lo largo? ¿Y a lo ancho?', `${m(`${a} ÷ ${l} = ${a / l}`)} a lo largo.`],
            err: [[a / l + b / l, 'Sumaste. Son filas por columnas.'], [a * b / l, `Dividiste el área por el lado. Cada baldosa cubre ${l * l} ${c2}.`]],
            por: `${m(`${a / l} · ${b / l} = ${a / l * b / l}`)} baldosas.`
          })
        },
        {
          tipo: 'txt', q: '"Si duplico los lados de una foto, uso el doble de papel". ¿Es cierto?',
          modelo: 'No. Se usa cuatro veces más papel. Con el doble de base entran dos copias en una fila, y con el doble de altura entran dos filas: cuatro copias. Lo que se duplica es el borde.',
          mirar: ['Cuenta cuántas copias entran.', 'Distingue qué pasa con el área y qué con el borde.']
        }
      ]
    },
    {
      id: 'piezas', t: 'Paralelogramo y triángulo', sec: 'Secciones 3.1 y 3.2', pag: '169 a 171', antes: ['rectangulo'],
      meta: 'Encontrar las fórmulas moviendo piezas y usar bien la altura.',
      esencial: [
        ['Mover una pieza no cambia el área.', ''],
        ['El paralelogramo se transforma en un rectángulo.', `${m(`A = ${b_} · ${h_}`)}`],
        ['Dos triángulos iguales forman un paralelogramo.', `Por eso el triángulo es la mitad: ${m(`A = ${fr(`${b_} · ${h_}`, 2)}`)}.`],
        ['La altura es perpendicular a la base.', 'No es el lado inclinado. Puede caer fuera de la figura.']
      ],
      fig: () => svg(340, 130, P([[60, 88], [100, 14], [100, 88]], 'g') + P([[100, 88], [100, 14], [260, 14], [220, 88]], 'b') + P([[220, 88], [260, 14], [260, 88]], 'cl') + `<path class="eje" d="M220 88H260V14"/>` + recto(100, 88) + T(112, 56, 'h', 'f') + T(140, 105, 'b', 'f') + `<path class="nada" d="M84 112Q160 136 236 112" ${PUNTA}/>`, 'El triángulo de la izquierda se traslada a la derecha y arma un rectángulo'),
      ejemplo: {
        t: 'Un triángulo tiene base 12 cm y altura 3,5 cm. El pie de la altura cae fuera de la base. ¿Cuál es su área?',
        pasos: [
          ['12 · 3,5 = 42', 'El paralelogramo con esa base y esa altura.'],
          [`${fr(42, 2)} = 21`, `El triángulo es la mitad: 21 ${c2}.`],
          ['Que caiga afuera no importa', 'Dos copias arman igual un paralelogramo de base 12 y altura 3,5.']
        ]
      },
      cuidado: 'Si te dan el lado inclinado, es un dato para el perímetro, no para el área.',
      videos: [['area-piezas', 'Mover piezas conserva el área']],
      ej: [
        {
          tipo: 'num', ini: [11, 8, 7], rnd: () => { const h = azar(3, 9); return [azar(5, 15), h + azar(1, 3), h]; },
          make: (b, l, h) => ({
            q: `Un paralelogramo tiene base ${b} cm, lado inclinado ${l} cm y altura ${h} cm. ¿Cuál es su área?`, r: b * h, u: 'cm²',
            pistas: ['Al mover el triángulo, ¿qué rectángulo queda?', `Queda uno de ${b} por ${h}.`],
            err: [[b * l, 'Usaste el lado inclinado. La altura es la perpendicular.'], [b * h / 2, 'La mitad corresponde al triángulo.'], [2 * (b + l), 'Ese es el perímetro.']].filter(z => z[0] !== b * h),
            por: `${m(`${b} · ${h} = ${b * h}`)} ${c2}.`
          })
        },
        {
          tipo: 'num', ini: [10, 7], rnd: () => [azar(3, 16), azar(3, 14)],
          make: (b, h) => ({
            q: `Un triángulo tiene base ${b} cm y altura ${h} cm. ¿Cuál es su área?`, r: b * h / 2, u: 'cm²',
            pistas: ['Dos triángulos iguales forman un paralelogramo.', `El paralelogramo tiene ${b * h} ${c2}.`],
            err: [[b * h, 'Esa es el área del paralelogramo. El triángulo es la mitad.'], [b + h, 'Sumaste. El área sale de base por altura.']].filter(z => z[0] !== b * h / 2),
            por: `${m(`${fr(`${b} · ${h}`, 2)} = ${n(b * h / 2)}`)} ${c2}.`
          })
        },
        {
          tipo: 'num', ini: [8, 5], rnd: () => { const h = azar(3, 12), b = azar(3, 14); return [b, h]; },
          make: (b, h) => ({
            q: `Un triángulo tiene ${n(b * h / 2)} ${c2} de área y su base mide ${b} cm. ¿Cuánto mide la altura?`, r: h, u: 'cm',
            pistas: ['Dos triángulos como ese forman un paralelogramo. ¿Qué área tiene?', m(`${b} · ${h_} = ${b * h}`)],
            err: [[h / 2, 'Dividiste el área por la base. Falta tener en cuenta que el triángulo es la mitad.']],
            por: `${m(`${b} · ${h_} = ${b * h}`)}, así que la altura mide ${h} cm. Comprobación: ${m(`${fr(`${b} · ${h}`, 2)} = ${n(b * h / 2)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [10, 6, 4], rnd: () => [azar(6, 14), azar(4, 9), 2 * azar(1, 5)],
          make: (b, h, t) => ({
            q: `Un frente de casa es un rectángulo de ${b} m de base y ${h} m de alto, con un triángulo encima de la misma base y ${t} m de altura. ¿Cuál es el área total?` + (() => { const k = Math.min(150 / b, 110 / (h + t)), W = b * k, H = h * k, Q = t * k; return svg(340, H + Q + 30, P([[170 - W / 2, Q + 6], [170, 6], [170 + W / 2, Q + 6]], 'g') + R(170 - W / 2, Q + 6, W, H, 'b') + T(170, H + Q + 24, `${b} m`) + T(162 - W / 2, Q + H / 2 + 10, `${h} m`, 'der') + `<line class="eje" x1="170" y1="6" x2="170" y2="${Q + 6}"/>` + T(178 + W / 2, Q / 2 + 12, `${t} m`, 'izq'), 'Un rectángulo con un triángulo encima'); })(), r: b * h + b * t / 2, u: 'm²',
            pistas: ['Partila en dos piezas y sumá las áreas.', `Rectángulo: ${b * h}. Triángulo: ${m(`${fr(`${b} · ${t}`, 2)}`)}.`],
            err: [[b * h + b * t, 'El triángulo es la mitad de base por altura.'], [b * h, 'Falta el triángulo.']],
            por: `${m(`${b} · ${h} + ${fr(`${b} · ${t}`, 2)} = ${b * h} + ${b * t / 2} = ${b * h + b * t / 2}`)} m<sup>2</sup>.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien calculó el área de un paralelogramo de base 9 cm, lado inclinado 6 cm y altura 5 cm haciendo 9 · 6. Mostrale con piezas por qué no.',
          modelo: 'Corto el triángulo de un costado por la altura y lo traslado al otro lado. Queda un rectángulo de base 9 y altura 5: 45 cm². El lado de 6 cm es el borde inclinado del triángulo que moví; no es el alto del rectángulo.',
          mirar: ['Describe el corte y el traslado.', 'Dice que la altura del rectángulo es 5, no 6.']
        }
      ]
    },
    {
      id: 'cuerpos', t: 'Desarrollos y área total', sec: 'Sección 4.1', pag: '176 y 177', antes: ['rectangulo'],
      meta: 'Desplegar una caja y calcular cuánto material la cubre.',
      esencial: [
        ['Un prisma recto tiene dos bases iguales y caras laterales rectangulares.', 'Una caja es un prisma con todas sus caras rectangulares.'],
        ['El desarrollo es el cuerpo desplegado en el plano.', 'Al plegarlo, tiene que cerrar sin superponerse.'],
        ['El área total es la suma de las áreas de todas las caras.', 'En una caja, las caras vienen de a dos iguales.']
      ],
      fig: () => { const k = 15, x0 = 48, y0 = 8, [a, b, c] = [6, 3, 2]; const r = (x, y, w, h, t, z) => R(x0 + x * k, y0 + y * k, w * k, h * k, z) + T(x0 + (x + w / 2) * k, y0 + (y + h / 2) * k + 5, t, 'f'); return svg(340, 170, r(c, 0, a, b, '1', 'b') + r(c, b, a, c, '2', 'cl') + r(c, b + c, a, b, '1', 'b') + r(c, 2 * b + c, a, c, '2', 'cl') + r(0, 0, c, b, '3', 'g') + r(c + a, 0, c, b, '3', 'g') + T(220, 50, 'Cada cara y su', 'izq') + T(220, 66, 'opuesta llevan', 'izq') + T(220, 82, 'el mismo número.', 'izq'), 'Desarrollo de una caja de 6 por 3 por 2'); },
      ejemplo: {
        t: 'Área total de una caja de 6 cm por 3 cm por 2 cm',
        pasos: [
          ['6 · 3 = 18', 'Tapa y fondo: hay dos.'],
          ['6 · 2 = 12', 'Adelante y atrás: hay dos.'],
          ['3 · 2 = 6', 'Los costados: hay dos.'],
          ['2 · (18 + 12 + 6) = 72', `El total, en ${c2}.`]
        ]
      },
      cuidado: `No alcanza con tener seis cuadrados para armar un cubo. Si cuatro forman un bloque de 2 por 2, no se puede plegar.`,
      videos: [['plegar-una-caja', 'Plegar una caja']],
      ej: [
        {
          tipo: 'num', ini: [5, 4, 3], rnd: () => { const c = azar(2, 5), b = c + azar(0, 3); return [b + azar(1, 4), b, c]; },
          make: (a, b, c) => ({
            q: `¿Cuál es el área total de esta caja?` + caja(a, b, c), r: 2 * (a * b + a * c + b * c), u: 'cm²',
            pistas: ['Hay tres pares de caras iguales.', `Las tres caras distintas miden ${a * b}, ${a * c} y ${b * c} ${c2}.`],
            err: [[a * b + a * c + b * c, 'Contaste tres caras. Cada una tiene otra igual enfrente.'], [a * b * c, `Ese es el volumen, en ${c3}.`]].filter(z => z[0] !== 2 * (a * b + a * c + b * c)),
            por: `${m(`2 · (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)}`)} ${c2}.`
          })
        },
        {
          tipo: 'num', ini: [4], rnd: () => [azar(2, 12)],
          make: a => ({
            q: `Un cubo tiene ${a} cm de arista. ¿Cuál es su área total?`, r: 6 * a * a, u: 'cm²',
            pistas: ['¿Cuántas caras tiene y qué forma tienen?', `Son 6 cuadrados de ${a} por ${a}.`],
            err: [[a * a, 'Esa es una sola cara.'], [a * a * a, `Ese es el volumen, en ${c3}.`], [4 * a * a, 'Contaste cuatro caras. Faltan la tapa y el fondo.']].filter(z => z[0] !== 6 * a * a),
            por: `${m(`6 · ${a} · ${a} = ${6 * a * a}`)} ${c2}.`
          })
        },
        {
          tipo: 'num', ini: [30, 20, 10], rnd: () => [10 * azar(3, 6), 10 * azar(2, 3), 5 * azar(1, 4)],
          make: (a, b, c) => ({
            q: `Una bandeja sin tapa mide ${a} cm de largo, ${b} de ancho y ${c} de alto. ¿Cuántos ${c2} de cartón lleva, sin contar pestañas?`, r: a * b + 2 * (a * c + b * c), u: 'cm²',
            pistas: ['¿Cuántas caras tiene?', `Un fondo de ${n(a * b)} y dos pares de costados.`],
            err: [[2 * (a * b + a * c + b * c), 'Contaste la tapa, y no tiene.'], [a * b + a * c + b * c, 'Los costados vienen de a dos.']],
            por: `${m(`${n(a * b)} + 2 · ${n(a * c)} + 2 · ${n(b * c)} = ${n(a * b + 2 * (a * c + b * c))}`)} ${c2}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Cuál de estos cuerpos tiene dos bases iguales y paralelas, y caras laterales rectangulares?', ok: 0, ops: ['Un prisma recto', 'Una pirámide', 'Un cono'],
            pistas: ['Pensá en una caja de zapatos.', 'La pirámide termina en un vértice.'],
            err: [[1, 'Tiene una sola base y sus caras laterales son triángulos.'], [2, 'Tiene una sola base circular y una superficie curva.']],
            por: 'Una caja es un prisma recto.'
          })
        },
        {
          tipo: 'txt', q: 'Dibujá en tu hoja el desarrollo de una caja de 4 cm por 3 cm por 2 cm. ¿Cómo controlás que cierre?',
          modelo: 'Hacen falta seis rectángulos: dos de 4 por 3, dos de 4 por 2 y dos de 3 por 2. Los lados que se van a pegar tienen que medir lo mismo, y cada cara tiene que quedar enfrente de su igual. El área total es 2 · (12 + 8 + 6) = 52 cm². Para estar del todo seguro, lo recorto y lo pliego.',
          mirar: ['Hay seis caras, iguales de a dos.', 'Los bordes que se juntan miden lo mismo.']
        }
      ]
    },
    {
      id: 'circulo', t: 'Circunferencia y círculo', sec: 'Sección 3.4', pag: '173 y 174', antes: ['piezas'],
      meta: 'Calcular el largo de una circunferencia y el área de un círculo, sabiendo qué es π.',
      esencial: [
        ['En toda circunferencia, el largo dividido el diámetro da lo mismo.', `Ese número es ${PI}, un poco más de 3: ${m(`${PI} ≈ 3,14`)}.`],
        ['Longitud de la circunferencia.', m(`L = ${PI} · ${d_}`)],
        ['Área del círculo.', m(`A = ${PI} · ${r_}<sup>2</sup>`)],
        ['Antes de calcular, estimá.', `El largo está entre 3 y 4 diámetros. El área, entre 2 y 4 veces ${m(`${r_}<sup>2</sup>`)}.`]
      ],
      fig: () => svg(340, 148, R(110, 8, 120, 120, 'b') + C(170, 68, 60, 'g') + P([[170, 8], [230, 68], [170, 128], [110, 68]], 'nada') + C(170, 68, 3, 'n') + L(170, 68, 230, 68) + T(200, 62, 'r', 'f'), 'Un círculo entre dos cuadrados'),
      ejemplo: {
        t: 'Una rueda tiene 60 cm de diámetro. ¿Cuánto avanza en una vuelta?',
        pasos: [
          ['Entre 180 y 240 cm', 'Estimamos: entre 3 y 4 diámetros.'],
          [`${PI} · 60 ≈ 3,14 · 60`, 'En una vuelta avanza lo que mide su borde.'],
          ['3,14 · 60 = 188,4', 'Avanza unos 188 cm. Está dentro de lo estimado.']
        ]
      },
      cuidado: `En ${m(`${PI} · ${r_}<sup>2</sup>`)}, el cuadrado es solo del radio. Con ${m(`${r_} = 5`)}: primero ${m('5 · 5 = 25')} y después ${m('3,14 · 25')}.`,
      videos: [['rueda-y-pi', 'La rueda y π']],
      ej: [
        {
          tipo: 'num', ini: [20], rnd: () => [azar(2, 50)],
          make: d => ({
            q: `¿Cuánto mide una circunferencia de ${d} cm de diámetro? Usá 3,14.`, r: +(3.14 * d).toFixed(4), u: 'cm',
            pistas: [`Está entre ${3 * d} y ${4 * d} cm.`, m(`3,14 · ${d}`)],
            err: [[+(3.14 * d * 2).toFixed(4), 'Duplicaste: el dato ya es el diámetro.'], [+(3.14 * d * d / 4).toFixed(4), 'Esa es el área del círculo.'], [+(3.14 * d / 2).toFixed(4), 'Usaste el radio.']].filter(z => Math.abs(z[0] - 3.14 * d) > 1e-6),
            por: `${m(`3,14 · ${d} = ${n(3.14 * d)}`)} cm.`
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [azar(3, 20)],
          make: r => ({
            q: `¿Cuál es el área de un círculo de ${r} cm de radio? Usá 3,14.`, r: +(3.14 * r * r).toFixed(4), u: 'cm²',
            pistas: [`Primero el radio al cuadrado: ${r * r}.`, m(`3,14 · ${r * r}`)],
            err: [[+(3.14 * 2 * r).toFixed(4), 'Ese es el largo de la circunferencia.'], [+(3.14 * r * 3.14 * r).toFixed(4), 'El cuadrado es solo del radio.'], [+(3.14 * r).toFixed(4), 'Falta elevar el radio al cuadrado.']],
            por: `${m(`3,14 · ${r * r} = ${n(3.14 * r * r)}`)} ${c2}.`
          })
        },
        {
          tipo: 'op', ini: [30], rnd: () => [10 * azar(2, 9)],
          make: d => ({
            q: `Sin calcular con decimales: ¿cuál puede ser el largo de una circunferencia de ${d} cm de diámetro?`, ok: 1, ops: [`${2 * d} cm`, `${Math.round(3.14 * d)} cm`, `${4 * d + d / 2} cm`],
            pistas: ['Es más que tres diámetros y menos que cuatro.', `Entre ${3 * d} y ${4 * d}.`],
            err: [[0, `Ir y volver por el diámetro ya son ${2 * d} cm. El borde es más largo.`], [2, `Es más que el cuadrado que la encierra, que mide ${4 * d}.`]],
            por: `Está entre ${3 * d} y ${4 * d} cm.`
          })
        },
        {
          tipo: 'txt', q: '¿Qué tiene más superficie: una pizza de 30 cm de diámetro o dos de 20 cm?',
          modelo: 'La de 30 cm. Su radio es 15: 3,14 · 225 = 706,5 cm². Cada pizza de 20 tiene radio 10: 3,14 · 100 = 314, y las dos juntas, 628 cm². Aunque 20 + 20 es más que 30, el área depende del radio al cuadrado.',
          mirar: ['Usa los radios, 15 y 10.', 'Compara áreas, no diámetros.']
        }
      ]
    },
    {
      id: 'volumen', t: 'Volumen y capacidad', sec: 'Sección 4.2', pag: '177 y 178', antes: ['cuerpos'],
      meta: 'Calcular el volumen por capas y pasarlo a litros.',
      esencial: [
        ['El volumen de un prisma recto es el área de la base por la altura.', 'Una capa de 1 cm tiene tantos cubitos como cuadrados tiene la base.'],
        ['En una caja, se multiplican las tres medidas.', 'Todas en la misma unidad.'],
        [`${m(`1 dm<sup>3</sup> = 1.000 ${c3}`)}.`, '10 capas de 10 filas de 10 cubitos.'],
        ['1 litro es lo que entra en 1 dm<sup>3</sup>.', `${m(`1 L = 1.000 ${c3}`)} y ${m(`1 mL = 1 ${c3}`)}.`]
      ],
      fig: () => caja(4, 3, 2, { u: 24 }),
      ejemplo: {
        t: '¿Cuántos litros entran en un cajón que por dentro mide 50 cm por 40 cm por 10 cm?',
        pasos: [
          ['50 · 40 = 2.000', `Área de la base, en ${c2}.`],
          ['2.000 · 10 = 20.000', `Volumen, en ${c3}: diez capas.`],
          [`${fr(20000, 1000)} = 20`, `Cada litro son 1.000 ${c3}: entran 20 L.`]
        ]
      },
      cuidado: 'Para saber cuánto entra, usá las medidas de adentro. Las de afuera incluyen el espesor de las paredes.',
      videos: [['volumen-por-capas', 'Llenar por capas']],
      ej: [
        {
          tipo: 'num', ini: [5, 3, 4], rnd: () => { const b = azar(2, 6); return [b + azar(1, 5), b, azar(2, 7)]; },
          make: (a, b, c) => ({
            q: '¿Cuál es el volumen de esta caja?' + caja(a, b, c), r: a * b * c, u: 'cm³',
            pistas: [`¿Cuántos cubitos de 1 cm entran en el fondo?`, `Entran ${a * b}, y hay ${c} capas.`],
            err: [[2 * (a * b + a * c + b * c), 'Esa es el área total.'], [a + b + c, 'Sumaste las medidas. Cada capa se multiplica por la altura.'], [a * b, 'Esa es una sola capa.']].filter(z => z[0] !== a * b * c),
            por: `${m(`${a} · ${b} · ${c} = ${a * b * c}`)} ${c3}.`
          })
        },
        {
          tipo: 'num', ini: [12, 7], rnd: () => [azar(6, 40), azar(3, 15)],
          make: (a, h) => ({
            q: `Un prisma recto tiene una base triangular de ${a} ${c2} y ${h} cm de altura. ¿Cuál es su volumen?`, r: a * h, u: 'cm³',
            pistas: ['Una capa de 1 cm de alto, ¿cuántos cubitos ocupa?', `Ocupa ${a} ${c3}, y hay ${h} capas.`],
            err: [[a * h / 2, `La mitad ya está en el área de la base, que mide ${a}.`], [a * h / 3, 'Dividir por 3 corresponde a la pirámide.']],
            por: `${m(`${a} · ${h} = ${a * h}`)} ${c3}.`
          })
        },
        {
          tipo: 'num', ini: [0.35], rnd: () => [elegir(0.25, 0.4, 0.75, 1.2, 1.5, 2.25, 3, 0.05, 4.5)],
          make: v => ({
            q: `¿Cuántos ${c3} son ${n(v)} L?`, r: v * 1000, u: 'cm³',
            pistas: [`1 L es 1 dm<sup>3</sup>. ¿Cuántos ${c3} tiene?`, m(`${n(v)} · 1.000`)],
            err: [[+(v * 100).toFixed(4), 'Eso serviría para áreas. En 1 L hay 10 capas de 100 cubitos.'], [+(v * 10).toFixed(4), '10 es la relación entre longitudes. En 1 L hay 1.000 cubitos.']],
            por: `${m(`${n(v)} · 1.000 = ${n(v * 1000)}`)} ${c3}.`
          })
        },
        {
          tipo: 'num', ini: [40, 25, 30], rnd: () => [10 * azar(3, 8), 5 * azar(4, 8), 10 * azar(2, 5)],
          make: (a, b, c) => ({
            q: `Una pecera mide por dentro ${a} cm por ${b} cm por ${c} cm. ¿Cuántos litros entran?`, r: a * b * c / 1000, u: 'L',
            pistas: [`Calculá primero el volumen en ${c3}.`, `Son ${n(a * b * c)} ${c3}. ¿Cuántos hacen un litro?`],
            err: [[a * b * c, `Eso son ${c3}. Falta pasar a litros.`], [a * b * c / 100, `Un litro son 1.000 ${c3}, no 100.`]],
            por: `${m(`${fr(a * b * c, 1000)} = ${n(a * b * c / 1000)}`)} L.`
          })
        },
        {
          tipo: 'txt', q: '¿Por qué el volumen de una caja se calcula multiplicando y no sumando las tres medidas? Explicalo con cubitos.',
          modelo: 'En una caja de 4 por 3 por 2, el fondo lleva 3 filas de 4 cubitos: 12. Encima entra otra capa igual: 24. Son 2 capas de 12. Sumando daría 9, que no cuenta los cubitos: suma tres largos.',
          mirar: ['Cuenta los cubitos de una capa.', 'Multiplica por la cantidad de capas.']
        }
      ]
    },
    conMat({
      id: 'vistas', t: 'Rectas, planos y vistas de un cuerpo', sec: 'Sección 4', pag: '175', antes: [],
      meta: 'Reconocer posiciones en una caja y dibujar un cuerpo visto desde distintos lados.',
      esencial: [
        ['Dos rectas de una caja pueden ser paralelas, cortarse o ser alabeadas.', 'Alabeadas: no se cortan ni son paralelas. Ningún plano contiene a las dos.'],
        ['Dos planos pueden ser paralelos, perpendiculares u oblicuos.', 'El piso y el techo son paralelos. El piso y una pared, perpendiculares.'],
        ['Una vista es lo que se ve desde un lado, sin profundidad.', 'De frente, desde arriba o desde un costado.'],
        ['Cada columna de cubos muestra su altura.', 'De frente se ve el más alto de cada columna. Desde arriba, una casilla por pila.']
      ],
      fig: () => cajaV(['BF', 'EH']),
      ejemplo: {
        t: '¿Cómo son, en la caja, las rectas BF y EH?',
        pasos: [
          ['BF es vertical', 'Une el piso con el techo.'],
          ['EH va hacia el fondo', 'Está en el techo. No tienen la misma dirección: no son paralelas.'],
          ['No se cortan', 'BF está en la pared derecha y EH, en la izquierda. Por más que se prolonguen, no se tocan.'],
          ['Son alabeadas', 'Ningún plano contiene a las dos.']
        ]
      },
      cuidado: 'En el dibujo dos rectas pueden cruzarse y en la caja no. Fijate en qué cara está cada una.',
      videos: [['ni-paralelas-ni-se-cortan', 'Un cruce que engaña']],
      ej: [
        {
          tipo: 'op', ini: [3, 5], rnd: () => { let i, j, k; do { i = azar(0, 11); j = azar(0, 11); k = [ARIS[i], ARIS[j]].sort().join(' '); } while (i === j || ['AB EF', 'AB BC', 'AB CG', 'BF EH'].includes(k)); return [i, j]; },
          make: (i, j) => { const u = ARIS[i], v = ARIS[j], w = posi(u, v); return {
            q: `¿Cómo son las rectas ${u} y ${v}?` + cajaV([u, v]), ok: w, ops: ['Paralelas', 'Se cortan', 'Alabeadas'],
            pistas: ['¿Tienen la misma dirección?', '¿Comparten algún vértice?'],
            err: [0, 1, 2].filter(q => q !== w).map(q => [q, ['No tienen la misma dirección.', 'No comparten ningún punto, aunque se prolonguen.', w ? 'Comparten un vértice: se cortan.' : 'Tienen la misma dirección: hay un plano que contiene a las dos.'][q]]),
            por: ['Tienen la misma dirección.', `Comparten el vértice ${[...u].find(k => v.includes(k))}.`, 'No tienen la misma dirección ni se tocan.'][w] }; }
        },
        {
          tipo: 'num', ini: [[[2, 1, 1], [1, 1, 0]]], rnd: () => [pila()],
          make: h => { const [f, a, l] = vistaN(h), t = h.flat().reduce((u, v) => u + v, 0); return {
            q: 'Cada cara es un cuadrado. ¿Cuántos cuadrados se ven de frente?' + cubos(h), r: f,
            pistas: ['De frente no se nota la profundidad.', `Mirá cada columna, de izquierda a derecha. ¿Cuál es la pila más alta en cada una?`],
            err: errs(f, [t, 'Esos son los cubos. Los que están uno detrás del otro se ven como uno solo.'], [a, 'Esos se ven desde arriba.'], [l, 'Esos se ven desde un costado.']),
            por: `Las alturas de las columnas son ${h[0].map((v, c) => Math.max(v, h[1][c])).filter(v => v).join(', ')}. Suman ${f}.` }; }
        },
        {
          tipo: 'num', ini: [[[3, 2, 0], [1, 1, 0]]], rnd: () => [pila()],
          make: h => { const [f, a, l] = vistaN(h), t = h.flat().reduce((u, v) => u + v, 0); return {
            q: '¿Cuántos cuadrados se ven desde arriba?' + cubos(h), r: a,
            pistas: ['Desde arriba no se nota la altura.', 'Contá las pilas: cada una se ve como un cuadrado.'],
            err: errs(a, [t, 'Esos son los cubos. Los que están uno sobre otro se ven como uno solo.'], [f, 'Esos se ven de frente.'], [l, 'Esos se ven desde un costado.']),
            por: `Hay ${a} pilas.` }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const [u, v, k] = [['la pared de adelante', 'la pared del fondo', 0], ['el techo', 'la pared de la derecha', 1], ['la pared de adelante', 'la pared de la izquierda', 1], ['el piso', 'el techo de una casa a dos aguas', 2]][w]; return {
            q: `¿Cómo son ${u} y ${v}${w < 3 ? ', en una caja' : ''}?`, ok: k, ops: ['Paralelos', 'Perpendiculares', 'Oblicuos'],
            pistas: ['¿Se cortan si se prolongan?', 'Si se cortan, ¿forman un ángulo recto?'],
            err: [0, 1, 2].filter(q => q !== k).map(q => [q, ['Se cortan, así que no son paralelos.', k ? 'Se cortan, pero inclinados.' : 'No se cortan nunca.', k ? 'Forman un ángulo recto.' : 'No se cortan nunca.'][q]]),
            por: ['No se cortan nunca.', 'Se cortan en ángulo recto.', 'Se cortan, pero no en ángulo recto.'][k] }; }
        },
        {
          tipo: 'txt', q: 'De un cuerpo de cubos se ve lo mismo de frente y desde arriba: un cuadrado de 2 por 2. Encontrá dos cuerpos distintos que cumplan. ¿Cuántos cubos usaste en cada uno?',
          modelo: 'Uno es el cubo grande de 2 por 2 por 2, con 8 cubos. Si se sacan los dos de arriba que están adelante quedan 6: de frente siguen viéndose dos columnas de altura 2, por las de atrás, y desde arriba, cuatro casillas. También se puede con 6 sacando uno de adelante y otro de atrás, de columnas distintas.',
          mirar: ['Muestra dos cuerpos con las mismas vistas.', 'Explica que hay cubos que no cambian la vista.']
        }
      ]
    }),
    conMat({
      id: 'paralelogramo', t: 'Diagonales y construcción del paralelogramo', sec: 'Sección 3.1', pag: '169 y 170', antes: [],
      meta: 'Usar que las diagonales se cortan en su punto medio, y construirlo con tres datos distintos.',
      esencial: [
        ['Los lados opuestos son paralelos y miden lo mismo.', 'Una diagonal lo parte en dos triángulos congruentes.'],
        ['Las diagonales se cortan en su punto medio.', 'AO = OC y BO = OD.'],
        ['Se construye con dos lados y el ángulo que forman.', 'Por cada extremo se traza la paralela al otro lado.'],
        ['También con las diagonales y el ángulo que forman.', 'Se cruzan por sus puntos medios y se unen los extremos.'],
        ['O con la base, la altura y el otro lado.', 'El segundo vértice sale de la paralela a la base, con el compás.']
      ],
      fig: () => { const A_ = [60, 118], B_ = [212, 118], D_ = [112, 26], C_ = [264, 26], O_ = [162, 72], q = (a, t, dx, dy) => T(a[0] + dx, a[1] + dy, t, 'f'); return svg(340, 144, P([A_, B_, C_, D_], 'cl') + L(...A_, ...C_, 'gr') + L(...B_, ...D_, 'gr') + C(...O_, 4, 'n') + q(A_, 'A', -12, 8) + q(B_, 'B', 12, 10) + q(C_, 'C', 12, 0) + q(D_, 'D', -12, 0) + q(O_, 'O', 0, 21), 'Paralelogramo ABCD con sus dos diagonales, que se cortan en O'); },
      ejemplo: {
        t: 'Construir un paralelogramo con diagonales de 8 cm y 5 cm que forman 60°',
        pasos: [
          ['AC = 8 cm', 'Trazamos una diagonal y marcamos su punto medio, O.'],
          ['AO = OC = 4 cm', 'La otra también pasa por O.'],
          ['Ángulo de 60° en O', 'Trazamos la recta de la segunda diagonal.'],
          ['BO = OD = 2,5 cm', 'Llevamos la mitad de 5 cm a cada lado de O.'],
          ['ABCD', 'Unimos los cuatro extremos en orden.']
        ]
      },
      cuidado: 'Se cortan en el punto medio, pero no siempre miden lo mismo ni forman 90°.',
      videos: [['dos-varillas-por-el-medio', 'Dos segmentos por el medio']],
      ej: [
        {
          tipo: 'num', ini: [7, 9], rnd: () => [azar(3, 18), azar(3, 18)],
          make: (a, b) => ({
            q: `Las diagonales del paralelogramo ABCD se cortan en O. AC mide ${2 * a} cm y BO mide ${b} cm. ¿Cuánto miden OC y BD?`, r: [a, 2 * b], rot: ['OC', 'BD'],
            pistas: ['O es el punto medio de cada diagonal.', 'OC es la mitad de AC. BO es la mitad de BD.'],
            err: [[[2 * a, b], 'OC es la mitad de AC, y BD es el doble de BO.'], [[a, b], 'BO es la mitad de BD.'], [[2 * a, 2 * b], 'OC es la mitad de AC.']],
            por: `${2 * a} ÷ 2 = ${a} y 2 · ${b} = ${2 * b}`
          })
        },
        {
          tipo: 'num', ini: [70], rnd: () => { let a; do a = azar(35, 145); while (a === 90); return [a]; },
          make: a => ({
            q: `Las diagonales se cortan en O y el ángulo AOB mide ${a}°. ¿Cuánto miden los ángulos COD y BOC?`, r: [a, 180 - a], rot: ['COD', 'BOC'], u: '°',
            pistas: ['COD es opuesto por el vértice de AOB.', 'AOB y BOC forman juntos un ángulo llano.'],
            err: [[[180 - a, a], 'Están al revés: COD está enfrente de AOB.'], [[a, a], 'BOC está al lado de AOB: juntos suman 180°.'], [[a, 90 - a], 'Juntos forman un ángulo llano, de 180°.']],
            por: `COD = ${a}° y BOC = 180° − ${a}° = ${180 - a}°.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const [q, k] = [['las dos diagonales y el ángulo que forman', 1], ['dos lados y el ángulo que forman', 0], ['la base, la altura y el otro lado', 2], ['un lado de 6 cm, otro de 4 cm y un ángulo de 50° entre ellos', 0]][w]; return {
            q: `Querés construir un paralelogramo y conocés ${q}. ¿Cómo empezás?`, ok: k, ops: ['Copio el ángulo y marco un lado en cada semirrecta', 'Cruzo dos segmentos por sus puntos medios', 'Trazo la base y una paralela a esa distancia'],
            pistas: ['¿Qué te dan: lados, diagonales o una altura?', 'Empezá por lo que ya sabés medir.'],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, ['Para eso hacen falta dos lados y su ángulo.', 'Para eso hacen falta las diagonales.', 'Para eso hace falta la altura.'][i]]), por: ['Con el ángulo y los dos lados quedan tres vértices.', 'Las diagonales se cortan en su punto medio.', 'La altura es la distancia entre las dos paralelas.'][k] }; }
        },
        {
          tipo: 'op', ini: [6, 6, 4, 4], rnd: () => { const a = azar(3, 9), b = azar(3, 9); return azar(0, 1) ? [a, a, b, b] : [a, a + azar(1, 3), b, b]; },
          make: (a, b, c, d) => { const ok = a === b ? 0 : 1; return {
            q: `Las diagonales de un cuadrilátero ABCD se cortan en O. Miden AO = ${a} cm, OC = ${b} cm, BO = ${c} cm y OD = ${d} cm. ¿Es un paralelogramo?`, ok, ops: ['Sí', 'No', 'Solo si las diagonales forman 90°'],
            pistas: ['¿O es el punto medio de AC? ¿Y de BD?', 'Tiene que ser el punto medio de las dos.'],
            err: [[1 - ok, ok ? 'O no es el punto medio de AC.' : 'O es el punto medio de las dos: es un paralelogramo.'], [2, 'El ángulo puede ser cualquiera. Lo que importa es que O sea el punto medio de las dos.']],
            por: ok ? 'En un paralelogramo, AO y OC son iguales.' : 'Al unir los extremos queda un paralelogramo.' }; }
        },
        {
          tipo: 'txt', q: '¿Por qué son congruentes los triángulos AOB y COD de un paralelogramo? ¿Qué se deduce para AO y OC?',
          modelo: 'AB y CD miden lo mismo, porque son lados opuestos. Como son paralelos, los ángulos en A y en C son alternos internos y son iguales, y también los ángulos en B y en D. Con un lado y los dos ángulos de sus extremos, son congruentes por ALA. Entonces AO = OC y BO = OD.',
          mirar: ['Nombra el lado igual y los dos pares de ángulos.', 'Concluye que O es el punto medio.']
        }
      ]
    })
  ],

  diag: [
    { t: 'bordear', q: '¿Qué hay que medir para saber cuánto zócalo lleva una habitación?', ok: 0, ops: ['El perímetro', 'El área', 'El volumen'], err: { 1: 'El zócalo va por el borde del piso, no lo cubre.', 2: 'El volumen mide el espacio de la habitación.' } },
    { t: 'bordear', q: 'Dos cuadrados de 4 cm de lado se pegan por un lado completo. ¿Cuál es el perímetro de la figura?', ok: 2, ops: ['32 cm', '28 cm', '24 cm'], err: { 0: 'Sumaste los dos perímetros. El lado pegado ya no es borde.', 1: 'El lado pegado se descuenta en los dos cuadrados.' } },
    { t: 'rectangulo', q: `¿Cuántos ${c2} son 2 dm<sup>2</sup>?`, ok: 1, ops: ['20', '200', '2.000'], err: { 0: '1 dm son 10 cm, pero en 1 dm² entran 10 filas de 10 cuadrados.', 2: 'Un decímetro cuadrado tiene 100 centímetros cuadrados, no 1.000.' } },
    { t: 'rectangulo', q: 'Si se duplican la base y la altura de un rectángulo, ¿qué pasa con el área?', ok: 2, ops: ['Se duplica', 'Aumenta 4 cm²', 'Se multiplica por 4'], err: { 0: 'Se duplica el perímetro. En el grande entran cuatro copias.', 1: 'Depende del tamaño: se multiplica, no se suma.' } },
    { t: 'piezas', q: 'Un triángulo tiene base 8 cm y altura 5 cm. ¿Cuál es su área?', ok: 0, ops: [`20 ${c2}`, `40 ${c2}`, `13 ${c2}`], err: { 1: 'Ese es el paralelogramo. El triángulo es la mitad.', 2: 'Sumaste la base y la altura.' } },
    { t: 'piezas', q: 'Un paralelogramo tiene base 10 cm, lado inclinado 7 cm y altura 6 cm. ¿Cuál es su área?', ok: 1, ops: [`70 ${c2}`, `60 ${c2}`, `30 ${c2}`], err: { 0: 'Usaste el lado inclinado. Hay que usar la altura.', 2: 'La mitad corresponde al triángulo.' } },
    { t: 'cuerpos', q: 'Una caja tiene caras de 10, 15 y 6 cm², cada una repetida enfrente. ¿Cuál es su área total?', ok: 2, ops: [`31 ${c2}`, `900 ${c2}`, `62 ${c2}`], err: { 0: 'Contaste tres caras. Son seis.', 1: 'El área total se suma.' } },
    { t: 'cuerpos', q: '¿Qué es el desarrollo plano de un cuerpo?', ok: 0, ops: ['Sus caras desplegadas, que se pueden plegar para armarlo', 'El dibujo del cuerpo visto de frente', 'El área de su base'], err: { 1: 'Esa es una vista: no muestra todas las caras.', 2: 'El área es un número. El desarrollo es una figura.' } },
    { t: 'circulo', q: '¿Cuánto mide, más o menos, una circunferencia de 10 cm de diámetro?', ok: 1, ops: ['20 cm', '31 cm', '79 cm'], err: { 0: 'Mide un poco más de tres diámetros.', 2: 'Ese es el área del círculo, en cm².' } },
    { t: 'circulo', q: 'Un círculo tiene 3 cm de radio. ¿Qué cuenta da su área?', ok: 2, ops: [m('3,14 · 3'), m('3,14 · 6'), m('3,14 · 9')], err: { 0: 'Falta elevar el radio al cuadrado: 3 · 3.', 1: 'Esa cuenta da el largo de la circunferencia.' } },
    { t: 'volumen', q: 'Una caja mide 5 cm por 4 cm por 2 cm. ¿Cuál es su volumen?', ok: 0, ops: [`40 ${c3}`, `11 ${c3}`, `76 ${c3}`], err: { 1: 'Sumaste las medidas.', 2: 'Esa es el área total: 2 · (20 + 10 + 8).' } },
    { t: 'volumen', q: `¿Cuántos litros son 3.000 ${c3}?`, ok: 1, ops: ['30', '3', '300'], err: { 0: 'Un litro son 1.000 cm³, no 100.', 2: 'Un litro son 1.000 cm³, no 10.' } },
    ...conMat([
    { t: 'vistas', q: 'Dos rectas no se cortan ni son paralelas. ¿Cómo se llaman?', ok: 2, ops: ['Perpendiculares', 'Oblicuas', 'Alabeadas'], err: { 0: 'Las perpendiculares se cortan en ángulo recto.', 1: 'Las oblicuas se cortan, sin formar un ángulo recto.' } },
    { t: 'vistas', q: 'Apilás tres cubos en una torre. ¿Qué se ve desde arriba?', ok: 0, ops: ['Un cuadrado', 'Tres cuadrados', 'Un rectángulo de 3 por 1'], err: { 1: 'Los de abajo quedan tapados.', 2: 'Eso se ve de frente.' } },
    { t: 'paralelogramo', q: 'Las diagonales de un paralelogramo se cortan en O. ¿Qué se cumple siempre?', ok: 1, ops: ['Las diagonales miden lo mismo', 'O es el punto medio de las dos', 'Forman un ángulo de 90°'], err: { 0: 'Eso pasa en el rectángulo, no en todos.', 2: 'Eso pasa en el rombo, no en todos.' } },
    { t: 'paralelogramo', q: 'Para construir un paralelogramo con sus diagonales y el ángulo que forman, ¿cómo se cruzan?', ok: 0, ops: ['Por sus puntos medios', 'Por un extremo', 'En cualquier punto'], err: { 1: 'Entonces formarían un ángulo con vértice en un extremo, no dos diagonales que se cruzan.', 2: 'Si no es el punto medio, los lados opuestos no quedan paralelos.' } }
    ])
  ],

  examen: [
    {
      temas: ['bordear', 'rectangulo'], q: ['Un patio rectangular mide 9 m por 6 m.', ['¿Cuántos metros de cantero lleva todo el borde?', '¿Cuántos metros cuadrados de césped cubren el patio?', 'Dibujá otro rectángulo con el mismo perímetro y menos área.']],
      res: [`<b>a)</b> ${m('2 · (9 + 6) = 30')} m.`, `<b>b)</b> ${m('9 · 6 = 54')} m<sup>2</sup>.`, `<b>c)</b> Por ejemplo, 12 m por 3 m: ${m('2 · (12 + 3) = 30')} m de borde y ${m('12 · 3 = 36')} m<sup>2</sup>.`],
      si: 'Cada respuesta lleva su unidad: m o m².', no: 'Contestar 54 en a y 30 en b.'
    },
    {
      temas: ['rectangulo'], q: ['', ['Un compañero escribió 5 dm<sup>2</sup> = 50 cm<sup>2</sup>. Corregilo y explicá con filas y columnas.', 'Un mantel se agranda: se triplican el largo y el ancho. ¿Cuánta tela más lleva?']],
      res: [`<b>a)</b> En 1 dm<sup>2</sup> hay 10 filas de 10 cuadrados de 1 cm: 100 ${c2}. Entonces 5 dm<sup>2</sup> son ${m('5 · 100 = 500')} ${c2}.`, `<b>b)</b> Nueve veces la tela del chico, porque entran ${m('3 · 3 = 9')} copias. El perímetro se triplica.`],
      si: 'Explica contando cuadrados o copias.', no: 'Decir "se corre la coma" sin explicar cuántos lugares ni por qué.'
    },
    {
      temas: ['piezas'], q: ['', ['Calculá el área de un paralelogramo de base 12 cm, altura 5 cm y lado inclinado 6 cm.', 'Calculá el área de un triángulo de base 12 cm y altura 5 cm.', 'Explicá con piezas la relación entre las dos.']],
      res: [`<b>a)</b> ${m('12 · 5 = 60')} ${c2}. El 6 no se usa.`, `<b>b)</b> ${m(`${fr('12 · 5', 2)} = 30`)} ${c2}.`, '<b>c)</b> Dos copias del triángulo, una girada media vuelta, forman un paralelogramo con la misma base y la misma altura.'],
      si: 'Dice por qué no usa el lado inclinado.', no: 'En a, multiplicar 12 por 6.'
    },
    {
      temas: ['cuerpos'], q: ['Una caja de regalo mide 20 cm por 15 cm por 10 cm.', ['¿Cuántos cm<sup>2</sup> de papel la cubren justo, sin superponer?', 'Dibujá un desarrollo posible e indicá las medidas.']],
      res: [`<b>a)</b> ${m('2 · (20 · 15 + 20 · 10 + 15 · 10) = 2 · 650 = 1.300')} ${c2}.`, '<b>b)</b> Seis rectángulos: dos de 20 por 15, dos de 20 por 10 y dos de 15 por 10. Los bordes que se pegan miden lo mismo.'],
      si: 'Cuenta las seis caras.', no: 'Calcular 20 · 15 · 10: eso es el volumen.'
    },
    {
      temas: ['volumen'], q: ['Un tanque con forma de caja mide por dentro 1 m por 80 cm por 50 cm.', ['¿Cuántos litros entran?', 'Tiene agua hasta la mitad de la altura. ¿Cuántos litros hay?', '¿Por qué hay que usar las medidas de adentro?']],
      res: [`<b>a)</b> En cm: ${m('100 · 80 · 50 = 400.000')} ${c3}, que son 400 L.`, `<b>b)</b> La mitad de las capas: 200 L.`, '<b>c)</b> Porque las de afuera incluyen el espesor de las paredes, donde no entra agua.'],
      si: 'Pasa todo a la misma unidad antes de multiplicar.', no: 'Multiplicar 1 · 80 · 50 mezclando metros y centímetros.'
    },
    {
      temas: ['circulo'], q: ['Una mesa redonda tiene 1 m de diámetro. Usá 3,14.', ['Estimá entre qué valores está el largo de su borde. Después calculalo.', '¿Cuál es el área de la tapa?']],
      res: [`<b>a)</b> Está entre 3 m y 4 m. ${m('3,14 · 1 = 3,14')} m.`, `<b>b)</b> El radio es 0,5 m: ${m('3,14 · 0,5 · 0,5 = 0,785')} m<sup>2</sup>.`],
      si: 'Distingue diámetro y radio.', no: 'En b, usar 1 como radio.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[11].resumen = {
  bordear: [
    ['Qué mide cada una', 'Perímetro: cuánto mide el borde. Va en cm.<br>Área: cuánta superficie cubre. Va en {cm^2}.<br>Volumen: cuánto espacio ocupa. Va en {cm^3}.', 'En una pileta: el borde es perímetro, el piso es área y el agua es volumen.', '', ''],
    ['Juntar dos piezas', 'Las áreas se suman. Los perímetros no, porque los lados que se pegan dejan de ser borde.', 'Dos cuadrados de 5 cm: cada uno tiene 20 cm de borde, pero juntos tienen 30 cm, no 40.', '', ''],
    ['Igual borde, distinta área', 'Dos figuras pueden tener el mismo perímetro y cubrir distinto.', 'Un rectángulo de 4 por 6 y otro de 2 por 8 tienen 20 cm de borde. El primero cubre {24 cm^2} y el segundo, {16 cm^2}.', '', '']
  ],
  rectangulo: [
    ['Área y perímetro del rectángulo', 'Para el área, multiplicá base por altura. Para el perímetro, sumá los cuatro lados.', '6 cm por 3 cm:<br>área: {6 · 3 = 18}, o sea {18 cm^2};<br>perímetro: {6 + 3 + 6 + 3 = 18}, o sea 18 cm.', '{A = b · h}<br>{P = 2 · b + 2 · h}', 'Aunque dé el mismo número, no es lo mismo: cambia la unidad.'],
    ['Agrandar al doble', 'Si duplicás los dos lados, el borde se duplica, pero el área queda 4 veces más grande.', 'De 6 por 3 a 12 por 6: entran 4 rectángulos como el primero.', 'Si los lados se multiplican por {k}, el perímetro se multiplica por {k} y el área, por {k^2}.', ''],
    ['Pasar de una unidad de área a otra', 'Un metro tiene 100 cm, pero un metro cuadrado tiene 100 filas de 100 cuadraditos.', 'Un piso de {2 m^2} tiene {20.000 cm^2}.', '{1 m^2 = 10.000 cm^2}<br>{1 dm^2 = 100 cm^2}', '']
  ],
  piezas: [
    ['Paralelogramo', 'Si cortás la punta y la pasás al otro lado, queda un rectángulo. Por eso se calcula igual: base por altura.', 'Base 5 cm y altura 3 cm: {5 · 3 = 15}, o sea {15 cm^2}.', '{A = b · h}', 'La altura se mide derecho, no por el lado inclinado.'],
    ['Triángulo', 'Es la mitad de un paralelogramo: base por altura, dividido 2.', 'Base 6 cm y altura 4 cm: {[6 · 4/2] = 12}, o sea {12 cm^2}.', '{A = [b · h/2]}', 'La altura puede quedar afuera del triángulo.'],
    ['Cortar y mover', 'Si cortás una figura y acomodás las piezas de otra manera, el área no cambia.', '', '', 'Las piezas no se pueden encimar. El perímetro sí puede cambiar.']
  ],
  cuerpos: [
    ['Área total de un cuerpo', 'Es la suma de las áreas de todas sus caras. Imaginá que lo desarmás y lo apoyás en la mesa.', 'Una caja tiene 6 caras: 3 pares iguales.', '', ''],
    ['Una caja', 'Calculá las tres caras distintas, sumalas y multiplicá por 2.', 'De 2, 3 y 4 cm, las caras cubren 6, 8 y {12 cm^2}. {2 · (6 + 8 + 12) = 52}, o sea {52 cm^2}.', 'área total = {2 · (a · b + a · c + b · c)}', ''],
    ['Un prisma recto', 'Tiene dos bases iguales y caras rectangulares alrededor. Sumá todo.', 'Si cada base cubre {10 cm^2} y las caras de alrededor, {60 cm^2}: {2 · 10 + 60 = 80}, o sea {80 cm^2}.', 'área total = 2 · área de la base + área de las caras laterales', '']
  ],
  circulo: [
    ['Cuánto mide el borde', 'Un poco más de 3 veces el diámetro. Ese "poco más de 3" es {π}.', 'Diámetro 10 cm: {10 · 3,14 = 31,4}, o sea unos 31,4 cm.', '{L = π · d}, con {d = 2 · r}', 'El diámetro cruza todo el círculo. El radio es la mitad.'],
    ['Cuánto cubre', 'Un poco más de 3 cuadrados que tengan de lado el radio.', 'Radio 5 cm: {5 · 5 = 25} y {25 · 3,14 = 78,5}. Son unos {78,5 cm^2}.', '{A = π · r^2}', 'Primero {r} por {r}, y recién después por {π}.']
  ],
  volumen: [
    ['Volumen de una caja', 'Contá los cubitos de una capa y multiplicá por la cantidad de capas.', '4 por 3 son 12 cubitos en cada capa. Con 2 capas: {12 · 2 = 24}, o sea {24 cm^3}.', '{V = a · b · c}', 'Las tres medidas van en la misma unidad.'],
    ['Volumen de un prisma recto', 'Es la misma idea: lo que ocupa la base, por la altura.', 'Una base de {10 cm^2} y 6 cm de altura: {10 · 6 = 60}, o sea {60 cm^3}.', 'volumen = área de la base · altura', ''],
    ['Litros y centímetros cúbicos', 'Un litro entra justo en un cubo de 10 cm de lado.', 'Una botella de medio litro tiene {500 cm^3}.', '{1 L = 1 dm^3 = 1.000 cm^3}<br>{1 mL = 1 cm^3}', '']
  ],
  vistas: [
    ['Dos rectas en el espacio', 'Pueden ser paralelas, cortarse o ser alabeadas.', 'En la caja, BF y EH son alabeadas: no tienen la misma dirección y no se tocan.', '', 'Que se crucen en el dibujo no quiere decir que se corten en el cuerpo.'],
    ['Vistas', 'Desde cada lado se pierde una medida: de frente, la profundidad; desde arriba, la altura.', 'Una torre de tres cubos es un cuadrado desde arriba y un rectángulo de 1 por 3 de frente.', '', '']
  ],
  paralelogramo: [
    ['Las diagonales', 'Cada una corta a la otra en su punto medio.', 'En el dibujo, si AC mide 8 cm, AO y OC miden 4 cm.', 'AO = OC y BO = OD', 'No siempre son iguales entre sí.'],
    ['Tres maneras de construirlo', 'Con dos lados y su ángulo, con las diagonales y su ángulo, o con la base, la altura y el otro lado.', 'Diagonales de 8 cm y 5 cm: se cruzan en O, a 4 cm y a 2,5 cm de los extremos.', '', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[11].figs = { bordear: 1, rectangulo: 1, piezas: 0, cuerpos: 0, circulo: 1, volumen: 0, vistas: 0, paralelogramo: 0 };
