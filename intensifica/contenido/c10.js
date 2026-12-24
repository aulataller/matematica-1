// Capítulo 10
CAPS[10] = (() => {
const pt = (x0, y0, g, r) => [x0 + r * Math.cos(g * Math.PI / 180), y0 - r * Math.sin(g * Math.PI / 180)];
const f1 = v => +v.toFixed(1);
// Triángulo de base c y lados a (desde B) y b (desde A), con sus rótulos
const triangulo = (c, b, a, { t = [], alto = 150 } = {}) => {
  const X = (c * c + b * b - a * a) / (2 * c), Yv = Math.sqrt(b * b - X * X), k = Math.min(230 / c, alto / Yv), x0 = 170 - c * k / 2, y0 = Yv * k + 24;
  const A1 = [x0, y0], B1 = [x0 + c * k, y0], C1 = [f1(x0 + X * k), f1(y0 - Yv * k)];
  return svg(340, y0 + 28, P([A1, B1, C1]) + T(x0 - 10, y0 + 5, 'A', 'f') + T(B1[0] + 10, y0 + 5, 'B', 'f') + T(C1[0], C1[1] - 8, 'C', 'f') + (t[0] ? T(170, y0 + 20, t[0]) : '') + (t[1] ? T((A1[0] + C1[0]) / 2 - 8, (y0 + C1[1]) / 2, t[1], 'der') : '') + (t[2] ? T((B1[0] + C1[0]) / 2 + 8, (y0 + C1[1]) / 2, t[2], 'izq') : ''), 'Triángulo ABC');
};
// Dos paralelas y una transversal, con dos ángulos marcados
const paralelas = (g, t1, t2) => {
  const d = 80 / Math.tan(g * Math.PI / 180), X1 = 170 + d / 2, X2 = 170 - d / 2, u = 34 / Math.tan(g * Math.PI / 180);
  return svg(340, 158, L(30, 40, 310, 40, 'gr') + L(30, 120, 310, 120, 'gr') + L(f1(X1 + u), 6, f1(X2 - u), 154) + T(318, 44, 'r', 'f') + T(318, 124, 's', 'f') + ang(f1(X1), 40, 180, 180 + g, 20, t1, 22) + ang(f1(X2), 120, 0, g, 20, t2, 22), 'Dos rectas paralelas cortadas por una transversal');
};
const g = '°';
return {
  num: 10, titulo: 'Geometría plana: construcciones y congruencia', corto: 'lugares y triángulos',
  mapa: [['angulos', 'lugar'], ['suma', 'triangulo'], ['criterios'], ['equidistan']],
  fuera: 'La elipse (sección 3.2, páginas 152 y 153), los polígonos regulares (sección 6.2, páginas 158 a 160) y el recíproco de la propiedad de la bisectriz (sección 8.2, páginas 161 y 162) no están en esta ruta: si entran, estudialos del libro.',
  previo: 'Para este capítulo conviene tener regla, compás y transportador. Usa <a href="#6/una">ecuaciones</a> sencillas (capítulo 6).',
  pregunta: 'un taller hace una placa triangular y otro tiene que fabricar una igual. ¿Qué datos alcanza con enviarle?',

  temas: [
    {
      id: 'angulos', t: 'Ángulos y rectas', sec: 'Sección 1', pag: '148 y 149', antes: [],
      meta: 'Clasificar ángulos y calcular los que aparecen cuando se cortan dos rectas.',
      esencial: [
        ['El ángulo es la abertura, no el largo de los lados.', 'Alargar los lados no lo cambia.'],
        ['Agudo: menos de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°.', ''],
        ['Con tres letras, el vértice va en el medio.', 'El ángulo ABC tiene vértice en B.'],
        ['Dos rectas que se cortan forman cuatro ángulos.', 'Los opuestos por el vértice son iguales. Los vecinos suman 180°.'],
        ['Con dos paralelas y una transversal, los alternos internos son iguales.', 'Y al revés: si son iguales, las rectas son paralelas.']
      ],
      fig: () => paralelas(60, '60°', '60°'),
      ejemplo: {
        t: 'Dos rectas se cortan y uno de los ángulos mide 65°. ¿Cuánto miden los otros?',
        pasos: [
          ['65°', 'El opuesto por el vértice es igual.'],
          ['180° − 65° = 115°', 'El vecino completa un ángulo llano.'],
          ['115°', 'El opuesto a ese también mide 115°.'],
          ['65° + 115° + 65° + 115° = 360°', 'Comprobamos: completan la vuelta.']
        ]
      },
      cuidado: 'Los alternos internos son iguales solo si las rectas son paralelas. Si miden 110° y 108°, las rectas se van a cortar en algún lado.',
      videos: [['rectas-que-se-cortan', 'Dos rectas que se cortan']],
      ej: [
        {
          tipo: 'op', ini: [128], rnd: () => { let a; do a = azar(15, 175); while (a === 90); return [a]; },
          make: a => ({
            q: `¿Cómo es un ángulo de ${a}°?`, ok: a < 90 ? 0 : 2, ops: ['Agudo', 'Recto', 'Obtuso'],
            pistas: ['Comparalo con un ángulo recto.', `${a} es ${a < 90 ? 'menos' : 'más'} que 90.`],
            err: [[1, 'El recto mide exactamente 90°.'], a < 90 ? [2, 'El obtuso mide más de 90°.'] : [0, 'El agudo mide menos de 90°.']],
            por: a < 90 ? `${a}° es menos que 90°.` : `${a}° es más que 90° y menos que 180°.`
          })
        },
        {
          tipo: 'num', ini: [47], rnd: () => { let a; do a = azar(20, 160); while (a === 90); return [a]; },
          make: a => ({
            q: `Dos rectas se cortan. Uno de los ángulos mide ${a}°. ¿Cuánto miden su opuesto por el vértice y su vecino?`, r: [a, 180 - a], rot: ['Opuesto (°)', 'Vecino (°)'],
            pistas: ['El opuesto por el vértice es igual.', 'El vecino y el dado juntos forman un ángulo llano.'],
            err: [[[180 - a, a], 'Están al revés: los opuestos son iguales.'], [[a, a], `Los vecinos forman un llano: suman 180°.`], [[a, 360 - a], 'Los vecinos suman 180°, no 360°.']],
            por: `El opuesto mide ${a}° y el vecino, ${m(`180° − ${a}° = ${180 - a}°`)}.`
          })
        },
        {
          tipo: 'num', ini: [70], rnd: () => [5 * azar(8, 15)],
          make: a => ({
            q: `Las rectas r y s son paralelas. ¿Cuánto mide el ángulo marcado con "?"` + '?' + paralelas(a, a + g, '?'), r: a, u: '°',
            pistas: ['Los dos ángulos están entre las paralelas y a distintos lados de la transversal.', 'Son alternos internos.'],
            err: [[180 - a, 'Eso medirían los que están del mismo lado de la transversal.']],
            por: `Son alternos internos entre paralelas: miden lo mismo, ${a}°.`
          })
        },
        {
          tipo: 'op', ini: [110, 108], rnd: () => { const a = azar(95, 140); return [a, a + elegir(-3, -2, 2, 3)]; },
          make: (a, b) => ({
            q: `Una transversal forma con dos rectas alternos internos de ${a}° y ${b}°. ¿Las rectas son paralelas?`, ok: 1, ops: ['Sí, casi son iguales', 'No, porque tendrían que ser iguales', 'Sí, porque los dos son obtusos'],
            pistas: ['¿Qué pasa con los alternos internos si las rectas son paralelas?', `Compará ${a} y ${b}.`],
            err: [[0, 'Casi iguales no alcanza: si prolongás las rectas, se cortan.'], [2, 'Tienen que medir lo mismo, no alcanza con que sean del mismo tipo.']],
            por: `Son paralelas solo si los alternos internos son iguales, y ${a} no es ${b}.`
          })
        },
        {
          tipo: 'txt', q: 'Un compañero dibuja dos ángulos de 40°, uno con lados de 2 cm y otro con lados de 10 cm, y dice que el segundo es más grande. ¿Qué le contestás?',
          modelo: 'Que miden lo mismo. El ángulo es la abertura entre las dos semirrectas, y las semirrectas siguen indefinidamente: podemos dibujar más o menos de cada una. Si alargo los lados del primero hasta 10 cm, queda igual al segundo.',
          mirar: ['Dice que el ángulo es la abertura.', 'Muestra qué pasa al alargar los lados.']
        }
      ]
    },
    {
      id: 'lugar', t: 'Circunferencia, círculo y lugar geométrico', sec: 'Sección 2', pag: '149 y 150', antes: [],
      meta: 'Describir todos los puntos que cumplen una condición.',
      esencial: [
        ['Un lugar geométrico es el conjunto de todos los puntos que cumplen una condición, y solo de ellos.', ''],
        ['La circunferencia son los puntos que están a una misma distancia del centro.', 'Esa distancia es el radio. Es solo el borde.'],
        ['El círculo son los puntos que están a esa distancia o menos.', 'El borde y lo de adentro.'],
        ['El compás conserva la distancia.', 'Todos los puntos que marca están a la misma distancia de la punta.']
      ],
      fig: () => svg(340, 130, C(95, 60, 46, 'nada gr') + C(95, 60, 3, 'n') + L(95, 60, 141, 60) + T(118, 54, 'r', 'f') + T(95, 126, 'circunferencia') + C(245, 60, 46, 'g') + C(245, 60, 3, 'n') + T(245, 126, 'círculo'), 'Una circunferencia, solo el borde, y un círculo, con lo de adentro'),
      ejemplo: {
        t: 'Un perro está atado a un poste con una soga de 3 m. ¿Por dónde puede andar?',
        pasos: [
          ['Hasta 3 m del poste', 'La condición: estar a 3 m o menos.'],
          ['Círculo de radio 3 m', 'Son todos los puntos que la cumplen, con centro en el poste.'],
          ['Circunferencia de radio 3 m', 'Son los lugares a los que llega con la soga tirante.']
        ]
      },
      cuidado: 'El centro de un círculo pertenece al círculo, pero no a la circunferencia: está a distancia 0 del centro.',
      videos: [['lugar-geometrico', 'Una condición dibuja una figura']],
      ej: [
        {
          tipo: 'op', ini: [4, 3], rnd: () => { const r = azar(3, 12); return [r, azar(1, r - 1)]; },
          make: (r, d) => ({
            q: `Un punto está a ${d} cm de O. ¿Dónde está respecto de la circunferencia de centro O y radio ${r} cm?`, ok: 0, ops: ['Adentro: pertenece al círculo, no a la circunferencia', 'Pertenece a la circunferencia', 'Afuera del círculo'],
            pistas: ['¿A qué distancia de O están los puntos de la circunferencia?', `Compará ${d} con ${r}.`],
            err: [[1, `Los de la circunferencia están a exactamente ${r} cm.`], [2, `Afuera están los que quedan a más de ${r} cm.`]],
            por: `${d} es menos que ${r}: está adentro.`
          })
        },
        {
          tipo: 'op', ini: [4], rnd: () => [azar(3, 15)],
          make: r => ({
            q: `Un aspersor riega hasta ${r} m de distancia. ¿Qué forma tiene la zona regada?`, ok: 2, ops: [`Una circunferencia de radio ${r} m`, `Un círculo de diámetro ${r} m`, `Un círculo de radio ${r} m`],
            pistas: ['¿Se moja solo el borde?', `${r} m es la distancia desde el aspersor hasta el borde.`],
            err: [[0, 'La circunferencia es solo el borde. También se moja lo de adentro.'], [1, `${r} m es la distancia al centro, o sea el radio. El diámetro es ${2 * r} m.`]],
            por: `Son todos los puntos que están a ${r} m o menos.`
          })
        },
        {
          tipo: 'num', ini: [26], rnd: () => [2 * azar(4, 40)],
          make: d => ({
            q: `Para dibujar una circunferencia de ${d} cm de diámetro, ¿cuántos centímetros abrís el compás?`, r: d / 2, u: 'cm',
            pistas: ['La abertura del compás va del centro al borde.', 'Esa distancia es el radio: la mitad del diámetro.'],
            err: [[d, 'Eso es el diámetro: va de borde a borde pasando por el centro.'], [2 * d, 'El radio es la mitad del diámetro, no el doble.']],
            por: `${m(`${fr(d, 2)} = ${d / 2}`)} cm.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice: "todos los puntos de un círculo de radio 12 m están a 12 m del centro". Mostrale con un solo punto que no es cierto y corregí la frase.',
          modelo: 'El centro es un punto del círculo y está a 0 m de sí mismo. La frase vale para la circunferencia. Los puntos del círculo están a 12 m o menos del centro.',
          mirar: ['Da un punto concreto que no cumple.', 'Corrige con "circunferencia" o con "12 m o menos".']
        }
      ]
    },
    {
      id: 'suma', t: 'Los ángulos de un triángulo', sec: 'Sección 6', pag: '157 y 158', antes: ['angulos'],
      meta: 'Usar que suman 180° y extenderlo a cualquier polígono convexo.',
      esencial: [
        ['Los ángulos interiores de un triángulo suman 180°.', m('∠A + ∠B + ∠C = 180°')],
        ['Se ve trazando una paralela a un lado por el vértice opuesto.', 'Por alternos internos, los tres ángulos se juntan en un llano.'],
        ['Un polígono convexo se corta en triángulos desde un vértice.', `Uno de ${N} lados da ${m(`${N} − 2`)} triángulos.`],
        ['La suma de sus ángulos es ese número por 180°.', `${m(`(${N} − 2) · 180°`)}. En un cuadrilátero, 360°.`]
      ],
      fig: () => { const A1 = [140, 34], B1 = [60, 134], C1 = [270, 134], b = Math.atan2(100, 80) * 180 / Math.PI, c = Math.atan2(100, 130) * 180 / Math.PI; return svg(340, 160, P([A1, B1, C1]) + L(40, 34, 300, 34, 'eje') + ang(60, 134, 0, b, 22, 'B') + ang(270, 134, 180 - c, 180, 26, 'C') + ang(140, 34, 180, 180 + b, 22, 'B') + ang(140, 34, 360 - c, 360, 26, 'C') + T(144, 66, 'A') + T(140, 24, 'A', 'f') + T(48, 146, 'B', 'f') + T(282, 146, 'C', 'f'), 'La paralela a BC por A junta los tres ángulos en un llano'); },
      ejemplo: {
        t: 'Dos ángulos de un triángulo miden 38° y 74°. ¿Cuánto mide el tercero?',
        pasos: [
          ['38° + 74° = 112°', 'Lo que ocupan los dos conocidos.'],
          ['180° − 112° = 68°', 'Lo que falta para completar 180°.'],
          ['38° + 74° + 68° = 180°', 'Comprobamos.']
        ]
      },
      cuidado: 'Un triángulo más grande no tiene ángulos que suman más. Si al medir te da 178° o 181°, es la precisión del transportador.',
      videos: [['angulos-triangulo', 'Los ángulos de un triángulo']],
      ej: [
        {
          tipo: 'num', ini: [52, 81], rnd: () => { const a = azar(20, 90); return [a, azar(20, 160 - a)]; },
          make: (a, b) => ({
            q: `Dos ángulos de un triángulo miden ${a}° y ${b}°. ¿Cuánto mide el tercero?`, r: 180 - a - b, u: '°',
            pistas: ['¿Cuánto suman los tres?', `Los dos conocidos suman ${a + b}°.`],
            err: [[a + b, `Eso suman los dos conocidos. ¿Cuánto falta para 180°?`], [360 - a - b, 'Los ángulos de un triángulo suman 180°, no 360°.']],
            por: `${m(`180° − ${a}° − ${b}° = ${180 - a - b}°`)}.`
          })
        },
        {
          tipo: 'num', ini: [35], rnd: () => [azar(15, 75)],
          make: a => ({
            q: `Un triángulo tiene un ángulo recto y otro de ${a}°. ¿Cuánto mide el tercero?`, r: 90 - a, u: '°',
            pistas: ['El ángulo recto ya usa 90° de los 180°.', 'Los otros dos suman 90°.'],
            err: [[180 - a, 'Falta descontar el ángulo recto.'], [180 - 90 + a, `Restá ${a}°, no lo sumes.`]],
            por: `${m(`180° − 90° − ${a}° = ${90 - a}°`)}.`
          })
        },
        {
          tipo: 'num', ini: [7], rnd: () => [azar(5, 14)],
          make: k => ({
            q: `¿Cuánto suman los ángulos interiores de un polígono convexo de ${k} lados?`, r: (k - 2) * 180, u: '°',
            pistas: ['Trazá las diagonales desde un vértice. ¿Cuántos triángulos quedan?', `Quedan ${k - 2} triángulos.`],
            err: [[k * 180, `Desde un vértice salen ${k - 2} triángulos, no ${k}.`], [180, 'Eso suman los de un solo triángulo.'], [360, 'Eso suman los de un cuadrilátero.']],
            por: `${m(`(${k} − 2) · 180° = ${k - 2} · 180° = ${n((k - 2) * 180)}°`)}.`
          })
        },
        {
          tipo: 'num', ini: [75, 100, 105], rnd: () => [azar(60, 110), azar(60, 110), azar(60, 110)],
          make: (a, b, c) => ({
            q: `Un cuadrilátero convexo tiene ángulos de ${a}°, ${b}° y ${c}°. ¿Cuánto mide el cuarto?`, r: 360 - a - b - c, u: '°',
            pistas: ['Un cuadrilátero se corta en dos triángulos.', `Los cuatro suman 360° y los conocidos, ${a + b + c}°.`],
            err: [[a + b + c, 'Eso suman los tres conocidos.']],
            por: `${m(`360° − ${a + b + c}° = ${360 - a - b - c}°`)}.`
          })
        },
        {
          tipo: 'txt', q: '¿Puede un triángulo tener dos ángulos rectos? Explicalo sin dibujar.',
          modelo: 'No. Dos ángulos rectos ya suman 180°, así que para el tercero quedarían 0°. Los tres tienen que sumar 180° y cada uno medir más de 0°.',
          mirar: ['Usa que suman 180°.', 'Dice cuánto quedaría para el tercero.']
        }
      ]
    },
    {
      id: 'triangulo', t: '¿Cierra el triángulo?', sec: 'Sección 3', pag: '150 a 152', antes: ['lugar'],
      meta: 'Construir con compás y decidir, sin dibujar, si tres longitudes forman un triángulo.',
      esencial: [
        ['El tercer vértice está en dos circunferencias a la vez.', 'Una con centro en cada extremo de la base. Donde se cortan, hay triángulo.'],
        ['Se forma un triángulo solo si el lado mayor es menor que la suma de los otros dos.', 'Alcanza con mirar el mayor.'],
        ['Si son iguales, se aplasta.', 'Con 3, 4 y 7 las varillas quedan tendidas sobre la base.'],
        ['Los dos cortes dan el mismo triángulo reflejado.', '']
      ],
      fig: () => { const k = 26, x0 = 80, y0 = 100, X = (49 + 25 - 16) / 14, h = Math.sqrt(25 - X * X); return svg(340, 200, `<path class="eje" d="M${pt(x0, y0, 60, 5 * k)}A${5 * k} ${5 * k} 0 0 1 ${pt(x0, y0, -60, 5 * k)}"/><path class="eje" d="M${pt(x0 + 7 * k, y0, 115, 4 * k)}A${4 * k} ${4 * k} 0 0 0 ${pt(x0 + 7 * k, y0, 245, 4 * k)}"/>` + P([[x0, y0], [x0 + 7 * k, y0], [f1(x0 + X * k), f1(y0 - h * k)]]) + C(f1(x0 + X * k), f1(y0 + h * k), 3.5, 'n') + T(x0 - 10, y0 + 5, 'A', 'f') + T(x0 + 7 * k + 10, y0 + 5, 'B', 'f') + T(f1(x0 + X * k + 16), f1(y0 - h * k - 4), 'C', 'f') + T(f1(x0 + X * k + 18), f1(y0 + h * k + 10), 'C′', 'f') + T(x0 + 1.8 * k, y0 + 17, '7 cm') + T(x0 + 44, y0 - 48, '5 cm', 'der') + T(x0 + 5.9 * k, y0 - 44, '4 cm', 'izq'), 'Base de 7 cm y arcos de radio 5 y 4 que se cortan en C y en C prima'); },
      ejemplo: {
        t: '¿Se puede armar un triángulo con varillas de 4, 8 y 9 cm?',
        pasos: [
          ['9', 'La varilla mayor.'],
          ['4 + 8 = 12', 'La suma de las otras dos.'],
          ['9 < 12', 'Las otras dos son más largas que la mayor: se juntan fuera de la base.'],
          ['Sí', 'Hay triángulo.']
        ]
      },
      cuidado: 'No alcanza con sumar dos lados cualesquiera. En 4, 5 y 11, 5 + 11 es mayor que 4, pero 4 + 5 = 9 no llega a 11: no cierra.',
      videos: [['desigualdad-triangular', '¿Cierra el triángulo?']],
      ej: [
        {
          tipo: 'op', ini: [3, 5, 7], rnd: () => { const a = azar(3, 9), b = azar(3, 9); return [a, b, Math.max(a, b) + elegir(0, 1, Math.min(a, b) - 1, Math.min(a, b), Math.min(a, b) + 1, Math.min(a, b) + 2)]; },
          make: (a, b, c) => { const ok = c < a + b ? 0 : c === a + b ? 1 : 2; return {
            q: `¿Qué pasa con varillas de ${a}, ${b} y ${c} cm?`, ok, ops: ['Forman un triángulo', 'Se aplastan sobre la mayor', 'No llegan a juntarse'],
            pistas: ['¿Cuál es la mayor? Comparala con la suma de las otras dos.', `${m(`${a} + ${b} = ${a + b}`)}. Comparalo con ${c}.`],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, i === 0 ? `Para que cierren, ${c} tendría que ser menor que ${a + b}.` : i === 1 ? `Eso pasa si la suma da justo ${c}, y da ${a + b}.` : `Las otras dos suman ${a + b}, y la mayor mide ${c}: ${ok === 1 ? 'llegan justo' : 'alcanzan'}.`]),
            por: `${m(`${a} + ${b} = ${a + b}`)}, que es ${ok === 0 ? 'más que' : ok === 1 ? 'igual a' : 'menos que'} ${c}.`
          }; }
        },
        {
          tipo: 'num', ini: [3, 7], rnd: () => { const a = azar(3, 7); return [a, a + azar(1, 6)]; },
          make: (a, b) => ({
            q: `Dos lados de un triángulo miden ${a} cm y ${b} cm. El tercero mide una cantidad entera de centímetros. ¿Cuál es el menor valor posible? ¿Y el mayor?`, r: [b - a + 1, a + b - 1], rot: ['Menor (cm)', 'Mayor (cm)'],
            pistas: [`Si el tercero es el más largo, tiene que ser menor que ${m(`${a} + ${b}`)}.`, `Si el más largo es ${b}, el tercero y ${a} tienen que sumar más que ${b}.`],
            err: [[[b - a, a + b], 'Con esas medidas el triángulo se aplasta.'], [[1, a + b - 1], `Con 1 cm, ${m(`1 + ${a}`)} no supera a ${b}.`]].filter(z => z[0][0] !== b - a + 1),
            por: `Tiene que ser más que ${m(`${b} − ${a} = ${b - a}`)} y menos que ${m(`${a} + ${b} = ${a + b}`)}: desde ${b - a + 1} hasta ${a + b - 1}.`
          })
        },
        {
          tipo: 'op', ini: [6, 5, 4], rnd: () => { const c = azar(6, 10); return [c, c - azar(1, 2), c - azar(1, 2)]; },
          make: (c, b, a) => ({
            q: `Vas a construir un triángulo con base AB de ${c} cm, AC de ${b} cm y BC de ${a} cm. Ya trazaste la base. ¿Qué sigue?`, ok: 1, ops: ['Medir un ángulo con el transportador', `Un arco con centro A y abertura ${b} cm, y otro con centro B y abertura ${a} cm`, `Dos arcos con centro A, de ${b} cm y de ${a} cm`],
            pistas: [`C está a ${b} cm de A. ¿Dónde están todos los puntos a ${b} cm de A?`, 'C tiene que cumplir dos condiciones, una para cada extremo de la base.'],
            err: [[0, 'No conocemos ningún ángulo. Los tres lados alcanzan.'], [2, 'Dos circunferencias con el mismo centro no se cortan.']],
            por: 'C es el punto donde se cortan los dos arcos: cumple las dos distancias.'
          })
        },
        {
          tipo: 'txt', q: 'El Conejo dibujó con lápiz grueso un triángulo de lados 3, 4 y 7 cm. ¿Por qué está mal, aunque en el dibujo cierre?',
          modelo: '3 + 4 = 7: las dos varillas cortas juntas miden lo mismo que la larga. Solo llegan si quedan tendidas sobre ella, así que el tercer vértice está sobre la base y no hay triángulo. El grosor del lápiz lo tapa.',
          mirar: ['Compara 3 + 4 con 7.', 'Explica dónde queda el tercer vértice.']
        }
      ]
    },
    {
      id: 'criterios', t: 'Criterios de congruencia de triángulos', sec: 'Sección 4', pag: '153 a 155', antes: ['triangulo'],
      meta: 'Usar los criterios LLL, LAL y ALA para saber si dos triángulos son congruentes.',
      esencial: [
        ['Dos figuras son congruentes si se pueden hacer coincidir.', 'Trasladando, girando o reflejando.'],
        ['LLL: los tres lados iguales.', ''],
        ['LAL: dos lados iguales y el ángulo que está entre ellos.', ''],
        ['ALA: un lado igual y los dos ángulos de sus extremos.', ''],
        ['Tres ángulos iguales no alcanzan.', 'Una ampliación tiene los mismos ángulos y otro tamaño.']
      ],
      fig: () => { const tri = (x0, t, marcas) => P([[x0, 90], [x0 + 86, 90], [x0 + 56, 24]]) + marcas(x0) + T(x0 + 43, 118, t, 'f'); const raya = (a, b, c, d, k = 1) => { const mx = (a + c) / 2, my = (b + d) / 2, l = Math.hypot(c - a, d - b), ux = (c - a) / l, uy = (d - b) / l; let z = ''; for (let i = 0; i < k; i++) { const s = (i - (k - 1) / 2) * 5; z += L(f1(mx + ux * s - uy * 6), f1(my + uy * s + ux * 6), f1(mx + ux * s + uy * 6), f1(my + uy * s - ux * 6)); } return z; }; const a1 = Math.atan2(66, 56) * 180 / Math.PI, a2 = 180 - Math.atan2(66, 30) * 180 / Math.PI; return svg(340, 126, tri(10, 'LLL', q => raya(q, 90, q + 86, 90) + raya(q, 90, q + 56, 24, 2) + raya(q + 86, 90, q + 56, 24, 3)) + tri(126, 'LAL', q => raya(q, 90, q + 86, 90) + raya(q, 90, q + 56, 24, 2) + ang(q, 90, 0, a1, 18)) + tri(242, 'ALA', q => raya(q, 90, q + 86, 90) + ang(q, 90, 0, a1, 18) + ang(q + 86, 90, a2, 180, 16)), 'Los tres criterios: los datos marcados en cada triángulo'); },
      ejemplo: {
        t: 'Dos placas tienen un lado de 6 cm, otro de 8 cm y un ángulo de 50° entre ellos. ¿Son iguales?',
        pasos: [
          ['6 cm y 8 cm', 'Dos lados iguales, uno a uno.'],
          ['50° entre los dos', 'El ángulo comprendido también es igual.'],
          ['LAL', 'Son congruentes, aunque una esté girada o dada vuelta.']
        ]
      },
      cuidado: 'En LAL, el ángulo tiene que estar entre los dos lados. Si está en otro lugar, puede haber dos triángulos distintos.',
      videos: [['criterios-de-congruencia', '¿Queda fijo o se mueve?']],
      ej: [
        {
          tipo: 'op', ini: [0, 5, 7, 40], rnd: () => { const a = azar(4, 8); return [azar(0, 2), a, a + azar(1, 3), 5 * azar(6, 16)]; },
          make: (k, a, b, h) => {
            const casos = [`dos lados de ${a} y ${b} cm y el ángulo entre ellos, de ${h}°`, `un lado de ${a} cm y los ángulos de sus extremos, de ${h}° y ${h - 10}°`, `tres lados de ${a}, ${b} y ${b} cm`], nombres = ['LAL', 'ALA', 'LLL'], dicen = ['hay dos lados y el ángulo que está entre ellos', 'hay un lado y los dos ángulos de sus extremos', 'están los tres lados'];
            return {
              q: `Dos triángulos tienen ${casos[k]}. ¿Qué criterio asegura que son congruentes?`, ok: k, ops: nombres,
              pistas: ['Contá cuántos lados y cuántos ángulos conocés.', 'L quiere decir lado y A, ángulo, en el orden en que aparecen al recorrer el triángulo.'],
              err: [0, 1, 2].filter(i => i !== k).map(i => [i, `${nombres[i]} pide ${['dos lados y el ángulo entre ellos', 'un lado y los dos ángulos de sus extremos', 'los tres lados'][i]}.`]),
              por: `Es ${nombres[k]}: ${dicen[k]}.`
            }; }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Con cuál de estos mensajes el otro taller puede fabricar una placa igual sin preguntar nada más?', ok: 2, ops: ['"Ángulos de 40°, 60° y 80°"', '"Un lado de 6 cm y un ángulo de 45°"', '"Lados de 5, 6 y 8 cm"'],
            pistas: ['Con cada mensaje, ¿se pueden hacer dos placas distintas?', '¿Cuál coincide con un criterio?'],
            err: [[0, 'Con esos ángulos hay triángulos chicos y grandes.'], [1, 'Faltan datos: hay muchos triángulos así.']],
            por: 'Tres lados fijan el triángulo: es LLL.'
          })
        },
        {
          tipo: 'num', ini: [55, 65], rnd: () => { const a = azar(35, 80); return [a, azar(35, 80)]; },
          make: (a, b) => ({
            q: `Los triángulos ABC y DEF son congruentes y A coincide con D, B con E y C con F. El ángulo en A mide ${a}° y el ángulo en E, ${b}°. ¿Cuánto mide el ángulo en C?`, r: 180 - a - b, u: '°',
            pistas: ['El ángulo en B coincide con el ángulo en E.', `En ABC ya conocés dos ángulos: ${a}° y ${b}°.`],
            err: [[a, 'Ese es el ángulo en A y en D.'], [b, 'Ese es el ángulo en B y en E.']].filter(z => z[0] !== 180 - a - b),
            por: `El ángulo en B mide ${b}°. ${m(`180° − ${a}° − ${b}° = ${180 - a - b}°`)}.`
          })
        },
        {
          tipo: 'op', ini: [4, 6, 7], rnd: () => { const a = azar(3, 6); return [a, a + 2, a + 3]; },
          make: (a, b, c) => ({
            q: `Dos placas tienen lados de ${a}, ${b} y ${c} cm, pero una hay que darla vuelta para que coincida con la otra. ¿Son congruentes?`, ok: 0, ops: ['Sí', 'No, porque están al revés', 'Falta conocer un ángulo'],
            pistas: ['¿Qué movimientos se permiten?', 'Reflejar es un movimiento que conserva lados y ángulos.'],
            err: [[1, 'Reflejar está permitido: no cambia longitudes ni ángulos.'], [2, 'Con los tres lados alcanza.']],
            por: 'Tienen los tres lados iguales, y dar vuelta la placa es reflejarla.'
          })
        },
        {
          tipo: 'txt', q: 'Un mensaje dice: "un lado de 9 cm, un ángulo de 35° y otro de 80°". ¿Alcanza para fabricar la placa? Explicá qué falta.',
          modelo: 'No alcanza. No dice dónde está cada ángulo. Los dos pueden estar en los extremos del lado de 9 cm, o uno puede estar enfrente, y salen triángulos distintos. Habría que aclarar que los dos ángulos están en los extremos del lado: así es ALA.',
          mirar: ['Dice que falta la ubicación de los ángulos.', 'Propone cómo completar el mensaje.']
        }
      ]
    },
    {
      id: 'equidistan', t: 'Mediatriz, distancia y bisectriz', sec: 'Secciones 5, 7 y 8', pag: '155 a 157 y 160 a 162', antes: ['criterios'],
      meta: 'Encontrar los puntos que están a la misma distancia de dos puntos o de dos rectas.',
      esencial: [
        ['La mediatriz de AB es la perpendicular por su punto medio.', 'Reúne todos los puntos que están a la misma distancia de A que de B.'],
        ['Se construye con dos arcos de igual abertura, uno desde A y otro desde B.', 'La abertura tiene que ser mayor que la mitad de AB.'],
        ['La distancia de un punto a una recta se mide por la perpendicular.', 'Cualquier otro segmento es más largo.'],
        ['La bisectriz parte un ángulo en dos iguales.', 'Sus puntos están a la misma distancia de los dos lados.']
      ],
      fig: () => { const xa = 90, xb = 250, y = 90, r = 104, h = Math.sqrt(r * r - 80 * 80); const arco = (cx, d) => `<path class="eje" d="M${pt(cx, y, d + 52, r).map(f1)}A${r} ${r} 0 0 ${1} ${pt(cx, y, d - 52, r).map(f1)}"/>`; return svg(340, 184, arco(xa, 0) + arco(xb, 180) + L(xa, y, xb, y, 'gr') + L(170, 4, 170, 178) + C(xa, y, 3.5, 'n') + C(xb, y, 3.5, 'n') + C(170, f1(y - h), 3.5, 'n') + C(170, f1(y + h), 3.5, 'n') + recto(170, y) + T(xa - 10, y + 5, 'A', 'f') + T(xb + 10, y + 5, 'B', 'f') + T(160, y + 17, 'M', 'f'), 'La mediatriz pasa por los dos cortes de los arcos y por el punto medio de AB'); },
      ejemplo: {
        t: '¿Por qué un punto P de la mediatriz está a la misma distancia de A que de B?',
        pasos: [
          ['AM = MB', 'M es el punto medio.'],
          ['MP', 'Es un lado de los dos triángulos, AMP y BMP.'],
          ['90° en M', 'La mediatriz es perpendicular a AB. El ángulo está entre los dos lados.'],
          ['LAL', 'Los triángulos son congruentes.'],
          ['PA = PB', 'Son lados que coinciden.']
        ]
      },
      cuidado: 'El punto medio de AB no es el único que equidista. Todos los puntos de la mediatriz lo hacen, y son infinitos.',
      videos: [['mediatriz', 'La mediatriz con compás']],
      ej: [
        {
          tipo: 'op', ini: [8], rnd: () => [2 * azar(3, 9)],
          make: d => ({
            q: `AB mide ${d} cm. ¿Con qué abertura del compás podés construir su mediatriz?`, ok: 2, ops: [`${d / 2 - 1} cm`, `${d / 2} cm`, `${d / 2 + 1} cm`],
            pistas: ['Los arcos con centro en A y en B se tienen que cortar en dos puntos.', `La mitad de AB es ${d / 2} cm.`],
            err: [[0, 'Los arcos no llegan a cortarse.'], [1, 'Los arcos se tocan solo en el punto medio: da un punto y hacen falta dos.']],
            por: `Tiene que ser mayor que ${d / 2} cm, la mitad de AB.`
          })
        },
        {
          tipo: 'num', ini: [9, 6], rnd: () => { const h = azar(3, 9); return [h + azar(1, 7), h]; },
          make: (p1, h) => ({
            q: `P está en la mediatriz de AB. PA mide ${p1} cm y P está a ${h} cm del punto medio. ¿Cuánto mide PB?`, r: p1, u: 'cm',
            pistas: ['¿Qué tienen en común todos los puntos de la mediatriz?', 'Están a la misma distancia de A que de B.'],
            err: [[h, 'Esa es la distancia al punto medio.'], [2 * p1, `${2 * p1} es PA más PB.`], [p1 + h, 'No hace falta sumar: PB es igual a PA.']],
            por: `PB es igual a PA: ${p1} cm.`
          })
        },
        {
          tipo: 'op', ini: [5, 7, 6], rnd: () => { const h = azar(3, 8); return [h, h + azar(1, 4), h + azar(5, 8)]; },
          make: (h, a, b) => ({
            q: `Desde P se trazaron tres segmentos hasta una recta: uno perpendicular de ${h} cm y dos inclinados, de ${a} cm y ${b} cm. ¿Cuál es la distancia de P a la recta?`, ok: 0, ops: [`${h} cm`, `${a} cm`, `${b} cm`],
            pistas: ['La distancia es el camino más corto.', 'Se mide por la perpendicular.'],
            err: [[1, 'Hay un camino más corto.'], [2, 'Ese es el más largo.']],
            por: 'El segmento perpendicular es el más corto de todos.'
          })
        },
        {
          tipo: 'num', ini: [76], rnd: () => [2 * azar(15, 80)],
          make: a => ({
            q: `La bisectriz divide un ángulo de ${a}°. ¿Cuánto mide cada parte?`, r: a / 2, u: '°',
            pistas: ['La bisectriz forma dos ángulos iguales.', 'Repartí en dos.'],
            err: [[180 - a, 'La bisectriz divide ese ángulo, no completa un llano.'], [a, 'Ese es el ángulo entero.']].filter(z => z[0] !== a / 2),
            por: `${m(`${fr(a, 2)} = ${a / 2}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Hay que poner una canilla a la misma distancia de dos casas, sobre una calle recta que no pasa por ninguna de las dos. Explicá cómo encontrar el lugar con regla y compás.',
          modelo: 'Uno las dos casas con un segmento y construyo su mediatriz: dos arcos de igual abertura, mayor que la mitad, desde cada casa, y la recta por los dos cortes. El lugar es el punto donde la mediatriz corta a la calle, porque todos sus puntos están a la misma distancia de las dos casas.',
          mirar: ['Usa la mediatriz del segmento entre las casas.', 'Dice por qué ese punto sirve.', 'Busca el corte con la calle.']
        }
      ]
    }
  ],

  diag: [
    { t: 'angulos', q: 'Dos rectas se cortan y uno de los ángulos mide 50°. ¿Cuánto mide el que está al lado?', ok: 1, ops: ['50°', '130°', '40°'], err: { 0: 'Ese es el opuesto por el vértice. Los vecinos suman 180°.', 2: 'Los vecinos forman un llano, de 180°, no un recto.' } },
    { t: 'angulos', q: '¿Cuándo son iguales los alternos internos?', ok: 0, ops: ['Cuando las dos rectas son paralelas', 'Siempre', 'Cuando la transversal es perpendicular'].slice(0, 2).concat('Nunca'), err: { 1: 'Si las rectas no son paralelas, miden distinto.', 2: 'Con dos rectas paralelas son iguales.' } },
    { t: 'lugar', q: '¿Cuáles son todos los puntos que están a 5 cm de O?', ok: 2, ops: ['El círculo de centro O y radio 5 cm', 'Cuatro puntos: arriba, abajo y a los costados', 'La circunferencia de centro O y radio 5 cm'], err: { 0: 'El círculo tiene también puntos a menos de 5 cm.', 1: 'Esos cumplen, pero hay infinitos más en todas las direcciones.' } },
    { t: 'lugar', q: 'Una circunferencia tiene 18 cm de diámetro. ¿A cuántos centímetros del centro están sus puntos?', ok: 0, ops: ['9', '18', '36'], err: { 1: 'Ese es el diámetro, de borde a borde. Del centro al borde hay la mitad.', 2: 'El radio es la mitad del diámetro, no el doble.' } },
    { t: 'suma', q: 'Dos ángulos de un triángulo miden 50° y 60°. ¿Cuánto mide el tercero?', ok: 1, ops: ['110°', '70°', '250°'], err: { 0: 'Eso suman los dos conocidos.', 2: 'Usaste 360°. Los ángulos de un triángulo suman 180°.' } },
    { t: 'suma', q: '¿Cuánto suman los ángulos interiores de un cuadrilátero convexo?', ok: 2, ops: ['180°', '720°', '360°'], err: { 0: 'Eso suma un triángulo. Un cuadrilátero se corta en dos.', 1: 'Desde un vértice salen dos triángulos, no cuatro.' } },
    { t: 'triangulo', q: '¿Con cuáles varillas se puede armar un triángulo?', ok: 1, ops: ['2, 3 y 6 cm', '4, 5 y 6 cm', '3, 5 y 8 cm'], err: { 0: '2 + 3 = 5, que no llega a 6.', 2: '3 + 5 = 8: se aplastan sobre la mayor.' } },
    { t: 'triangulo', q: 'Con base AB, buscás un punto a 5 cm de A y a 4 cm de B. ¿Cómo lo encontrás?', ok: 0, ops: ['Donde se cortan dos circunferencias, una con centro A y otra con centro B', 'En el punto medio de AB', 'Midiendo 5 cm y 4 cm sobre la base'], err: { 1: 'El punto medio está a la misma distancia de los dos.', 2: 'Tiene que cumplir las dos distancias a la vez, y puede estar fuera de la base.' } },
    { t: 'criterios', q: '¿Con cuáles datos iguales podés asegurar que dos triángulos son congruentes?', ok: 2, ops: ['Los tres ángulos', 'Un lado y un ángulo', 'Los tres lados'], err: { 0: 'Pueden ser uno ampliación del otro.', 1: 'Hay muchos triángulos distintos con esos dos datos.' } },
    { t: 'criterios', q: 'Para usar LAL, ¿dónde tiene que estar el ángulo?', ok: 0, ops: ['Entre los dos lados conocidos', 'Enfrente de uno de los lados', 'En cualquier lugar'], err: { 1: 'Así puede haber dos triángulos distintos.', 2: 'Si no está entre los dos lados, no siempre queda fijo.' } },
    { t: 'equidistan', q: '¿Qué tienen en común los puntos de la mediatriz de AB?', ok: 1, ops: ['Están en el segmento AB', 'Están a la misma distancia de A que de B', 'Están a la misma distancia del punto medio'], err: { 0: 'Solo el punto medio está en el segmento.', 2: 'Algunos están más cerca del punto medio que otros.' } },
    { t: 'equidistan', q: '¿Cómo se mide la distancia de un punto a una recta?', ok: 2, ops: ['Hasta el punto de la recta que más te convenga', 'Hasta un extremo de la recta', 'Por la perpendicular'], err: { 0: 'Cada punto da un largo distinto. La distancia es la menor.', 1: 'La recta no tiene extremos.' } }
  ],

  examen: [
    {
      temas: ['angulos'], q: ['', ['Dos rectas se cortan y uno de los ángulos mide 128°. Calculá los otros tres y justificá.', 'Una transversal corta a dos rectas y forma alternos internos de 72° y 72°. ¿Qué podés asegurar de las rectas?']],
      res: [`<b>a)</b> El opuesto mide 128°. Los vecinos, ${m('180° − 128° = 52°')} cada uno, porque forman un llano con el dado.`, '<b>b)</b> Que son paralelas: los alternos internos son iguales.'],
      si: 'Nombra la relación que usa en cada paso.', no: 'Medir el dibujo con transportador.'
    },
    {
      temas: ['triangulo'], q: ['', ['Decidí sin dibujar cuáles forman un triángulo: 5, 9 y 12; 4, 6 y 10; 3, 4 y 9.', 'Construí con regla y compás un triángulo de lados 6, 5 y 4 cm. Describí los pasos.']],
      res: [`<b>a)</b> Solo la primera: ${m('5 + 9 = 14')}, más que 12. En la segunda, ${m('4 + 6 = 10')}: se aplasta. En la tercera, ${m('3 + 4 = 7')}: no llega a 9.`, '<b>b)</b> Trazo una base de 6 cm. Con centro en un extremo, un arco de 5 cm; con centro en el otro, un arco de 4 cm. El corte es el tercer vértice.'],
      si: 'Compara el mayor con la suma de los otros dos.', no: 'Decir que 4, 6 y 10 cierra "porque en el dibujo se tocan".'
    },
    {
      temas: ['suma'], q: ['', ['En un triángulo, un ángulo mide 40° y los otros dos son iguales entre sí. ¿Cuánto mide cada uno?', 'Explicá por qué los ángulos de un pentágono convexo suman 540°.']],
      res: [`<b>a)</b> Quedan ${m('180° − 40° = 140°')} para dos ángulos iguales: ${m('140° ÷ 2 = 70°')} cada uno.`, `<b>b)</b> Desde un vértice se corta en ${m('5 − 2 = 3')} triángulos. ${m('3 · 180° = 540°')}.`],
      si: 'En b cuenta los triángulos.', no: 'En a, restar 40° dos veces.'
    },
    {
      temas: ['criterios'], q: ['Decidí si los datos alcanzan para asegurar que dos triángulos son congruentes. Nombrá el criterio o mostrá por qué no.', ['Lados de 4, 7 y 9 cm.', 'Ángulos de 30°, 60° y 90°.', 'Un lado de 5 cm y ángulos de 40° y 65° en sus extremos.']],
      res: ['<b>a)</b> Sí: LLL.', '<b>b)</b> No: hay triángulos chicos y grandes con esos ángulos.', '<b>c)</b> Sí: ALA.'],
      si: 'En b describe dos triángulos distintos.', no: 'En b, decir que sí "porque son tres datos".'
    },
    {
      temas: ['equidistan'], q: ['A y B están a 8 cm.', ['Explicá cómo construir la mediatriz con compás. ¿Sirve una abertura de 4 cm?', 'Un punto P está a 7 cm de A y a 7 cm de B. ¿Está en la mediatriz? ¿Por qué?']],
      res: ['<b>a)</b> Trazo arcos de igual abertura desde A y desde B y uno sus dos cortes. Con 4 cm no sirve: es la mitad de AB y los arcos se tocan en un solo punto. Sirve, por ejemplo, 5 cm.', '<b>b)</b> Sí: la mediatriz reúne todos los puntos que están a la misma distancia de A que de B.'],
      si: 'Explica por qué hacen falta dos cortes.', no: 'Marcar el punto medio con la regla y trazar la perpendicular a ojo.'
    },
    {
      temas: ['lugar', 'equidistan'], q: ['Una plaza tiene una farola que ilumina hasta 10 m.', ['Describí la zona iluminada como un lugar geométrico.', 'Un banco está a 10 m justos y otro, a 12 m. ¿Cuáles están iluminados?', 'Un sendero recto pasa a 8 m de la farola, medidos por la perpendicular. ¿Se ilumina una parte del sendero?']],
      res: ['<b>a)</b> El círculo de centro en la farola y radio 10 m: todos los puntos que están a 10 m o menos.', '<b>b)</b> El primero sí, está en el borde. El segundo no.', '<b>c)</b> Sí: el punto más cercano del sendero está a 8 m, que es menos que 10.'],
      si: 'En c usa que la perpendicular da la distancia menor.', no: 'En a, decir "la circunferencia".'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[10].resumen = {
  angulos: [
    ['Nombres de los ángulos', 'Agudo: menos de 90°.<br>Recto: 90°, como la esquina de una hoja.<br>Obtuso: más de 90° y menos de 180°.<br>Llano: 180°, una línea derecha.', '', '', ''],
    ['Cuando dos rectas se cruzan', 'Los ángulos que quedan enfrentados son iguales. Los que están uno al lado del otro suman 180°.', 'Si uno mide 50°, el de enfrente también mide 50°. Los de al lado miden {180° − 50° = 130°}.', '', 'Los enfrentados se llaman opuestos por el vértice.'],
    ['Paralelas cortadas por otra recta', 'Los ángulos en zigzag, como en una Z, son iguales. Se llaman alternos internos.', 'En el dibujo, los dos miden 60°.', '', 'Al revés también vale: si esos ángulos son iguales, las rectas son paralelas.']
  ],
  lugar: [
    ['Lugar geométrico', 'Son todos los puntos que cumplen una condición. No falta ninguno y no sobra ninguno.', 'Todos los puntos que están a 3 cm de un punto O forman una circunferencia.', '', ''],
    ['Circunferencia y círculo', 'La circunferencia es solo el borde: sus puntos están a la misma distancia del centro. El círculo es el borde y lo de adentro.', 'Un anillo es como una circunferencia. Una moneda, como un círculo.', 'Si {O} es el centro y {r}, el radio:<br>circunferencia: {OP = r}<br>círculo: {OP ≤ r}', '']
  ],
  suma: [
    ['Los ángulos de un triángulo', 'Siempre suman 180°, sea cual sea el triángulo.', 'Si dos miden 50° y 60°, el tercero mide {180° − 50° − 60° = 70°}.', '{∠A + ∠B + ∠C = 180°}', ''],
    ['Los ángulos de otras figuras', 'Partí la figura en triángulos desde un vértice. Cada triángulo aporta 180°.', 'Un cuadrilátero se parte en 2 triángulos: {2 · 180° = 360°}.', 'Con {n} lados salen {n − 2} triángulos: {(n − 2) · 180°}.', 'Vale para figuras convexas, sin entradas hacia adentro.']
  ],
  triangulo: [
    ['¿Se puede armar?', 'El lado más largo tiene que ser menor que los otros dos juntos. Si no, las puntas no se tocan.', 'Con 7, 5 y 4 cm se puede: {7 < 5 + 4}.<br>Con 9, 4 y 3 cm no se puede: 4 y 3 no llegan a 9.', '{c < a + b}, si {c} es el lado más largo', ''],
    ['Si dan justo igual', 'Tampoco se puede: los tres lados quedan acostados en una misma línea.', 'Con 3, 4 y 7 cm: {3 + 4 = 7}.', '', '']
  ],
  criterios: [
    ['Triángulos congruentes', 'Son iguales en forma y en tamaño: si ponés uno sobre otro, coinciden.', '', '', 'Uno puede estar girado o dado vuelta.'],
    ['Qué alcanza con medir', 'No hace falta medir todo. Alcanza con que coincidan:<br>LLL: los tres lados;<br>LAL: dos lados y el ángulo que está entre ellos;<br>ALA: un lado y los ángulos de sus puntas.', '', '', 'Con los tres ángulos no alcanza: puede ser el mismo triángulo, pero más grande.']
  ],
  equidistan: [
    ['Mediatriz de un segmento', 'Pasa por el medio y forma un ángulo recto. Todos sus puntos están a la misma distancia de las dos puntas.', 'Si A y B son dos casas, sobre la mediatriz estás igual de lejos de las dos.', '{P} está en la mediatriz de {AB} cuando {PA = PB}.', ''],
    ['Bisectriz de un ángulo', 'Lo parte en dos ángulos iguales. Todos sus puntos están a la misma distancia de los dos lados.', 'La bisectriz de un ángulo de 80° forma dos de 40°.', '', ''],
    ['Distancia de un punto a una recta', 'Es el camino más corto: el que llega formando un ángulo recto.', 'Para cruzar una calle caminando lo menos posible, cruzás derecho y no en diagonal.', '', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[10].figs = { angulos: 2, lugar: 1, suma: 0, triangulo: 0, criterios: 1, equidistan: 0 };
