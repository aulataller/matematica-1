// Capítulo 2
CAPS[2] = (() => {
const suma = k => String(k).split('').reduce((s, c) => s + +c, 0);
const rep = (a, k) => Array(k).fill(a).join(' × ');
const rect = (f, b, c) => cuadricula(f, b + c, { gris: (i, j) => j < b, corte: b, izq: '' + f, abajo: ['' + b, '' + c], lado: Math.min(24, 270 / (b + c)), rot: `${f} filas de ${b + c}, separadas en ${b} y ${c} columnas` });
// Árbol de factores: niveles de [x, número]; ramas entre un punto y otro
const arbolF = (nudos, ramas, rot) => { const q = nudos.map(([a, b, t, pr]) => [a, 18 + b * 46, t, pr]); return svg(340, 120, ramas.map(([i, j]) => L(q[i][0], q[i][1] + 5, q[j][0], q[j][1] - 15)).join('') + q.map(([a, b, t, pr]) => (pr ? C(a, b - 5, 13, 'cl') : '') + T(a, b, t, 'f')).join(''), rot); };
return {
  num: 2, titulo: 'Divisibilidad y propiedades de las operaciones', corto: 'divisibilidad y propiedades',
  mapa: [['divisores', 'propiedades'], ['primos', 'orden'], ['factores', 'potencias'], ['raices']],
  fuera: 'Estimar y calcular mentalmente (sección 2, páginas 27 a 29) no tiene ficha propia: si entra, estudialo del libro.',
  previo: 'Este capítulo usa dos ideas anteriores: el <a href="#1/valor">valor de cada cifra</a> y la <a href="#1/dividir">división con resto</a>, las dos del capítulo 1.',
  pregunta: '¿cómo sabe el Conejo, sin dividir, que un número enorme se reparte justo entre 3?',

  temas: [
    {
      id: 'divisores', t: 'Múltiplos y divisores', sec: 'Secciones 1 a 1.2', pag: '22 a 25', antes: [],
      meta: 'Reconocer múltiplos y divisores, y usar los criterios del 2, 3, 5 y 10.',
      esencial: [
        ['6 es divisor de 42 porque la división es exacta.', `${m('42 = 6 × 7')}. También decimos que 42 es múltiplo de 6.`],
        ['Para el 2, el 5 y el 10 alcanza con mirar la última cifra.', 'Las decenas completas siempre se reparten justo entre 2, 5 y 10.'],
        ['Para el 3, se suman las cifras.', 'El número es múltiplo de 3 cuando esa suma lo es.'],
        ['Si la suma de cifras no es múltiplo de 3, sobra lo mismo.', '4.571: las cifras suman 17 y sobran 2. A 4.571 también le sobran 2.']
      ],
      fig: () => tabla(['Divisible por', 'Qué miramos', 'Ejemplo'], [['2', 'termina en 0, 2, 4, 6 u 8', '4.572'], ['5', 'termina en 0 o 5', '1.245'], ['10', 'termina en 0', '1.250'], ['3', 'la suma de las cifras', '4.572']]),
      ejemplo: {
        t: '¿Por qué funciona el criterio del 3? Veamos 4.572',
        pasos: [
          ['4 × 1.000 + 5 × 100 + 7 × 10 + 2', 'Separamos por lugares.'],
          ['1.000 = 999 + 1', 'También 100 = 99 + 1 y 10 = 9 + 1. Los nueves se reparten justo entre 3.'],
          ['4 + 5 + 7 + 2 = 18', 'De cada millar, centena o decena sobra 1. Queda por repartir la suma de las cifras.'],
          ['18 = 3 × 6', 'Se reparte justo: 4.572 es múltiplo de 3.']
        ]
      },
      cuidado: 'La última cifra no sirve para el 3. 13 y 23 terminan en 3 y no son múltiplos de 3; 12 y 21 sí lo son.',
      videos: [['divisibilidad-por-3', 'El secreto del 3']],
      ej: [
        {
          tipo: 'op', ini: [7, 12, 3], rnd: () => { const d = azar(4, 9); return [d, azar(6, 14), azar(1, d - 1)]; },
          make: (d, q, r) => ({
            q: `¿Cuál es múltiplo de ${d}?`, ok: 1, ops: [n(d * q + r), n(d * (q + 1)), n(d * (q + 2) - r)],
            pistas: [`Buscá un múltiplo de ${d} que conozcas y seguí de a ${d}.`, `${m(`${d} × ${q} = ${d * q}`)}. ¿Cuál es el siguiente?`],
            err: [[0, `Está entre ${d * q} y ${d * (q + 1)}: la división no es exacta.`], [2, `Está entre ${d * (q + 1)} y ${d * (q + 2)}: la división no es exacta.`]],
            por: `${m(`${d * (q + 1)} = ${d} × ${q + 1}`)}. La división es exacta.`
          })
        },
        {
          tipo: 'num', ini: [47, 2], rnd: () => [azar(41, 98), azar(0, 9)],
          make: (a, b) => {
            const s = suma(a) + b, r = (3 - s % 3) % 3;
            return {
              q: `¿Cuál es la cifra más chica que podés poner en lugar de ■ para que ${n(a * 100 + b * 10).slice(0, -1)}■ sea múltiplo de 3?`, r,
              pistas: ['Sumá las cifras que ya están.', `Suman ${s}. ¿Cuánto falta para llegar a un múltiplo de 3?`],
              err: [[r + 3, 'Esa cifra sirve, pero hay una más chica.'], [r + 6, 'Esa cifra sirve, pero hay una más chica.'], [r + 9, 'Esa cifra sirve, pero hay una más chica.'], [s % 3, `${s % 3} es lo que sobra. Buscamos lo que falta.`]],
              por: `Las otras cifras suman ${s}, y ${m(`${s} + ${r} = ${s + r}`)} es múltiplo de 3.`
            };
          }
        },
        {
          tipo: 'op', ini: [135], rnd: () => [elegir(105, 135, 165, 195, 225, 315, 345, 375, 405, 435, 465, 525, 555, 735, 765)],
          make: a => ({
            q: `¿Por cuáles de estos números es divisible ${a}: 2, 3, 5 y 10?`, ok: 0, ops: ['Solo por 3 y por 5', 'Solo por 5', 'Por 5 y por 10'],
            pistas: ['La última cifra decide para el 2, el 5 y el 10.', `Para el 3, sumá las cifras de ${a}.`],
            err: [[1, `Falta mirar el 3: las cifras suman ${suma(a)}.`], [2, 'Para ser divisible por 10 tiene que terminar en 0.']],
            por: `Termina en 5: es divisible por 5, pero no por 2 ni por 10. Las cifras suman ${suma(a)}, que es múltiplo de 3.`
          })
        },
        {
          tipo: 'num', ini: [2, 4571], rnd: () => { let k; do k = azar(1100, 9800); while (k % 3 === 0); return [k % 3, k]; },
          make: (r, k) => ({
            q: `Sin dividir: ¿cuánto sobra al repartir ${n(k)} de a 3?`, r,
            pistas: ['Al número le sobra lo mismo que a la suma de sus cifras.', `Las cifras suman ${suma(k)}. ¿Cuánto sobra al repartir ${suma(k)} de a 3?`],
            err: [[3 - r, `Eso es lo que falta para llegar al múltiplo siguiente.`], [suma(k), 'Esa es la suma de las cifras. Falta repartirla de a 3.'], [0, `${suma(k)} no es múltiplo de 3.`]],
            por: `Las cifras suman ${suma(k)}, y ${m(`${suma(k)} = 3 × ${(suma(k) - r) / 3} + ${r}`)}. Sobra ${r}.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien cree que 3.760 no es divisible por 2 "porque tiene cifras impares". ¿Qué le explicarías?',
          modelo: 'Para el 2 solo importa la última cifra. 3.760 = 10 × 376 + 0: las 376 decenas se reparten de a 2 sin que sobre nada, porque cada decena tiene cinco parejas, y no quedan unidades sueltas. Entonces es divisible por 2.',
          mirar: ['Dice que decide la última cifra.', 'Explica por qué las demás no importan: cada decena se reparte justo de a 2.']
        }
      ]
    },
    {
      id: 'primos', t: 'Números primos y compuestos', sec: 'Sección 1.3', pag: '25 a 27', antes: ['divisores'],
      meta: 'Encontrar todos los divisores de un número y saber cuándo parar.',
      esencial: [
        ['Los divisores aparecen de a pares.', `${m('24 = 1 × 24 = 2 × 12 = 3 × 8 = 4 × 6')}. Cada par es un rectángulo de 24 cuadraditos.`],
        ['Podés parar cuando el cuadrado del que probás se pasa.', `Para 24 alcanza con probar hasta 4, porque ${m('5 × 5 = 25')} ya es más que 24.`],
        ['Primo: mayor que 1 y con exactamente dos divisores.', 'Son el 1 y él mismo. Por ejemplo, 7.'],
        ['Compuesto: mayor que 1 y con más de dos divisores.', 'El 0 y el 1 no son primos ni compuestos.']
      ],
      fig: () => cuadricula(4, 6, { gris: () => 1, izq: '4', abajo: '6', rot: '24 cuadraditos en 4 filas de 6' }),
      ejemplo: {
        t: '¿29 es primo?',
        pasos: [
          ['29 no termina en cifra par', 'No es divisible por 2, así que tampoco por 4.'],
          ['2 + 9 = 11', 'No es múltiplo de 3.'],
          ['No termina en 0 ni en 5', 'No es divisible por 5.'],
          ['6 × 6 = 36', 'Se pasa de 29: no hace falta seguir.']
        ],
        fin: 'Solo tiene los divisores 1 y 29: es primo.'
      },
      cuidado: 'Impar no quiere decir primo: 9, 15 y 21 son impares y compuestos. Y el 2 es par y primo.',
      videos: [['rectangulos-primos', 'Rectángulos y divisores']],
      ej: [
        {
          tipo: 'num', ini: [18], rnd: () => [elegir(12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50)],
          make: a => {
            const d = divisores(a);
            return {
              q: `¿Cuántos divisores tiene ${a}?`, r: d.length,
              pistas: [`Buscá los pares de factores: ${m(`1 × ${a}`)}, ${m(`2 × ...`)}`, 'Probá en orden y pará cuando el cuadrado del número que probás se pase.'],
              err: [[d.length - 2, `¿Contaste el 1 y el ${a}? También son divisores.`], [Math.ceil(d.length / 2), 'Contaste pares de factores. Cada par aporta dos divisores.'], [d.length - 1, 'Hay uno más. Revisá los pares.'], [d.length + 1, 'Contaste uno de más. Si los dos factores de un par son iguales, es un solo divisor.']],
              por: `Son ${d.join(', ')}. ${d.length % 2 ? `El par ${m(`${Math.sqrt(a)} × ${Math.sqrt(a)}`)} aporta un solo divisor.` : 'Aparecen de a pares.'}`
            };
          }
        },
        {
          tipo: 'op', ini: [31, 27, 51], rnd: () => [elegir(23, 29, 31, 37, 41, 43, 47, 53, 59, 61), elegir(21, 27, 33, 39, 57), elegir(35, 49, 51, 55, 65, 77, 91)],
          make: (a, b, c) => { const d = k => divisores(k)[1]; return {
            q: '¿Cuál es primo?', ok: 0, ops: ['' + a, '' + b, '' + c],
            pistas: ['Probá con 2, 3, 5 y 7. Un solo divisor de más alcanza para descartar.', `Sumá las cifras de ${b}.`],
            err: [[1, `${m(`${b} = ${d(b)} × ${b / d(b)}`)}: tiene más de dos divisores.`], [2, `${m(`${c} = ${d(c)} × ${c / d(c)}`)}: tiene más de dos divisores.`]],
            por: `${a} no es divisible por 2, 3, 5 ni 7, y ${m('11 × 11 = 121')} se pasa. Sus únicos divisores son 1 y ${a}.`
          }; }
        },
        {
          tipo: 'num', ini: [30], rnd: () => [elegir(12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 44, 45, 48, 50, 60)],
          make: a => {
            const d = divisores(a), r = Math.ceil(d.length / 2), l = d.filter(z => z * z <= a);
            return {
              q: `¿Cuántos rectángulos distintos se pueden armar con ${a} baldosas cuadradas, usándolas todas? Si uno es el otro girado, cuenta una sola vez.`, r,
              pistas: ['Cada rectángulo es un par de factores.', `Empezá por ${m(`1 × ${a}`)} y seguí en orden.`],
              err: [[d.length, 'Contaste cada rectángulo dos veces: girado es el mismo.'], [r - 1, `¿Contaste el de una sola fila, ${m(`1 × ${a}`)}?`]],
              por: `Son ${r}: ${l.map(z => m(`${z} × ${a / z}`)).join(', ')}.`
            };
          }
        },
        {
          tipo: 'num', ini: [20], rnd: () => [elegir(14, 15, 18, 20, 21, 24, 25, 26, 28, 30, 32, 33, 34, 38, 40)],
          make: a => {
            let r = a + 1; while (!primo(r)) r++;
            return {
              q: `¿Cuál es el primer número primo mayor que ${a}?`, r,
              pistas: ['Los pares mayores que 2 no son primos. Probá con los impares que siguen.', 'Descartá los múltiplos de 3 sumando las cifras y los que terminan en 5.'],
              err: Array.from({ length: r - a - 1 }, (_, i) => [a + 1 + i, `${m(`${a + 1 + i} = ${divisores(a + 1 + i)[1]} × ${(a + 1 + i) / divisores(a + 1 + i)[1]}`)}: es compuesto.`]),
              por: `${r} tiene solo dos divisores: 1 y ${r}. ${r > a + 1 ? 'Los que hay antes son compuestos.' : ''}`
            };
          }
        },
        {
          tipo: 'txt', q: 'Para buscar los divisores de 50, alguien probó del 1 al 7 y dejó de probar. ¿Se le puede escapar alguno? Explicá por qué.',
          modelo: 'No se le escapa ninguno. Si hubiera un par con los dos factores mayores que 7, el producto sería por lo menos 8 × 8 = 64, y se pasa de 50. Entonces en cada par hay un factor de 7 o menos, que ya probó, y con él encontró al otro: 1 × 50, 2 × 25 y 5 × 10.',
          mirar: ['Usa que los divisores vienen de a pares.', 'Muestra que 8 × 8 ya se pasa.']
        }
      ]
    },
    {
      id: 'propiedades', t: 'Propiedades de las operaciones', sec: 'Sección 3', pag: '29 a 34', antes: [],
      meta: 'Cambiar el orden, agrupar y distribuir sin cambiar el resultado.',
      esencial: [
        ['En la suma y en el producto se puede cambiar el orden y agrupar.', `Son las propiedades conmutativa y asociativa: ${m('4 × 9 × 25 = 100 × 9')}.`],
        ['En la resta y en la división, no.', `${m('(20 − 8) − 3 = 9')}, pero ${m('20 − (8 − 3) = 15')}.`],
        ['Distributiva: el factor multiplica a cada parte.', m('4 × (6 + 2) = 4 × 6 + 4 × 2')],
        ['También se distribuye sobre una resta.', m('4 × (8 − 3) = 4 × 8 − 4 × 3')]
      ],
      fig: () => rect(4, 6, 2),
      ejemplo: {
        t: 'Calcular 49 × 198 de memoria',
        pasos: [
          ['198 = 200 − 2', 'Buscamos un número cómodo que esté cerca.'],
          ['49 × (200 − 2) = 49 × 200 − 49 × 2', 'Distribuimos el 49.'],
          ['9.800 − 98 = 9.702', '200 grupos de 49, menos 2 grupos.']
        ]
      },
      cuidado: 'Al distribuir, el factor va a las dos partes. 7 × (8 + 3) es 7 × 8 + 7 × 3, no 7 × 8 + 3.',
      videos: [['bloque-de-cubitos', 'Un bloque, dos maneras de contar']],
      ej: [
        {
          tipo: 'num', ini: [17], rnd: () => [azar(7, 39)],
          make: a => ({
            q: `${m(`4 × ${a} × 25`)}<br><small>Elegí un orden que te ahorre trabajo.</small>`, r: 100 * a,
            pistas: ['¿Qué dos factores dan un número redondo?', m('4 × 25 = 100')],
            err: [[10 * a, '4 × 25 es 100, no 10.'], [4 * a, 'Falta multiplicar por 25.']],
            por: `${m(`(4 × 25) × ${a} = 100 × ${a} = ${n(100 * a)}`)}. Cambiamos el orden y agrupamos.`
          })
        },
        {
          tipo: 'num', ini: [6, 9, 4], rnd: () => { const b = azar(4, 9); return [azar(3, 9), b, azar(2, b - 1)]; },
          make: (a, b, c) => ({
            q: `¿Qué número falta? ${m(`${a} × (${b} + ${c}) = ${a} × ${b} + <span class="hueco">?</span>`)}`, r: a * c,
            pistas: [`El ${a} multiplica a las dos partes.`, `Falta ${m(`${a} × ${c}`)}.`],
            err: [[c, `Al ${c} también lo multiplica el ${a}.`], [a, `Falta multiplicar ${a} por la otra parte.`], [a * (b + c), 'Ese es el total. Pedimos solo la parte que falta.']],
            por: `Falta ${m(`${a} × ${c} = ${a * c}`)}. En total son ${m(`${a * b} + ${a * c} = ${a * (b + c)}`)}.` + rect(a, b, c)
          })
        },
        {
          tipo: 'num', ini: [23, 99], rnd: () => [azar(12, 58), elegir(98, 99, 101, 102)],
          make: (a, b) => {
            const d = Math.abs(b - 100), s = b < 100 ? '−' : '+', t = b < 100 ? 1 : -1;
            return {
              q: `Calculá sin la cuenta vertical: ${m(`${a} × ${b}`)}.`, r: a * b,
              pistas: [`Escribí ${b} como ${m(`100 ${s} ${d}`)}.`, `${m(`${a} × 100 = ${n(a * 100)}`)}. ¿Cuántos grupos de ${a} hay que ${b < 100 ? 'quitar' : 'agregar'}?`],
              err: [[a * 100, `Falta ${b < 100 ? 'quitar' : 'agregar'} ${m(`${a} × ${d}`)}.`], [a * 100 - d * t, `Son ${d} ${d > 1 ? 'grupos' : 'grupo'} de ${a}, no ${d} ${d > 1 ? 'unidades' : 'unidad'}.`], [a * 100 + a * d * t, b < 100 ? 'Hay que quitar grupos, no agregarlos.' : 'Hay que agregar grupos, no quitarlos.']],
              por: `${m(`${a} × (100 ${s} ${d}) = ${n(a * 100)} ${s} ${a * d} = ${n(a * b)}`)}.`
            };
          }
        },
        {
          tipo: 'op', ini: [30, 12, 5], rnd: () => { const c = azar(2, 6), b = c + azar(2, 7); return [b + c + azar(5, 20), b, c]; },
          make: (a, b, c) => ({
            q: `¿Cuál da más?`, ok: 1, ops: [m(`(${a} − ${b}) − ${c}`), m(`${a} − (${b} − ${c})`), 'Dan lo mismo'],
            pistas: ['Resolvé primero lo que está entre paréntesis.', `En una quitás ${b} y después ${c} más. ¿Cuánto quitás en la otra?`],
            err: [[0, `Da ${a - b - c}: ahí se quitan ${b} y también ${c}.`], [2, 'La resta no es asociativa: mover los paréntesis cambia cuánto se quita.']],
            por: `${m(`(${a} − ${b}) − ${c} = ${a - b - c}`)} y ${m(`${a} − (${b} − ${c}) = ${a - b + c}`)}. En la segunda se quita menos.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${m('4 × (6 + 2)')} da lo mismo que ${m('4 × 6 + 4 × 2')}? Explicalo con un rectángulo de casilleros, sin calcular.`,
          modelo: 'Dibujo 4 filas de 6 + 2 columnas. Si corto el rectángulo entre la columna 6 y la 7, quedan dos: uno de 4 filas por 6 columnas y otro de 4 filas por 2. No agregué ni quité casilleros, así que el total es el mismo.',
          mirar: ['Describe el corte del rectángulo.', 'Dice que la cantidad de casilleros no cambia.']
        }
      ]
    },
    {
      id: 'orden', t: 'Orden de las operaciones', sec: 'Sección 4', pag: '34 y 35', antes: [],
      meta: 'Leer una cuenta combinada como la leen todos.',
      esencial: [
        ['Primero, lo que está entre paréntesis.', ''],
        ['Después, las multiplicaciones y divisiones.', `${m('8 + 3 × 4 = 8 + 12 = 20')}`],
        ['Al final, las sumas y restas.', 'Con la misma prioridad, de izquierda a derecha.'],
        ['Es un acuerdo.', 'Sirve para que todos lean lo mismo en la misma cuenta.']
      ],
      ejemplo: {
        t: 'Calcular 36 − 2 × (5 + 3) + 4',
        pasos: [
          ['5 + 3 = 8', 'El paréntesis.'],
          ['2 × 8 = 16', 'La multiplicación.'],
          ['36 − 16 = 20', 'La resta, que está primero desde la izquierda.'],
          ['20 + 4 = 24', 'La suma.']
        ]
      },
      cuidado: 'La suma no va antes que la resta: tienen la misma prioridad. En 40 − 18 + 2 se resta primero y da 24, no 20.',
      videos: [['una-cuenta-dos-lecturas', 'Una cuenta, dos lecturas']],
      ej: [
        {
          tipo: 'num', ini: [6, 4, 5], rnd: () => [azar(3, 12), azar(2, 9), azar(3, 9)],
          make: (a, b, c) => ({
            q: m(`${a} + ${b} × ${c}`), r: a + b * c,
            pistas: ['¿Qué operación va primero?', `${m(`${b} × ${c} = ${b * c}`)}. Ahora sumá.`],
            err: [[(a + b) * c, 'Sumaste primero. Sin paréntesis, la multiplicación va antes.']],
            por: m(`${a} + ${b * c} = ${a + b * c}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [50, 4, 7, 3], rnd: () => [azar(30, 60), azar(2, 4), azar(3, 7), azar(2, 9)],
          make: (a, b, c, d) => ({
            q: m(`${a} − ${b} × ${c} + ${d}`), r: a - b * c + d,
            pistas: ['Primero la multiplicación.', `Queda ${m(`${a} − ${b * c} + ${d}`)}. Seguí de izquierda a derecha.`],
            err: [[a - b * c - d, 'Sumaste antes de restar. Con la misma prioridad, se avanza de izquierda a derecha.'], [(a - b) * c + d, 'Restaste antes de multiplicar.'], [a - b * (c + d), `Sumaste ${c} y ${d} primero, y no hay paréntesis.`]],
            por: m(`${a} − ${b * c} + ${d} = ${a - b * c} + ${d} = ${a - b * c + d}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [18, 5, 3], rnd: () => [azar(12, 20), azar(2, 9), azar(2, 6)],
          make: (a, b, c) => ({
            q: m(`(${a} − ${b}) × ${c}`), r: (a - b) * c,
            pistas: ['Empezá por el paréntesis.', `${m(`${a} − ${b} = ${a - b}`)}.`],
            err: [[a - b * c, 'Multiplicaste antes de resolver el paréntesis.'], [a * c - b, `Al sacar el paréntesis, el ${c} multiplica también al ${b}.`]].filter(z => z[0] >= 0),
            por: m(`${a - b} × ${c} = ${(a - b) * c}`) + '.'
          })
        },
        {
          tipo: 'op', ini: [5, 120, 3, 90], rnd: () => [azar(3, 6), azar(8, 15) * 10, azar(2, 4), azar(5, 9) * 10],
          make: (a, b, c, d) => ({
            q: `Compraste ${a} cuadernos de $${b} y ${c} lapiceras de $${d}. ¿Qué cuenta da el total?`, ok: 1, ops: [m(`(${a} + ${c}) × (${b} + ${d})`), m(`${a} × ${b} + ${c} × ${d}`), m(`${a} × (${b} + ${c}) × ${d}`)],
            pistas: ['¿Cuánto cuestan solo los cuadernos? ¿Y solo las lapiceras?', 'Hay dos multiplicaciones y después se suman.'],
            err: [[0, `Ahí hay ${a + c} cosas de cada clase.`], [2, `Ahí se suman ${b} pesos con ${c} lapiceras.`]],
            por: `Son ${m(`${n(a * b)} + ${c * d} = ${n(a * b + c * d)}`)} pesos. No hacen falta paréntesis, porque las multiplicaciones van antes.`
          })
        },
        {
          tipo: 'txt', q: `Alguien calculó ${m('20 − 2 × 6 + 3')} y obtuvo 5. ¿Qué hizo? ¿Cuánto da?`,
          modelo: 'Hizo bien la multiplicación, 2 × 6 = 12, pero después sumó 12 + 3 = 15 y restó 20 − 15 = 5. La suma y la resta tienen la misma prioridad: se avanza de izquierda a derecha. 20 − 12 = 8 y 8 + 3 = 11.',
          mirar: ['Encuentra que sumó antes de restar.', 'Llega a 11.']
        }
      ]
    },
    {
      id: 'potencias', t: 'Potencias y raíces', sec: 'Sección 5', pag: '35 a 41', antes: ['orden'],
      meta: 'Calcular potencias y raíces, y simplificar contando factores.',
      esencial: [
        ['El exponente cuenta factores iguales.', `${m(`${pot(2, 4)} = 2 × 2 × 2 × 2 = 16`)}`],
        ['Con la misma base, contamos factores.', `${m(`${pot(2, 3)} × ${pot(2, 4)} = ${pot(2, 7)}`)} y ${m(`${pot(2, 5)} ÷ ${pot(2, 3)} = ${pot(2, 2)}`)}.`],
        ['La potencia se reparte en un producto, no en una suma.', `${m(`(2 × 5)<sup>3</sup> = ${pot(2, 3)} × ${pot(5, 3)}`)}, pero ${m('(3 + 2)<sup>2</sup> = 25')} y ${m(`${pot(3, 2)} + ${pot(2, 2)} = 13`)}.`],
        ['La raíz cuadrada deshace el cuadrado.', `${m(`${raiz(144)} = 12`)} porque ${m(`${pot(12, 2)} = 144`)}.`],
        ['Un número distinto de 0 elevado a 0 da 1.', `Así la regla del cociente sigue valiendo: ${m(`${pot(2, 7)} ÷ ${pot(2, 7)} = ${pot(2, 0)} = 1`)}.`]
      ],
      ejemplo: {
        t: `Calcular 2 × ${pot(3, 2)} + ${raiz(16)}`,
        pasos: [
          [`${pot(3, 2)} = 9`, 'Las potencias y las raíces van antes que las multiplicaciones.'],
          [`${raiz(16)} = 4`, `Porque ${m(`${pot(4, 2)} = 16`)}.`],
          ['2 × 9 = 18', 'El exponente afecta solo al 3.'],
          ['18 + 4 = 22', 'La suma, al final.']
        ]
      },
      cuidado: '2<sup>4</sup> no es 2 × 4. Son cuatro factores iguales a 2: da 16, no 8.',
      videos: [['cuadrado-de-una-suma', 'El cuadrado de una suma']],
      ej: [
        {
          tipo: 'num', ini: [3, 4], rnd: () => elegir([2, 3], [2, 5], [2, 6], [3, 3], [3, 4], [5, 3], [4, 3], [10, 4], [10, 5], [6, 3]),
          make: (a, k) => ({
            q: m(pot(a, k)), r: a ** k,
            pistas: ['¿Cuántos factores iguales hay?', m(rep(a, k))],
            err: [[a * k, `Multiplicaste ${a} por ${k}. El exponente dice cuántas veces aparece el factor ${a}.`], [k ** a, 'Diste vuelta la base y el exponente.'], [a ** (k - 1), 'Te falta un factor.']],
            por: m(`${rep(a, k)} = ${n(a ** k)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [5, 3, 4], rnd: () => [azar(2, 9), azar(2, 6), azar(2, 6)],
          make: (a, k, l) => ({
            q: `${m(`${pot(a, k)} × ${pot(a, l)} = ${a}<sup>?</sup>`)}<br>¿Qué exponente falta?`, r: k + l,
            pistas: ['Imaginá todos los factores escritos uno al lado del otro.', `Hay ${k} factores y después ${l} más.`],
            err: [[k * l, 'Multiplicaste los exponentes. Acá los factores se juntan.']],
            por: `${m(`${k} + ${l} = ${k + l}`)}: hay ${k + l} factores iguales a ${a}.`
          })
        },
        {
          tipo: 'num', ini: [2, 9, 6], rnd: () => { const l = azar(3, 7), a = azar(2, 5); return [a, l + azar(2, a > 3 ? 2 : 4), l]; },
          make: (a, k, l) => ({
            q: `Calculá sin resolver cada potencia: ${m(`${pot(a, k)} ÷ ${pot(a, l)}`)}.`, r: a ** (k - l),
            pistas: ['Cada factor del divisor se cancela con uno del dividendo.', `Quedan ${k - l} factores iguales a ${a}.`],
            err: [[k - l, `${k - l} es el exponente. Falta calcular ${m(pot(a, k - l))}.`], [a * (k - l), `Son ${k - l} factores iguales a ${a}: se multiplican entre sí.`]],
            por: `${m(`${pot(a, k)} ÷ ${pot(a, l)} = ${pot(a, k - l)} = ${n(a ** (k - l))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [81], rnd: () => [azar(4, 15) ** 2],
          make: a => ({
            q: m(raiz(a)), r: Math.sqrt(a),
            pistas: [`¿Qué número, multiplicado por sí mismo, da ${a}?`, `Probá: ${m('10 × 10 = 100')}. ¿Es más o menos que ${a}?`],
            err: [[a / 2, 'Dividiste por 2. La raíz busca un número que, multiplicado por sí mismo, dé el de adentro.'], [a * a, 'Elevaste al cuadrado. La raíz hace el camino inverso.']],
            por: `${m(`${Math.sqrt(a)} × ${Math.sqrt(a)} = ${a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [50], rnd: () => { let a; do a = azar(11, 140); while (Number.isInteger(Math.sqrt(a))); return [a]; },
          make: a => { const k = Math.floor(Math.sqrt(a)); return {
            q: `${m(raiz(a))} no es un número natural. ¿Entre qué naturales seguidos está?`, r: [k, k + 1], rot: ['Está entre', 'y'],
            pistas: ['Buscá cuadrados cercanos.', `Compará ${a} con ${m('5 × 5')}, ${m('6 × 6')}, ${m('7 × 7')}...`],
            err: [[[k * k, (k + 1) ** 2], 'Esos son los cuadrados. Pedimos los números que se elevan.'], [[k - 1, k], `${m(`${k} × ${k} = ${k * k}`)} todavía es menor que ${a}.`], [[k + 1, k + 2], `${m(`${k + 1} × ${k + 1} = ${(k + 1) ** 2}`)} ya se pasa de ${a}.`]],
            por: `${m(`${pot(k, 2)} = ${k * k}`)} queda corto y ${m(`${pot(k + 1, 2)} = ${(k + 1) ** 2}`)} se pasa.`
          }; }
        },
        {
          tipo: 'txt', q: `Mostrá con un ejemplo que ${m(`(${A} + ${B})<sup>2</sup>`)} no es lo mismo que ${m(`${pot(A, 2)} + ${pot(B, 2)}`)}. ¿Alcanza con un solo ejemplo?`,
          modelo: 'Con a = 1 y b = 4: (1 + 4)² = 25, pero 1² + 4² = 1 + 16 = 17. Alcanza con un ejemplo, porque para que fueran lo mismo tendrían que coincidir siempre. Faltan los dos productos 1 × 4: 17 + 4 + 4 = 25.',
          mirar: ['Calcula los dos lados con los mismos números.', 'Dice por qué un solo caso alcanza.', 'No usa el 0: con a = 0 dan lo mismo.']
        }
      ]
    },
    conMat({
      id: 'factores', t: 'Descomponer en factores primos', sec: 'Sección 1.3', pag: '26 y 27', antes: ['primos'],
      meta: 'Partir un número hasta que todos sus factores sean primos.',
      esencial: [
        ['Se parte el número en dos factores.', 'Cualquier par sirve, menos el que tiene un 1.'],
        ['Cada factor que no es primo se vuelve a partir.', 'Se termina cuando todos son primos.'],
        ['Por cualquier camino se llega a los mismos primos.', 'Cambia el orden, no los factores.'],
        ['El 1 no se escribe.', 'No es primo, y multiplicar por 1 no cambia nada.']
      ],
      fig: () => arbolF([[85, 0, 90], [45, 1, 9], [125, 1, 10], [25, 2, 3, 1], [65, 2, 3, 1], [105, 2, 2, 1], [145, 2, 5, 1], [255, 0, 90], [215, 1, 2, 1], [295, 1, 45], [270, 2, 5, 1], [315, 2, 9]], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [7, 8], [7, 9], [9, 10], [9, 11]], 'Dos árboles de 90. Uno parte en 9 y 10, y llega a 3, 3, 2 y 5. El otro parte en 2 y 45, y después en 5 y 9: el 9 todavía se puede partir'),
      ejemplo: {
        t: 'Descomponer 90 en factores primos',
        pasos: [
          ['90 = 9 × 10', 'Elegimos un par de factores.'],
          ['9 = 3 × 3', 'El 9 no es primo: lo partimos.'],
          ['10 = 2 × 5', 'El 10 tampoco. El 2, el 3 y el 5 ya son primos.'],
          ['90 = 2 × 3 × 3 × 5', 'Los escribimos de menor a mayor.']
        ],
        fin: 'Si empezás con 2 × 45, también llegás a 2, 3, 3 y 5.'
      },
      cuidado: '90 = 2 × 5 × 9 no está terminado: el 9 es 3 × 3.',
      videos: [['un-arbol-dos-caminos', '¿Importa por dónde empezás?']],
      ej: [
        {
          tipo: 'num', ini: [2, 3, 7], rnd: () => { let l; do l = [elegir(2, 3), elegir(2, 3, 5), elegir(3, 5, 7, 11)].sort((a, b) => a - b); while ([90, 30, 60, 84].includes(l[0] * l[1] * l[2])); return l; },
          make: (a, b, c) => ({
            q: `¿Qué número es ${a} × ${b} × ${c}?`, r: a * b * c,
            pistas: ['Multiplicá de a dos factores.', `${a} × ${b} = ${a * b}`],
            err: errs(a * b * c, [a + b + c, 'Son factores: se multiplican.'], [a * b, `Falta multiplicar por ${c}.`]),
            por: `${a * b} × ${c} = ${a * b * c}`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 5)],
          make: w => { const [v, a, b, c] = [[70, '2 × 5 × 7', '7 × 10', '2 × 35'], [66, '2 × 3 × 11', '6 × 11', '1 × 2 × 3 × 11'], [48, '2 × 2 × 2 × 2 × 3', '2 × 2 × 12', '2 × 3 × 8'], [54, '2 × 3 × 3 × 3', '2 × 3 × 9', '6 × 9'], [100, '2 × 2 × 5 × 5', '4 × 5 × 5', '10 × 10'], [63, '3 × 3 × 7', '7 × 9', '3 × 21']][w], ok = w % 3, ops = [b, c]; ops.splice(ok, 0, a); return {
            q: `¿Cuál es la descomposición de ${v} en factores primos?`, ok, ops, pistas: ['Las tres cuentas dan lo mismo. ¿En cuál son primos todos los factores?', 'El 1 no es primo.'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, 'Da el mismo número, pero tiene algún factor que no es primo.']), por: `${v} = ${a}, y todos son primos.` }; }
        },
        {
          tipo: 'num', ini: [3, 5, 5], rnd: () => { let l; do l = [elegir(2, 3, 5), elegir(2, 3, 5, 7), elegir(5, 7, 11, 13)]; while ([90, 30, 60, 84].includes(l[0] * l[1] * l[2])); return l; },
          make: (a, b, c) => ({
            q: `${a * b * c} = ${a} × ${b} × ?<br>¿Qué factor primo falta?`, r: c,
            pistas: [`¿Cuánto da ${a} × ${b}?`, `${a * b * c} ÷ ${a * b}`],
            err: errs(c, [a * b * c - a * b, 'Es un factor: hay que dividir, no restar.'], [b * c, `Falta dividir también por ${b}.`], [a * c, `Falta dividir también por ${a}.`]),
            por: `${a * b} × ${c} = ${a * b * c}`
          })
        },
        {
          tipo: 'num', ini: [40], rnd: () => [elegir(12, 20, 24, 28, 40, 44, 48, 56, 72, 80, 88, 96, 104, 112)],
          make: v => { let k = 0, q = v; while (q % 2 === 0) { q /= 2; k++; } const i = v / 2 ** k; return {
            q: `Descomponé ${v} en factores primos. ¿Cuántas veces aparece el 2?`, r: k,
            pistas: ['Dividí por 2 todas las veces que se pueda.', `${v} = 2 × ${v / 2}. ¿Y ${v / 2}?`],
            err: errs(k, [1, `${v / 2} todavía es par: seguí partiendo.`], [2 ** k, 'Ese es el producto de todos los 2. ¿Cuántos son?'], [k + (i > 1 ? 1 : 0), 'Contá solo los 2, no los demás factores.']),
            por: `${v} = ${rep(2, k)}${i > 1 ? ` × ${i === 9 ? '3 × 3' : i}` : ''}` }; }
        },
        {
          tipo: 'txt', q: 'Dos personas descomponen 72. Una empieza con 8 × 9 y la otra, con 6 × 12. ¿Van a llegar a lo mismo? Mostralo.',
          modelo: 'Sí. 8 × 9 da 2 × 2 × 2 × 3 × 3. Y 6 × 12 da 2 × 3 × 2 × 2 × 3. Son los mismos factores en otro orden: tres veces el 2 y dos veces el 3.',
          mirar: ['Parte cada factor hasta que todos son primos.', 'Compara cuántas veces aparece cada primo.']
        }
      ]
    }),
    conMat({
      id: 'raices', t: 'La raíz de un producto y de una división', sec: 'Sección 5.3', pag: '40 y 41', antes: ['potencias'],
      meta: 'Calcular raíces grandes partiendo el número en factores.',
      esencial: [
        ['La raíz se reparte en un producto.', '{√(9 × 49) = √(9) × √(49) = 3 × 7 = 21}'],
        ['Vale porque el cuadrado también se reparte.', '{(3 × 7)^2 = 3^2 × 7^2 = 9 × 49}'],
        ['Con la división pasa lo mismo.', '{√(100 ÷ 25) = 10 ÷ 5 = 2}'],
        ['En una suma o una resta no se reparte.', 'Primero se hace la cuenta de adentro.'],
        ['La raíz cúbica busca un número elevado al cubo.', 'La de 64 es 4, porque {4^3 = 64}.']
      ],
      fig: () => cuadricula(6, 6, { gris: (i, j) => i < 2 && j < 2, lado: 20, abajo: '36 = 4 × 9', rot: 'Un cuadrado de 6 por 6, con un cuadrado de 2 por 2 marcado en una esquina. El grande tiene 9 cuadrados como ese' }),
      ejemplo: {
        t: 'Calcular {√(9 × 49)} y {√(36 + 64)}',
        pasos: [
          ['{√(9 × 49) = √(9) × √(49)}', 'Es un producto: la raíz se reparte.'],
          ['3 × 7 = 21', 'Comprobamos: 21 × 21 = 441, y 9 × 49 = 441.'],
          ['{√(36 + 64) = √(100)}', 'Es una suma: primero se hace la cuenta.'],
          ['10', 'Repartida daría 6 + 8 = 14, y 14 × 14 = 196. No es.']
        ]
      },
      cuidado: '{√(36 + 64)} no es 6 + 8. La raíz se reparte en productos y divisiones, no en sumas.',
      videos: [['cuando-se-reparte-la-raiz', '¿Cuándo se reparte la raíz?']],
      ej: [
        {
          tipo: 'num', ini: [4, 9], rnd: () => { let a, b; do { a = azar(3, 9); b = azar(3, 10); } while (a === b || a === 4 && b === 5 || a === 5 && b === 4 || a === 10 && b === 7 || a === 7 && b === 10); return [a, b]; },
          make: (a, b) => ({
            q: `Calculá sin multiplicar primero: {√(${a * a} × ${b * b})}.`, r: a * b,
            pistas: ['La raíz de un producto se reparte.', `{√(${a * a}) = ${a}}. ¿Y la otra?`],
            err: errs(a * b, [a + b, 'Las dos raíces se multiplican.'], [a * a * b * b, 'Falta la raíz.'], [a * b * b, `Falta la raíz de ${b * b}.`]),
            por: `${a} × ${b} = ${a * b}`
          })
        },
        {
          tipo: 'num', ini: [12, 3], rnd: () => { let b, c; do { b = azar(2, 6); c = azar(2, 6); } while (b === 2 && c === 3); return [b * c, b]; },
          make: (a, b) => ({
            q: `Calculá {√(${a * a} ÷ ${b * b})}.`, r: a / b,
            pistas: ['Con la división, la raíz también se reparte.', `{√(${a * a}) = ${a}} y {√(${b * b}) = ${b}}`],
            err: errs(a / b, [a * a / (b * b), 'Falta la raíz.'], [a - b, 'Las raíces se dividen, no se restan.']),
            por: `${a} ÷ ${b} = ${a / b}`
          })
        },
        {
          tipo: 'num', ini: [5, 12, 13], rnd: () => { let l; do l = elegir([5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]); while (!l); return l; },
          make: (a, b, c) => ({
            q: `Calculá {√(${a * a} + ${b * b})}.`, r: c,
            pistas: ['¿Es un producto o una suma?', `Primero la suma: ${a * a} + ${b * b} = ${c * c}.`],
            err: errs(c, [a + b, 'En una suma la raíz no se reparte.'], [c * c, 'Falta la raíz.'], [a * b, 'Adentro hay una suma, no un producto.']),
            por: `{√(${c * c}) = ${c}}, porque ${c} × ${c} = ${c * c}.`
          })
        },
        {
          tipo: 'num', ini: [2], rnd: () => [elegir(1, 2, 5, 6, 10)],
          make: a => ({
            q: `¿Cuál es la raíz cúbica de ${n(a ** 3)}?`, r: a,
            pistas: ['Buscá un número que, usado tres veces como factor, dé ese.', `¿Qué da ${[1, 2, 5, 6, 10].filter(v => v !== a).slice(0, 1)[0]} al cubo? ¿Es más o es menos?`],
            err: errs(a, [a ** 3 / 3, 'Dividiste por 3. Se busca un número elevado al cubo.'], [a * a, `Ese al cubo se pasa. Probá con uno menor.`]),
            por: `${a} × ${a} × ${a} = ${n(a ** 3)}`
          })
        },
        {
          tipo: 'txt', q: 'Alguien calcula {√(400)} pensando en 4 × 100. ¿Por qué le sirve? Usá la misma idea con {√(1600)}.',
          modelo: 'Porque 400 es un producto de dos números que tienen raíz exacta: √4 × √100 = 2 × 10 = 20. Con 1.600 es 16 × 100, y da 4 × 10 = 40. Se comprueba con 40 × 40 = 1.600.',
          mirar: ['Parte el número en factores con raíz exacta.', 'Comprueba con el cuadrado.']
        }
      ]
    })
  ],

  diag: [
    { t: 'divisores', q: '¿Cuál es divisible por 3?', ok: 2, ops: ['4.573', '1.303', '5.214'], err: { 0: 'Para el 3 no se mira la última cifra. Las cifras suman 19, que no es múltiplo de 3.', 1: 'Las cifras suman 7, que no es múltiplo de 3.' } },
    { t: 'divisores', q: '¿Qué quiere decir que 8 es divisor de 56?', ok: 0, ops: ['Que 56 se reparte en grupos de 8 sin que sobre nada', 'Que 8 es múltiplo de 56', 'Que 56 dividido 8 da un número par'], err: { 1: 'Es al revés: 56 es múltiplo de 8.', 2: 'Lo que importa es que la división sea exacta, no que el cociente sea par.' } },
    { t: 'primos', q: '¿Cuál de estos números es primo?', ok: 1, ops: ['27', '29', '1'], err: { 0: `${m('27 = 3 × 9')}: tiene más de dos divisores. Impar no quiere decir primo.`, 2: 'El 1 tiene un solo divisor. Un primo tiene exactamente dos.' } },
    { t: 'primos', q: '¿Cuáles son todos los divisores de 20?', ok: 0, ops: ['1, 2, 4, 5, 10 y 20', '2, 4, 5 y 10', '20, 40, 60, 80...'], err: { 1: 'Faltan el 1 y el 20: los dos dividen a 20.', 2: 'Esos son múltiplos de 20.' } },
    { t: 'propiedades', q: `¿Con cuál da lo mismo ${m('6 × (10 + 4)')}?`, ok: 2, ops: [m('6 × 10 + 4'), m('6 + 10 × 4'), m('6 × 10 + 6 × 4')], err: { 0: 'El 6 también multiplica al 4.', 1: 'Cambiaste las operaciones de lugar.' } },
    { t: 'propiedades', q: `¿Cuál de estas igualdades es falsa?`, ok: 1, ops: [m('(7 + 5) + 9 = 7 + (5 + 9)'), m('(20 − 8) − 3 = 20 − (8 − 3)'), m('4 × 9 × 25 = 4 × 25 × 9')], err: { 0: 'Es verdadera: en la suma se puede agrupar de otra manera.', 2: 'Es verdadera: en el producto se puede cambiar el orden.' } },
    { t: 'orden', q: `¿Cuánto da ${m('5 + 3 × 6')}?`, ok: 0, ops: ['23', '48', '33'], err: { 1: 'Sumaste primero. La multiplicación va antes.', 2: `Calculaste ${m('5 × 3 + 3 × 6')}. Es 5 más 18.` } },
    { t: 'orden', q: `¿Cuánto da ${m('30 − 4 × 5 + 2')}?`, ok: 2, ops: ['8', '132', '12'], err: { 0: 'Sumaste 20 + 2 antes de restar. Se avanza de izquierda a derecha.', 1: 'Restaste antes de multiplicar.' } },
    { t: 'potencias', q: `¿Cuánto da ${m(pot(2, 5))}?`, ok: 1, ops: ['10', '32', '25'], err: { 0: `Eso es ${m('2 × 5')}. Son cinco factores iguales a 2.`, 2: `Eso es ${m(pot(5, 2))}.` } },
    { t: 'potencias', q: `¿Cuál es correcta?`, ok: 0, ops: [m(`${pot(3, 2)} × ${pot(3, 4)} = ${pot(3, 6)}`), m(`${pot(3, 2)} × ${pot(3, 4)} = ${pot(3, 8)}`), m(`(3 + 4)<sup>2</sup> = ${pot(3, 2)} + ${pot(4, 2)}`)], err: { 1: 'Los factores se juntan: son 2 y 4 más, en total 6.', 2: `${m('(3 + 4)<sup>2</sup> = 49')}, pero ${m('9 + 16 = 25')}.` } },
    ...conMat([
    { t: 'factores', q: '¿Cuál es la descomposición de 50 en factores primos?', ok: 0, ops: ['2 × 5 × 5', '5 × 10', '1 × 2 × 25'], err: { 1: 'El 10 todavía se puede partir.', 2: 'El 25 se puede partir, y el 1 no es primo.' } },
    { t: 'factores', q: 'Descomponés un número por dos caminos distintos. ¿Qué pasa?', ok: 2, ops: ['Cambian los factores primos', 'Cambia el resultado', 'Llegás a los mismos factores primos'], err: { 0: 'Cambia el orden en que aparecen, no cuáles son.', 1: 'El producto es siempre el mismo número.' } },
    { t: 'raices', q: '¿Cuánto da {√(4 × 81)}?', ok: 1, ops: ['11', '18', '162'], err: { 0: 'Sumaste las raíces. Se multiplican.', 2: 'Falta la raíz de 81.' } },
    { t: 'raices', q: '¿Cuánto da {√(100 − 64)}?', ok: 0, ops: ['6', '2', '36'], err: { 1: 'En una resta la raíz no se reparte. Primero, la cuenta de adentro.', 2: 'Falta la raíz.' } }
    ])
  ],

  examen: [
    {
      temas: ['divisores'], q: ['', ['Sin dividir, decidí si 4.572 es divisible por 2, por 3, por 5 y por 10. Decí qué miraste en cada caso.', '¿Por qué para el 5 alcanza con mirar la última cifra?']],
      res: [`<b>a)</b> Por 2, sí: termina en 2. Por 3, sí: ${m('4 + 5 + 7 + 2 = 18')}, que es múltiplo de 3. Por 5 y por 10, no: no termina en 0 ni en 5.`, `<b>b)</b> ${m('4.572 = 10 × 457 + 2')}. Cada decena se reparte en dos grupos de 5, así que las 457 decenas no dejan resto. Solo pueden sobrar las unidades.`],
      si: 'En b usa que cada decena se reparte justo de a 5.', no: 'En b, repetir la regla: "porque tiene que terminar en 0 o en 5".'
    },
    {
      temas: ['primos'], q: ['Hay 36 baldosas cuadradas para armar un rectángulo, usándolas todas.', ['Escribí todos los rectángulos posibles, sin repetir los girados.', '¿Cómo sabés que no te falta ninguno?', '¿Qué pasaría con 37 baldosas?']],
      res: [`<b>a)</b> ${['1 × 36', '2 × 18', '3 × 12', '4 × 9', '6 × 6'].map(m).join(', ')}.`, `<b>b)</b> Probé en orden 1, 2, 3, 4, 5 y 6. Con 5 no se puede. Desde ${m('7 × 7 = 49')} me paso de 36.`, `<b>c)</b> Solo se puede ${m('1 × 37')}: 37 es primo.`],
      si: 'En b explica cuándo se puede dejar de probar.', no: 'En b, "probé muchos y no encontré más".'
    },
    {
      temas: ['propiedades'], q: ['', [`Calculá ${m('25 × 17 × 4')} y ${m('36 × 99')} sin la cuenta vertical. Mostrá qué propiedad usaste.`, `Alguien escribió ${m('8 × (10 + 3) = 8 × 10 + 3')}. Explicá qué olvidó.`]],
      res: [`<b>a)</b> ${m('(25 × 4) × 17 = 1.700')}: cambié el orden y agrupé. ${m('36 × (100 − 1) = 3.600 − 36 = 3.564')}: distribuí.`, `<b>b)</b> Olvidó multiplicar el 3 por 8: ${m('8 × 10 + 8 × 3 = 104')}, y no 83.`],
      si: 'Se ve qué se juntó o qué se separó en cada cuenta.', no: 'Dar los resultados correctos sin mostrar cómo.'
    },
    {
      temas: ['orden', 'potencias'], q: ['', [`Calculá ${m(`50 − 2 × ${pot(3, 2)} + 6`)}. Indicá en qué orden hiciste las cuentas.`, `Poné paréntesis en ${m('4 + 6 × 3')} para que dé 30.`]],
      res: [`<b>a)</b> Primero la potencia, ${m(`${pot(3, 2)} = 9`)}. Después ${m('2 × 9 = 18')}. Al final, ${m('50 − 18 + 6 = 32 + 6 = 38')}.`, `<b>b)</b> ${m('(4 + 6) × 3 = 30')}.`],
      si: 'Dice por qué la resta va antes que la suma: tienen la misma prioridad y está primero.', no: 'Llegar a 26: es sumar 18 + 6 antes de restar. O a 20, que sale de elevar 2 × 3 = 6 al cuadrado.'
    },
    {
      temas: ['potencias'], q: ['', [`Escribí como una sola potencia: ${m(`${pot(5, 3)} × ${pot(5, 2)}`)} y ${m(`${pot(7, 9)} ÷ ${pot(7, 4)}`)}. Explicalo contando factores.`, `¿Entre qué naturales seguidos está ${m(raiz(90))}? Justificá.`]],
      res: [`<b>a)</b> ${m(pot(5, 5))}: hay 3 factores y después 2 más. ${m(pot(7, 5))}: de 9 factores se cancelan 4.`, `<b>b)</b> Entre 9 y 10: ${m(`${pot(9, 2)} = 81`)} queda corto y ${m(`${pot(10, 2)} = 100`)} se pasa.`],
      si: 'Habla de factores y no solo de exponentes.', no: `Escribir ${m(pot(25, 5))}: la base no cambia, porque los factores siguen siendo 5.`
    },
    {
      temas: ['propiedades', 'potencias'], q: [`Alguien asegura que ${m('(5 + 2)<sup>2</sup>')} es ${m(`${pot(5, 2)} + ${pot(2, 2)}`)}. Mostrá que no es así. Después, usá la distributiva para encontrar qué falta.`],
      res: [`${m('(5 + 2)<sup>2</sup> = 49')} y ${m('25 + 4 = 29')}: no coinciden.`, pasos([['(5 + 2) × (5 + 2)', 'Es el producto de dos factores iguales.'], ['5 × 5 + 5 × 2 + 2 × 5 + 2 × 2', 'Distribuimos.'], ['25 + 10 + 10 + 4 = 49', 'Faltaban los dos productos 5 × 2.']])],
      si: 'Encuentra los dos productos 5 × 2 que faltan.', no: 'Mostrar que no da lo mismo y no explicar de dónde sale la diferencia.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[2].resumen = {
  divisores: [
    ['Múltiplo y divisor', 'Son dos maneras de mirar la misma multiplicación.', '{42 = 6 × 7}. Entonces 42 es múltiplo de 6, y 6 es divisor de 42. Con el 7 pasa lo mismo.', 'Si {n = d × k}, {n} es múltiplo de {d} y {d} es divisor de {n}.', ''],
    ['Se puede dividir por 2, por 5 o por 10', 'Alcanza con mirar la última cifra.<br>Por 2: termina en 0, 2, 4, 6 u 8.<br>Por 5: termina en 0 o en 5.<br>Por 10: termina en 0.', '1.250 se puede dividir por los tres.', '', '"Se puede dividir" quiere decir que no sobra nada.'],
    ['Se puede dividir por 3', 'Sumá las cifras. Si esa suma está en la tabla del 3, el número también es múltiplo de 3.', '4.572: {4 + 5 + 7 + 2 = 18}, y {18 = 3 × 6}. Sí se puede.', '', 'Para el 3 no sirve mirar la última cifra.']
  ],
  primos: [
    ['Número primo', 'Tiene exactamente dos divisores: el 1 y él mismo.', 'El 7: solo {1 × 7}.', '', 'El 1 no es primo, porque tiene un solo divisor.'],
    ['Número compuesto', 'Tiene más de dos divisores.', 'El 9: se divide por 1, por 3 y por 9.', '', ''],
    ['Encontrar todos los divisores', 'Vienen de a dos. Probá con 1, 2, 3... y anotá los dos números de cada multiplicación.', 'Para 24: {1 × 24}, {2 × 12}, {3 × 8} y {4 × 6}. En el 5 podés parar, porque {5 × 5 = 25} ya se pasa de 24.', 'Los divisores de {n} aparecen todos probando con {d} mientras {d × d ≤ n}.', '']
  ],
  propiedades: [
    ['Cambiar el orden', 'Al sumar o al multiplicar, podés cambiar el orden y da lo mismo.', '{4 × 9 = 9 × 4}', '{a + b = b + a}<br>{a × b = b × a}', 'En la resta y en la división, el orden importa. Se llama propiedad conmutativa.'],
    ['Agrupar como convenga', 'Si son todas sumas o todas multiplicaciones, podés empezar por la cuenta más fácil.', '{9 × 4 × 25}: primero {4 × 25 = 100} y después {9 × 100 = 900}.', '{(a + b) + c = a + (b + c)}<br>{(a × b) × c = a × (b × c)}', 'Se llama propiedad asociativa.'],
    ['Multiplicar una suma', 'El número de afuera multiplica a cada parte del paréntesis.', '{4 × (6 + 2) = 4 × 6 + 4 × 2 = 24 + 8 = 32}', '{a × (b + c) = a × b + a × c}<br>{a × (b − c) = a × b − a × c}', 'Multiplica a los dos, no solo al primero. Se llama propiedad distributiva.'],
    ['El 0 y el 1', 'Sumar 0 no cambia nada. Multiplicar por 1 tampoco. Multiplicar por 0 da siempre 0.', '{8 + 0 = 8}, {8 × 1 = 8} y {8 × 0 = 0}', '{a + 0 = a}<br>{a × 1 = a}<br>{a × 0 = 0}', '']
  ],
  orden: [
    ['Qué se hace primero', '1.° Lo que está entre paréntesis.<br>2.° Potencias y raíces.<br>3.° Multiplicaciones y divisiones.<br>4.° Sumas y restas.', '{8 + 3 × 4}: primero {3 × 4 = 12} y después {8 + 12 = 20}.', '', 'Si quedan solo sumas y restas, o solo multiplicaciones y divisiones, se resuelve de izquierda a derecha.']
  ],
  potencias: [
    ['Qué es una potencia', 'Es multiplicar un número por sí mismo varias veces. El número chiquito, el exponente, dice cuántas veces aparece.', '{2^4 = 2 × 2 × 2 × 2 = 16}', '{a^n = a × a × … × a}, con {n} veces {a}', '{2^4} no es {2 × 4}.'],
    ['Multiplicar con la misma base', 'Se juntan los factores: los exponentes se suman.', '{2^3 × 2^4}: 3 veces 2 y 4 veces 2 son 7 veces 2. Da {2^7}.', '{a^m × a^n = a^{m + n}}', 'La base tiene que ser la misma.'],
    ['Dividir con la misma base', 'Se sacan factores: los exponentes se restan.', '{2^5 ÷ 2^3}: de 5 veces 2, sacás 3. Quedan 2: {2^2}.', '{a^m ÷ a^n = a^{m − n}}', 'La base no puede ser 0 y {m} tiene que ser mayor o igual que {n}.'],
    ['Potencia de una potencia', 'Son grupos iguales de factores: los exponentes se multiplican.', '{(2^3)^2} son 2 grupos de 3 factores. Da {2^6}.', '{(a^m)^n = a^{m × n}}', ''],
    ['Potencia de una multiplicación', 'El exponente vale para cada número del paréntesis.', '{(2 × 5)^3 = 2^3 × 5^3}', '{(a × b)^n = a^n × b^n}', 'Con una suma no pasa: mirá la que sigue.'],
    ['Cuadrado de una suma', 'No alcanza con elevar cada número: también hay que sumar dos veces la multiplicación entre los dos.', '{(3 + 2)^2 = 5^2 = 25}. Si solo sumás {9 + 4}, da 13. Faltan {2 × 3 × 2 = 12}.', '{(a + b)^2 = a^2 + 2 × a × b + b^2}', ''],
    ['Exponente 0', 'Cualquier número que no sea 0, elevado a la 0, da 1.', '{2^3 ÷ 2^3} es 1, porque dividís un número por sí mismo. Y restando exponentes es {2^0}.', '{a^0 = 1}', ''],
    ['Raíz cuadrada', 'Es buscar qué número, multiplicado por sí mismo, da el que tenés.', '{√(144) = 12}, porque {12 × 12 = 144}.', '{√(a) = b} cuando {b^2 = a}, con {b} mayor o igual que 0', 'No es la mitad.']
  ],
  factores: [
    ['Partir hasta los primos', 'Escribí el número como producto y volvé a partir cada factor que no sea primo.', '90 = 9 × 10 = 3 × 3 × 2 × 5.', '', 'Por cualquier camino se llega a los mismos factores primos.']
  ],
  raices: [
    ['Repartir la raíz', 'En un producto o en una división, podés sacar la raíz de cada número.', '{√(9 × 49) = 3 × 7 = 21} y {√(100 ÷ 25) = 10 ÷ 5 = 2}.', '{√(a × b) = √(a) × √(b)}<br>{√(a ÷ b) = √(a) ÷ √(b)}, con {b} distinto de 0.', 'En una suma no: {√(36 + 64) = 10}, no 14.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[2].figs = { primos: 2, propiedades: 2, factores: 0 };
