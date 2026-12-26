// Capítulo 5
CAPS[5] = (() => {
const propia = (dmax = 9, dmin = 3) => { let a, b; do { b = azar(dmin, dmax); a = azar(1, b - 1); } while (mcd(a, b) !== 1); return [a, b]; };
const sf = (a, b) => F(a, b);
const red = (a, b) => { const g = mcd(a, b); return [a / g, b / g]; };
const igualS = (a, b) => mcd(a, b) > 1 ? ` = ${simple(a, b)}` : '';
const rep = (a, k) => Array(k).fill(a).join(' × ');
return {
  num: 5, titulo: 'Números racionales: fracciones, decimales y porcentajes', corto: 'fracciones y decimales',
  mapa: [['equivalentes', 'multiplicar'], ['sumar', 'dividir'], ['decimales', 'potencias'], ['exacto']],
  previo: 'Este capítulo usa los <a href="#3/comunes">múltiplos comunes</a> (capítulo 3) y el <a href="#1/valor">valor de cada cifra</a> (capítulo 1).',
  pregunta: '¿por qué dos tercios no tiene una escritura decimal exacta?',

  temas: [
    {
      id: 'equivalentes', t: 'Fracciones y equivalentes', sec: 'Secciones 1 y 3', pag: '72, 73 y 75 a 77', antes: [],
      meta: 'Leer una fracción como reparto y como medida, y escribir el mismo número de otras maneras.',
      esencial: [
        [`El denominador dice en cuántas partes iguales se parte la unidad; el numerador, cuántas tomamos.`, ''],
        [`${fr(3, 4)} también es ${m('3 ÷ 4')}.`, 'Si repartimos 3 barras entre 4 personas, a cada una le tocan tres cuartos de barra.'],
        ['Si multiplicás arriba y abajo por el mismo número, la fracción no cambia de valor.', `${m(`${fr(3, 5)} = ${fr(6, 10)} = ${fr(9, 15)}`)}: hay más partes, pero más chicas.`],
        ['Simplificar es el camino inverso.', `Dividimos arriba y abajo por el mismo número: ${m(`${fr(6, 9)} = ${fr(2, 3)}`)}.`]
      ],
      fig: () => barras([[5, 3, [3, 5]], [10, 6, [6, 10]], [15, 9, [9, 15]]], 'Tres quintos, seis décimos y nueve quinceavos ocupan lo mismo'),
      ejemplo: {
        t: `Simplificar ${fr(18, 24)} hasta que no se pueda más`,
        pasos: [
          [`${fr(18, 24)} = ${fr(9, 12)}`, 'Los dos son pares: dividimos por 2.'],
          [`${fr(9, 12)} = ${fr(3, 4)}`, 'Los dos son múltiplos de 3: dividimos por 3.'],
          [fr(3, 4), '3 y 4 no comparten divisores mayores que 1. Terminamos.']
        ],
        fin: 'También se puede hacer de una vez, dividiendo por 6, que es el máximo común divisor de 18 y 24.'
      },
      cuidado: `Sumar el mismo número arriba y abajo sí cambia el valor. ${fr(1, 2)} no es igual a ${fr(2, 3)}, aunque hayas sumado 1 en los dos lugares.`,
      videos: [['fracciones-equivalentes', 'El mismo número']],
      ej: [
        {
          tipo: 'num', ini: [4, 7, 6], rnd: () => { const [a, b] = propia(); return [a, b, azar(2, 7)]; },
          make: (a, b, k) => ({
            q: `¿Qué numerador falta? ${m(`${fr(a, b)} = ${fr('<span class="hueco">?</span>', b * k)}`)}`, r: a * k,
            pistas: [`¿Por cuánto se multiplicó ${b} para llegar a ${b * k}?`, `Se multiplicó por ${k}. Hacé lo mismo arriba.`],
            err: [[a + b * k - b, `Sumaste lo mismo arriba y abajo. Hay que multiplicar por el mismo número.`], [a, `Con el mismo numerador y partes más chicas, la cantidad es menor.`]],
            por: `Arriba y abajo multiplicamos por ${k}: ${m(`${a} × ${k} = ${a * k}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12, 18], rnd: () => { const [a, b] = propia(8, 2), k = azar(2, 9); return [a * k, b * k]; },
          make: (a, b) => { const [c, d] = red(a, b); return {
            q: `Simplificá ${m(fr(a, b))} hasta que no se pueda más.`, r: F(c, d, true),
            pistas: [`Buscá un número que divida a ${a} y a ${b}.`, `¿Los dos son pares? ¿Los dos son múltiplos de 3 o de 5?`],
            err: [[F(b - a, b), 'Eso es lo que falta para completar la unidad.'], [F(d, c), 'Diste vuelta la fracción.']],
            por: `Dividimos arriba y abajo por ${a / c}: ${m(`${fr(a, b)} = ${fr(c, d)}`)}.`
          }; }
        },
        {
          tipo: 'num', ini: [7, 3], rnd: () => { let a, b; do { b = azar(2, 8); a = azar(b + 1, 15); } while (mcd(a, b) !== 1); return [a, b]; },
          make: (a, b) => ({
            q: `Se reparten ${a} barras iguales entre ${b} personas, sin que sobre nada. ¿Qué fracción de barra recibe cada una?`, r: F(a, b),
            pistas: [`Partí cada barra en ${b} partes iguales. ¿Cuántas partes recibe cada persona?`, `Recibe una parte de cada barra: son ${a} partes.`],
            err: [[F(b, a), 'Así repartís las personas entre las barras.'], [F(1, b), `Esa es la parte que recibe de una sola barra, y hay ${a}.`]],
            por: `${m(`${a} ÷ ${b} = ${fr(a, b)}`)}. Son ${Math.floor(a / b)} ${a / b < 2 ? 'barra entera' : 'barras enteras'} y ${fr(a % b, b)} de otra.`
          })
        },
        {
          tipo: 'op', ini: [6, 8], rnd: () => { const [a, b] = propia(7, 3), k = azar(2, 4); return [a * k, b * k]; },
          make: (a, b) => { const [c, d] = red(a, b); return {
            q: `¿Cuál es equivalente a ${m(fr(a, b))}?`, ok: 2, ops: [fr(a + 1, b + 1), fr(a, 2 * b), fr(c * 5, d * 5)],
            pistas: ['Simplificá primero.', `${m(`${fr(a, b)} = ${fr(c, d)}`)}. Ahora buscá otra que se simplifique igual.`],
            err: [[0, 'Sumar 1 arriba y abajo cambia el valor.'], [1, 'Si se duplica solo el denominador, las partes son la mitad de grandes.']],
            por: `${m(`${fr(a, b)} = ${fr(c, d)} = ${fr(c * 5, d * 5)}`)}.`
          }; }
        },
        {
          tipo: 'txt', q: `Explicá con un dibujo de barras por qué ${m(`${fr(2, 3)} = ${fr(4, 6)}`)}.`,
          modelo: 'Dibujo una barra partida en 3 partes iguales y pinto 2. Si parto cada tercio en 2, la barra queda en 6 partes iguales y lo pintado son 4 de esas partes. No pinté ni borré nada: es la misma cantidad.',
          mirar: ['La barra es la misma en los dos casos.', 'Cada tercio se parte en dos.', 'Dice que lo pintado no cambia.']
        }
      ]
    },
    {
      id: 'multiplicar', t: 'Multiplicar fracciones', sec: 'Sección 2', pag: '73 y 74', antes: [],
      meta: 'Tomar una parte de otra y anticipar si el resultado es mayor o menor.',
      esencial: [
        ['Multiplicar es tomar una parte de otra.', `${m(`${fr(2, 5)} × ${fr(3, 4)}`)} es dos quintos de tres cuartos.`],
        ['Se multiplica numerador con numerador y denominador con denominador.', m(`${fr(2, 5)} × ${fr(3, 4)} = ${fr(6, 20)}`)],
        ['Los denominadores se multiplican porque cada parte se vuelve a partir.', 'Si parto cada cuarto en 5, la unidad queda en 20 partes.'],
        ['Multiplicar por un número menor que 1 achica.', `La mitad de 12 es 6: ${m(`${fr(1, 2)} × 12 = 6`)}.`]
      ],
      fig: () => cuadricula(5, 4, { gris: (i, j) => i < 2 && j < 3, izq: '', abajo: '6 de 20 partes', lado: 26, rot: 'Unidad partida en 4 columnas y 5 filas: 6 de 20 partes' }),
      ejemplo: {
        t: `¿Cuánto es ${fr(2, 3)} de ${fr(3, 8)} de una pizza?`,
        pasos: [
          [`${fr(2, 3)} × ${fr(3, 8)}`, '"De" se escribe como una multiplicación.'],
          [`= ${fr('2 × 3', '3 × 8')} = ${fr(6, 24)}`, 'Numeradores entre sí y denominadores entre sí.'],
          [`= ${fr(1, 4)}`, 'Simplificamos por 6.']
        ],
        fin: `Es menos que ${fr(3, 8)}: tomamos solo una parte de esa cantidad.`
      },
      cuidado: 'Para multiplicar no hace falta tener el mismo denominador. Eso es para sumar y restar.',
      videos: [['fraccion-de-fraccion', 'Dos quintos de tres cuartos']],
      ej: [
        {
          tipo: 'num', ini: [2, 3, 4, 5], rnd: () => [...propia(7, 2), ...propia(9, 3)],
          make: (a, b, c, d) => ({
            q: m(`${fr(a, b)} × ${fr(c, d)}`), r: F(a * c, b * d),
            pistas: ['Numerador con numerador, denominador con denominador.', `Abajo queda ${m(`${b} × ${d} = ${b * d}`)}.`],
            err: [[F(a * d, b * c), 'Multiplicaste en cruz. Eso corresponde a la división.'], [F(a + c, b + d), 'Sumaste. Acá tomamos una parte de otra.'], [F(a * c, b + d), 'Los denominadores también se multiplican.']],
            por: `${m(`${fr(a, b)} × ${fr(c, d)} = ${fr(a * c, b * d)}${igualS(a * c, b * d)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 4, 20], rnd: () => { const [a, b] = propia(8, 3); return [a, b, b * azar(3, 9)]; },
          make: (a, b, c) => ({
            q: `¿Cuánto es ${m(fr(a, b))} de ${c}?`, r: a * c / b,
            pistas: [`¿Cuánto es ${fr(1, b)} de ${c}?`, `Cada parte es ${m(`${c} ÷ ${b} = ${c / b}`)}. Tomamos ${a}.`],
            err: [[c / b, `Eso es ${m(fr(1, b))} de ${c}.`], [c - c / b, `Quitaste una parte. Hay que tomar ${a}.`], [a * c, `Falta dividir por ${b}.`]],
            por: `${m(`${a} × ${c / b} = ${a * c / b}`)}.`
          })
        },
        {
          tipo: 'op', ini: [5, 6], rnd: () => propia(9, 4),
          make: (a, b) => ({
            q: `Sin calcular: ¿cómo es ${m(`${fr(a, b)} × ${fr(7, 9)}`)} comparado con ${m(fr(7, 9))}?`, ok: 0, ops: ['Menor', 'Mayor', 'Igual'],
            pistas: [`¿Estás tomando toda la cantidad o solo una parte?`, `${m(fr(a, b))} es menor que 1.`],
            err: [[1, 'Multiplicar agranda solo si el factor es mayor que 1.'], [2, 'Sería igual si el factor fuera 1.']],
            por: `Tomamos ${a} de las ${b} partes: menos que el total.`
          })
        },
        {
          tipo: 'num', ini: [3, 4, 2, 5], rnd: () => [...propia(6, 3), ...propia(7, 3)],
          make: (a, b, c, d) => ({
            q: `Un terreno tiene ${m(fr(a, b))} de su superficie sembrada. De lo sembrado, ${m(fr(c, d))} es lechuga. ¿Qué parte del terreno es lechuga?`, r: F(a * c, b * d),
            pistas: ['¿La lechuga es una parte de todo el terreno o una parte de lo sembrado?', `Buscás ${m(fr(c, d))} de ${m(fr(a, b))}.`],
            err: [[F(a * d + c * b, b * d), 'Sumaste. La lechuga está adentro de lo sembrado.'], [F(c, d), `Eso es la parte de lo sembrado, no del terreno.`]],
            por: `${m(`${fr(c, d)} × ${fr(a, b)} = ${fr(a * c, b * d)}${igualS(a * c, b * d)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${m(`${fr(1, 3)} × ${fr(1, 4)}`)} es ${m(fr(1, 12))}? Explicalo con un dibujo, sin decir solo "se multiplican los de abajo".`,
          modelo: 'Dibujo un rectángulo y lo parto en 4 columnas: cada una es un cuarto. Para tomar un tercio de un cuarto, parto en 3 filas. Ahora la unidad tiene 12 partes iguales y un tercio de una columna es una sola de esas partes: un doceavo.',
          mirar: ['Parte primero en cuartos y después en tres.', 'Cuenta en cuántas partes quedó toda la unidad.']
        }
      ]
    },
    {
      id: 'sumar', t: 'Sumar y restar fracciones', sec: 'Sección 4', pag: '77 a 79', antes: ['equivalentes'],
      meta: 'Buscar un denominador común para poder contar partes del mismo tamaño.',
      esencial: [
        ['Con el mismo denominador, se suman los numeradores.', `${m(`${fr(3, 8)} + ${fr(2, 8)} = ${fr(5, 8)}`)}: tres octavos y dos octavos son cinco octavos.`],
        ['Con distinto denominador, primero hay que igualarlos.', 'No podemos contar juntos tercios y cuartos: son partes de distinto tamaño. El libro lo llama "denominador objetivo".'],
        ['Sirve cualquier múltiplo común.', 'El mínimo común múltiplo da números más chicos.']
      ],
      fig: () => barras([[12, 8, [2, 3]], [12, 3, [1, 4]], [12, 11, [11, 12]]], 'Dos tercios son 8 doceavos, un cuarto son 3 doceavos; juntos, 11 doceavos'),
      ejemplo: {
        t: `Calcular ${fr(5, 6)} − ${fr(1, 4)}`,
        pasos: [
          ['mcm (6; 4) = 12', 'Llevamos las dos a doceavos.'],
          [`${fr(5, 6)} = ${fr(10, 12)}`, 'Multiplicamos arriba y abajo por 2.'],
          [`${fr(1, 4)} = ${fr(3, 12)}`, 'Multiplicamos arriba y abajo por 3.'],
          [`${fr(10, 12)} − ${fr(3, 12)} = ${fr(7, 12)}`, 'Son partes del mismo tamaño: restamos los numeradores.']
        ]
      },
      cuidado: `Los denominadores no se suman. ${m(`${fr(1, 2)} + ${fr(1, 3)}`)} no es ${fr(2, 5)}: eso es menos que ${fr(1, 2)}, y habíamos agregado algo.`,
      videos: [['sumar-fracciones', 'Sumar fracciones']],
      ej: [
        {
          tipo: 'num', ini: [2, 9, 5], rnd: () => { const b = azar(5, 12), a = azar(1, b - 3); return [a, b, azar(1, b - a - 1)]; },
          make: (a, b, c) => ({
            q: m(`${fr(a, b)} + ${fr(c, b)}`), r: F(a + c, b),
            pistas: ['Las partes tienen el mismo tamaño. ¿Cuántas son en total?', `El tamaño de las partes no cambia: sigue siendo ${m(fr(1, b))}.`],
            err: [[F(a + c, 2 * b), 'Sumaste los denominadores. El denominador dice el tamaño de las partes y no cambia.']],
            por: `${a} partes y ${c} partes son ${a + c} partes: ${m(`${fr(a + c, b)}${igualS(a + c, b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [1, 6, 3, 8], rnd: () => { let l; do l = [...propia(8, 2), ...propia(9, 3)]; while (l[1] === l[3] || mcm(l[1], l[3]) > 60); return l; },
          make: (a, b, c, d) => { const k = mcm(b, d); return {
            q: m(`${fr(a, b)} + ${fr(c, d)}`), r: F(a * k / b + c * k / d, k),
            pistas: [`Buscá un número que sea múltiplo de ${b} y de ${d}.`, `Sirve ${k}. ¿Cuántos ${k === 12 ? 'doceavos' : 'de esas partes'} son ${fr(a, b)}?`.replace('¿Cuántos de', '¿Cuántas de')],
            err: [[F(a + c, b + d), 'Sumaste numeradores y denominadores. Primero hay que llegar a partes del mismo tamaño.'], [F(a + c, k), 'Cambiaste los denominadores, pero no los numeradores.'], [F(a * c, b * d), 'Multiplicaste.']],
            por: pasos([[`${fr(a, b)} = ${fr(a * k / b, k)}`, `Multiplicamos arriba y abajo por ${k / b}.`], [`${fr(c, d)} = ${fr(c * k / d, k)}`, `Multiplicamos arriba y abajo por ${k / d}.`], [`${fr(a * k / b + c * k / d, k)}${igualS(a * k / b + c * k / d, k)}`, 'Sumamos los numeradores.']])
          }; }
        },
        {
          tipo: 'num', ini: [3, 4, 1, 3], rnd: () => { let l; do l = [...propia(9, 2), ...propia(8, 2)]; while (l[1] === l[3] || l[0] * l[3] <= l[2] * l[1]); return l; },
          make: (a, b, c, d) => { const k = mcm(b, d); return {
            q: m(`${fr(a, b)} − ${fr(c, d)}`), r: F(a * k / b - c * k / d, k),
            pistas: ['Igual que en la suma: primero, partes del mismo tamaño.', `Llevá las dos a denominador ${k}.`],
            err: [...(b > d && a > c ? [[F(a - c, b - d), 'Restaste numeradores y denominadores por separado.']] : []), [F(Math.abs(a - c), k), 'Cambiaste los denominadores, pero no los numeradores.'], [F(a * k / b + c * k / d, k), 'Sumaste.']],
            por: `${m(`${fr(a * k / b, k)} − ${fr(c * k / d, k)} = ${fr(a * k / b - c * k / d, k)}${igualS(a * k / b - c * k / d, k)}`)}.`
          }; }
        },
        {
          tipo: 'num', ini: [2, 5, 1, 4], rnd: () => { let l; do l = [...propia(6, 3), ...propia(6, 3)]; while (l[1] === l[3] || l[0] / l[1] + l[2] / l[3] >= 1); return l; },
          make: (a, b, c, d) => { const k = mcm(b, d), s = a * k / b + c * k / d; return {
            q: `De un viaje se hizo ${m(fr(a, b))} a la mañana y ${m(fr(c, d))} a la tarde. ¿Qué parte falta?`, r: F(k - s, k),
            pistas: ['Primero calculá qué parte se hizo en total.', `Se hizo ${m(fr(s, k))}. El viaje completo es ${m(fr(k, k))}.`],
            err: [[F(s, k), 'Esa es la parte que ya se hizo.'], [F(a + c, b + d), 'Sumaste numeradores y denominadores. Además, esa sería la parte hecha.']],
            por: `Se hizo ${m(`${fr(a, b)} + ${fr(c, d)} = ${fr(s, k)}`)}. Falta ${m(`${fr(k, k)} − ${fr(s, k)} = ${fr(k - s, k)}${igualS(k - s, k)}`)}.`
          }; }
        },
        {
          tipo: 'txt', q: `Alguien escribió ${m(`${fr(1, 2)} + ${fr(1, 3)} = ${fr(2, 5)}`)}. Mostrale que no puede ser, sin hacer la suma.`,
          modelo: 'Dos quintos es menos que un medio, porque la mitad de 5 es 2 y medio. Pero a un medio le agregamos un tercio, así que tiene que dar más que un medio. La suma se hace con sextos: 3 sextos y 2 sextos son 5 sextos.',
          mirar: ['Compara 2/5 con 1/2.', 'Dice que al agregar algo tiene que dar más.']
        }
      ]
    },
    {
      id: 'dividir', t: 'Dividir fracciones', sec: 'Sección 7', pag: '83 a 86', antes: ['multiplicar'],
      meta: 'Entender la división como "cuántas veces entra" y saber por qué se multiplica por el inverso.',
      esencial: [
        ['Dividir es preguntar cuántas veces entra.', `${m(`${fr(2, 3)} ÷ ${fr(1, 6)} = 4`)}: en dos tercios entran cuatro sextos.`],
        ['El inverso de una fracción es la fracción dada vuelta.', `Multiplicadas dan 1: ${m(`${fr(2, 3)} × ${fr(3, 2)} = 1`)}.`],
        ['Dividir por una fracción es multiplicar por su inverso.', m(`${fr(5, 2)} ÷ ${fr(2, 3)} = ${fr(5, 2)} × ${fr(3, 2)} = ${fr(15, 4)}`)],
        ['Si el divisor es menor que 1, el cociente es mayor que el dividendo.', 'Vasos más chicos: se llenan más.']
      ],
      fig: () => { let s = ''; for (let i = 0; i <= 6; i++) s += L(20 + i * 48, 42, 20 + i * 48, 50); s += `<line x1="20" y1="46" x2="322" y2="46" ${PUNTA}/>`; for (let i = 0; i < 4; i++) s += `<path class="nada gr" d="M${20 + i * 48} 42Q${44 + i * 48} 8 ${66 + i * 48} 38" ${PUNTA}/>` + T(44 + i * 48, 16, i + 1, 'f'); s += T(20, 66, 0) + frs(20 + 48, 66, 1, 6) + frs(20 + 4 * 48, 66, 2, 3) + T(20 + 6 * 48, 66, 1); return svg(340, 92, s, 'De 0 a dos tercios entran cuatro saltos de un sexto'); },
      ejemplo: {
        t: `Hay ${fr(3, 4)} litro de jugo. ¿Cuántos vasos de ${fr(1, 8)} litro se llenan?`,
        pasos: [
          [`${fr(3, 4)} ÷ ${fr(1, 8)}`, 'Cuántas veces entra un octavo en tres cuartos.'],
          [`${fr(6, 8)} ÷ ${fr(1, 8)} = 6`, 'En octavos se ve directo: hay 6.'],
          [`${fr(3, 4)} × ${fr(8, 1)} = ${fr(24, 4)} = 6`, 'Multiplicando por el inverso da lo mismo.'],
          [`6 × ${fr(1, 8)} = ${fr(6, 8)} = ${fr(3, 4)}`, 'Comprobamos con un producto.']
        ]
      },
      cuidado: 'Se da vuelta solo la segunda fracción, el divisor. Si das vuelta la primera, el resultado queda al revés.',
      videos: [['dividir-fracciones', '¿Cuántos vasos se llenan?'], ['inverso-y-division', '¿Por qué dar vuelta y multiplicar?']],
      ej: [
        {
          tipo: 'num', ini: [3, 4], rnd: () => [azar(2, 9), azar(2, 8)],
          make: (a, b) => ({
            q: `¿Cuántos vasos de ${m(fr(1, b))} litro se llenan con ${a} litros?`, r: a * b,
            pistas: [`¿Cuántos vasos salen de un solo litro?`, `De 1 litro salen ${b}. Hay ${a} litros.`],
            err: [[a / b, 'Si los vasos son de menos de un litro, tienen que ser más vasos que litros.']].filter(z => Number.isInteger(z[0])),
            por: `${m(`${a} ÷ ${fr(1, b)} = ${a} × ${b} = ${a * b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 3, 5, 7], rnd: () => { let l; do l = [...propia(7, 2), ...propia(9, 3)]; while (l[0] === l[2] && l[1] === l[3]); return l; },
          make: (a, b, c, d) => ({
            q: m(`${fr(a, b)} ÷ ${fr(c, d)}`), r: F(a * d, b * c),
            pistas: [`¿Cuál es el inverso de ${m(fr(c, d))}?`, `Queda ${m(`${fr(a, b)} × ${fr(d, c)}`)}.`],
            err: [[F(a * c, b * d), 'Multiplicaste sin dar vuelta el divisor.'], [F(b * c, a * d), 'Diste vuelta la primera fracción. Se da vuelta el divisor.']],
            por: `${m(`${fr(a, b)} × ${fr(d, c)} = ${fr(a * d, b * c)}${igualS(a * d, b * c)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 5], rnd: () => propia(9, 3),
          make: (a, b) => ({
            q: `¿Por qué número hay que multiplicar ${m(fr(a, b))} para que dé 1?`, ok: 1, ops: [fr(b - a, b), a === 1 ? n(b) : fr(b, a), fr(a, b)],
            pistas: ['Arriba y abajo tiene que quedar el mismo número.', 'Pensá en la fracción dada vuelta.'],
            err: [[0, 'Ese número hay que sumarlo para llegar a 1.'], [2, `${m(`${fr(a, b)} × ${fr(a, b)} = ${fr(a * a, b * b)}`)}.`]],
            por: `${m(`${fr(a, b)} × ${fr(b, a)} = ${fr(a * b, a * b)} = 1`)}. Es el inverso.`
          })
        },
        {
          tipo: 'num', ini: [3, 4, 6], rnd: () => { const [a, b] = propia(5, 2); return [a, b, a * azar(2, 6)]; },
          make: (a, b, c) => ({
            q: `Para una torta hacen falta ${m(fr(a, b))} kg de harina. ¿Cuántas tortas se pueden hacer con ${c} kg?`, r: c * b / a,
            pistas: [`¿Cuántas veces entra ${m(fr(a, b))} en ${c}?`, `${m(`${c} ÷ ${fr(a, b)} = ${c} × ${fr(b, a)}`)}.`],
            err: [[c * a / b, 'Multiplicaste. Como cada torta lleva menos de 1 kg, tienen que salir más tortas que kilos.']],
            por: `${m(`${c} × ${fr(b, a)} = ${fr(c * b, a)} = ${c * b / a}`)}. Comprobación: ${m(`${c * b / a} × ${fr(a, b)} = ${c}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Sin calcular: ¿${m(`5 ÷ ${fr(1, 3)}`)} es mayor o menor que 5? Explicá cómo te diste cuenta.`,
          modelo: 'Es mayor. Pregunta cuántas veces entra un tercio en 5. En cada unidad ya entran 3, así que en 5 entran 15.',
          mirar: ['Usa la idea de cuántas veces entra.', 'No dice que "dividir siempre achica".']
        }
      ]
    },
    {
      id: 'decimales', t: 'Decimales y porcentaje', sec: 'Secciones 5 y 6', pag: '80 a 83', antes: ['sumar'],
      meta: 'Leer los lugares después de la coma, ordenar y operar con decimales.',
      esencial: [
        ['Después de la coma vienen décimos, centésimos, milésimos...', `${m(`3,07 = 3 + ${fr(0, 10)} + ${fr(7, 100)}`)}`],
        ['Para comparar, se mira desde la izquierda.', `Decide la primera cifra distinta: ${m('0,9 > 0,84')}. Tener más cifras no hace mayor al número.`],
        ['Para sumar y restar se alinean los lugares.', 'Décimos con décimos, centésimos con centésimos.'],
        ['Décimos por décimos dan centésimos.', m(`0,2 × 0,7 = ${fr(2, 10)} × ${fr(7, 10)} = ${fr(14, 100)} = 0,14`)],
        ['Por ciento quiere decir "de cada cien".', m(`40 % = ${fr(40, 100)} = 0,40`)],
        ['Entre dos números distintos siempre hay otro.', 'Entre 0,2 y 0,3 están 0,21; 0,25; 0,299...']
      ],
      fig: () => graduada({ a: 0.2, b: 0.3, paso: 0.01, marcas: [[0.2, '0,2'], [0.25, '0,25'], [0.3, '0,3']], puntos: [[0.25, ''], [0.22, '0,22']], rot: 'Entre 0,2 y 0,3 hay centésimos' }),
      ejemplo: {
        t: 'Calcular 1,25 − 0,4',
        pasos: [
          ['0,4 = 0,40', 'Cuatro décimos son cuarenta centésimos.'],
          ['1,25 − 0,40', 'Alineamos: 4 décimos debajo de 2 décimos.'],
          ['125 − 40 = 85', 'En centésimos.'],
          ['0,85', 'Comprobamos: 0,85 + 0,4 = 1,25.']
        ]
      },
      cuidado: '0,4 no es 4 centésimos. En 1,25 − 0,4 no se resta 4 de 5: el 4 está en los décimos.',
      videos: [['densidad', 'Entre dos números siempre hay otro']],
      ej: [
        {
          tipo: 'op', ini: [7, 45], rnd: () => { const a = azar(4, 9); return [a, azar(11, a * 10 - 5)]; },
          make: (a, b) => ({
            q: '¿Cuál es el mayor?', ok: 1, ops: [`0,${b}`, `0,${a}`, `0,0${a}9`],
            pistas: ['Compará los décimos.', `Escribilos con tres cifras después de la coma: ${b}0, ${a}00 y 0${a}9 milésimos.`],
            err: [[0, `Tiene más cifras, pero solo ${Math.floor(b / 10)} décimos. 0,${a} tiene ${a}.`], [2, 'No tiene décimos.']],
            por: `0,${a} tiene ${a} décimos, más que los otros. ${m(`0,${a} = 0,${a}0`)}.`
          })
        },
        {
          tipo: 'num', ini: [3.6, 1.25], rnd: () => [azar(31, 89) / 10, azar(101, 299) / 100].map((v, i) => i && Number.isInteger(+(v * 10).toFixed(4)) ? v + 0.01 : v),
          make: (a, b) => ({
            q: m(`${n(a)} − ${n(b)}`), r: +(a - b).toFixed(2),
            pistas: ['Alineá las comas.', `Escribí ${n(a)} como ${n(a)}${Number.isInteger(a) ? ',00' : '0'}.`],
            err: [[+(a - b + 0.1).toFixed(2), 'Desarmaste un décimo, pero no lo descontaste.'], [+(a + b).toFixed(2), 'Sumaste.']],
            por: `${m(`${n(+(a - b).toFixed(2))} + ${n(b)} = ${n(a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 4], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (a, b) => ({
            q: m(`0,${a} × 0,${b}`), r: a * b / 100,
            pistas: ['Escribilos como fracciones con denominador 10.', `${m(`${fr(a, 10)} × ${fr(b, 10)} = ${fr(a * b, 100)}`)}.`],
            err: [[a * b / 10, 'Décimos por décimos dan centésimos, no décimos.'], [(a + b) / 10, 'Sumaste.'], [a * b, 'Falta ubicar la coma: el resultado tiene que ser menor que 1.']],
            por: `Son ${a * b} centésimos: ${n(a * b / 100)}. Es menos que 0,${a}, porque multiplicamos por un número menor que 1.`
          })
        },
        {
          tipo: 'num', ini: [35], rnd: () => [elegir(3, 5, 7, 8, 12, 15, 24, 35, 45, 60, 62, 70, 85)],
          make: a => ({
            q: `Escribí ${a} % como número decimal.`, r: a / 100,
            pistas: [`${a} de cada 100.`, `${m(fr(a, 100))} son ${a} centésimos.`],
            err: [[a / 10, 'Eso son décimos. Por ciento son centésimos.'], [a, `${a} es cien veces más grande.`]],
            por: `${m(`${a} % = ${fr(a, 100)} = ${n(a / 100)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice que entre 0,7 y 0,8 no hay ningún número, porque 7 y 8 son seguidos. ¿Qué le contestás?',
          modelo: 'Sí que hay. 0,7 = 0,70 y 0,8 = 0,80: entre 70 y 80 centésimos están 0,71, 0,75, 0,79... Y si agrego milésimos, hay más. Se puede seguir partiendo siempre, así que hay infinitos.',
          mirar: ['Da por lo menos un número entre los dos.', 'Explica que se puede seguir partiendo en partes más chicas.']
        }
      ]
    },
    {
      id: 'exacto', t: '¿Decimal exacto o periódico?', sec: 'Secciones 9 y 10', pag: '89 a 93', antes: ['decimales'],
      meta: 'Pasar de fracción a decimal y saber cuándo la división no termina.',
      esencial: [
        ['Para pasar a decimal, buscamos denominador 10, 100 o 1.000.', m(`${fr(7, 20)} = ${fr(35, 100)} = 0,35`)],
        ['Se puede si el denominador, ya simplificado, está hecho solo de factores 2 y 5.', `${m('10 = 2 × 5')}: a las potencias de 10 no les entra otro factor.`],
        ['Si tiene otro factor, la división no termina.', `Algún resto se repite y las cifras también: ${m(`${fr(2, 3)} = 0,666...`)}`],
        ['La calculadora redondea.', `${m(`${fr(2, 3)} ≈ 0,67`)}: ≈ se lee "es aproximadamente igual a".`]
      ],
      ejemplo: {
        t: `¿${fr(9, 15)} tiene decimal exacto?`,
        pasos: [
          [`${fr(9, 15)} = ${fr(3, 5)}`, 'Primero simplificamos.'],
          [`${fr(3, 5)} = ${fr(6, 10)}`, 'El 5 llega a 10 si lo multiplicamos por 2.'],
          ['0,6', 'Sí: es exacto.']
        ],
        fin: 'Si mirábamos el 15 sin simplificar, el factor 3 nos hacía creer que no.'
      },
      cuidado: `${fr(2, 3)} no es 0,67 ni 0,6666667. Esos números están cerca, pero ${m('3 × 0,67 = 2,01')}, y tendría que dar 2.`,
      videos: [['decimales-periodicos', '¿Termina o se repite?']],
      ej: [
        {
          tipo: 'num', ini: [9, 25], rnd: () => { const b = elegir(4, 5, 8, 20, 25, 40, 50); let a; do a = azar(1, b - 1); while (mcd(a, b) > 1); return [a, b]; },
          make: (a, b) => { const k = [10, 100, 1000].find(z => z % b === 0); return {
            q: `Escribí ${m(fr(a, b))} como decimal exacto.`, r: a / b,
            pistas: [`¿Por cuánto hay que multiplicar ${b} para llegar a 10, 100 o 1.000?`, `${m(`${b} × ${k / b} = ${n(k)}`)}. Hacé lo mismo arriba.`],
            err: [[+`0.${a}${b}`, 'La raya de fracción no es una coma.'], [a * k / b / (k / 10), `Revisá cuántos lugares corresponden: son ${k === 10 ? 'décimos' : k === 100 ? 'centésimos' : 'milésimos'}.`]],
            por: `${m(`${fr(a, b)} = ${fr(a * k / b, k)} = ${n(a / b)}`)}.`
          }; }
        },
        {
          tipo: 'op', ini: [7, 40, 5, 12, 2, 9], rnd: () => { const f = (...l) => { const b = elegir(...l); let a; do a = azar(1, b - 1); while (mcd(a, b) > 1); return [a, b]; }; return [...f(8, 16, 20, 25, 40), ...f(3, 6, 12, 15), ...f(7, 9, 11)]; },
          make: (a, b, c, d, e, f) => ({
            q: '¿Cuál tiene escritura decimal exacta?', ok: 0, ops: [fr(a, b), fr(c, d), fr(e, f)],
            pistas: ['Ninguna se puede simplificar. Mirá de qué factores está hecho cada denominador.', 'Tiene que estar hecho solo de factores 2 y 5.'],
            err: [[1, `${d} es múltiplo de 3, y ninguna potencia de 10 lo es.`], [2, `${f} tiene un factor que no es 2 ni 5.`]],
            por: `${m(`${fr(a, b)} = ${n(a / b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 11, 36], rnd: () => elegir([4, 11, 36], [5, 11, 45], [7, 11, 63], [2, 11, 18], [8, 11, 72], [3, 11, 27], [5, 9, 56], [7, 9, 78], [4, 9, 44], [2, 9, 22]),
          make: (a, b) => ({
            q: `Al dividir ${m(`${a} ÷ ${b}`)}, la calculadora muestra ${String((a / b).toFixed(7)).replace('.', ',')}. Redondealo a centésimos.`, r: Math.round(a / b * 100) / 100,
            pistas: ['¿Entre qué dos centésimos está?', 'Mirá los milésimos: ¿está más cerca del de abajo o del de arriba?'],
            err: [[Math.floor(a / b * 100) / 100, 'Cortaste las cifras. Está más cerca del centésimo siguiente.'], [Math.ceil(a / b * 100) / 100, 'Está más cerca del centésimo anterior.'], [Math.round(a / b * 10) / 10, 'Eso es redondear a décimos.']],
            por: `Está entre ${n(Math.floor(a / b * 100) / 100)} y ${n(Math.ceil(a / b * 100) / 100)}, más cerca de ${n(Math.round(a / b * 100) / 100)}. Es un valor aproximado, no exacto.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${m(fr(1, 3))} no se puede escribir con denominador 10, 100 o 1.000?`,
          modelo: 'Para llegar a 10, 100 o 1.000 tendría que multiplicar 3 por algún natural. Pero esos números no son múltiplos de 3: la suma de sus cifras siempre es 1. Por eso, al dividir 1 por 3, el resto nunca llega a 0 y las cifras se repiten: 0,333...',
          mirar: ['Dice que ninguna potencia de 10 es múltiplo de 3.', 'Da una razón: la suma de las cifras, o los factores 2 y 5.']
        }
      ]
    },
    conMat({
      id: 'potencias', t: 'Potencias y raíces de fracciones', sec: 'Secciones 8 y 8.1', pag: '86 a 89', antes: ['dividir'], neg: true,
      meta: 'Calcular el cuadrado y la raíz de una fracción, y leer potencias como {10^{−3}}.',
      esencial: [
        ['La potencia va arriba y abajo.', '{([3/4])^2 = [3/4] × [3/4] = [9/16]}'],
        ['Es una parte de una parte.', 'Una fracción menor que 1, al cuadrado, queda más chica.'],
        ['La raíz también va arriba y abajo.', '{√([9/16]) = [3/4]}, cuando los dos tienen raíz exacta.'],
        ['Un exponente negativo dice cuántos factores quedan abajo.', '{10^{−3} = [1/10^3] = 0,001}'],
        ['Con exponente −1 queda el inverso.', '{([3/4])^{−1} = [4/3]}']
      ],
      fig: () => cuadricula(4, 4, { gris: (i, j) => i > 0 && j < 3, lado: 28, abajo: '¾ × ¾: 9 de 16 celdas', rot: 'Un cuadrado de lado 1 partido en 4 por 4. Tres cuartos de tres cuartos ocupan 9 de las 16 celdas' }),
      ejemplo: {
        t: 'Calcular {√([49/100])} y {10^2 ÷ 10^5}',
        pasos: [
          ['{√([49/100]) = [7/10]}', 'La raíz de arriba y la de abajo.'],
          ['{[7/10] × [7/10] = [49/100]}', 'Comprobamos con el cuadrado. En decimales: 0,7 × 0,7 = 0,49.'],
          ['{10^{2−5} = 10^{−3}}', 'Al dividir potencias de igual base se restan los exponentes.'],
          ['{[1/1000] = 0,001}', 'Quedan tres factores 10 en el denominador.']
        ]
      },
      cuidado: '{10^{−3}} no es un número negativo ni es −30. Es 0,001: un número positivo y chico.',
      videos: [['una-fraccion-al-cuadrado', 'Una fracción al cuadrado']],
      ej: [
        {
          tipo: 'num', ini: [2, 5, 2], rnd: () => { let l; do l = [...propia(6, 2), azar(2, 3)]; while (l[0] === 2 && l[1] === 3 || l[2] === 2 && l[0] === 3 && l[1] === 4); return l; },
          make: (a, b, k) => ({
            q: `Calculá {([${a}/${b}])^${k}}.`, r: sf(a ** k, b ** k),
            pistas: ['¿Cuántas veces se multiplica la fracción por sí misma?', `{${rep(`[${a}/${b}]`, k)}}`],
            err: [[a * k / b, `Eso es multiplicar por ${k}. El exponente cuenta factores.`], [a ** k / b, 'El exponente también vale para el denominador.'], [a / b ** k, 'El exponente también vale para el numerador.']].filter((e, i, z) => Math.abs(e[0] - (a / b) ** k) > 1e-9 && z.findIndex(q => Math.abs(q[0] - e[0]) < 1e-9) === i),
            por: `{[${rep(a, k)}/${rep(b, k)}] = [${a ** k}/${b ** k}]}`
          })
        },
        {
          tipo: 'num', ini: [5, 6], rnd: () => { let l; do l = propia(12, 2); while (l[0] === 3 && l[1] === 5 || l[0] === 4 && l[1] === 7 || l[0] === 7 && l[1] === 10 || l[0] === 1 && l[1] === 3); return l; },
          make: (a, b) => ({
            q: `Calculá {√([${a * a}/${b * b}])}.`, r: sf(a, b),
            pistas: ['¿Qué fracción, multiplicada por sí misma, da esa?', `Buscá la raíz de ${a * a} y la de ${b * b}.`],
            err: [[a * a / (2 * b * b), 'Dividiste por 2. La raíz busca un número que al cuadrado dé ese.'], [a / (b * b), `Falta la raíz de ${b * b}.`], [a * a / b, `Falta la raíz de ${a * a}.`]].filter((e, i, z) => Math.abs(e[0] - a / b) > 1e-9 && z.findIndex(q => Math.abs(q[0] - e[0]) < 1e-9) === i),
            por: `{[${a}/${b}] × [${a}/${b}] = [${a * a}/${b * b}]}`
          })
        },
        {
          tipo: 'op', ini: [3], rnd: () => [azar(3, 6)],
          make: k => ({
            q: `¿Cuánto es {10^{−${k}}}?`, ok: 2, ops: [`−${k}0`, `0,${'0'.repeat(k)}1`, `0,${'0'.repeat(k - 1)}1`],
            pistas: ['Escribilo como una fracción.', `Es 1 dividido por un 1 con ${k} ceros. ¿En qué lugar después de la coma queda el 1?`],
            err: [[0, 'El exponente negativo no cambia el signo del número.'], [1, `El 1 va en el lugar número ${k} después de la coma, no en el ${k + 1}.`]],
            por: `{[1/${10 ** k}]}`
          })
        },
        {
          tipo: 'num', ini: [3, 7], rnd: () => { let a, b; do { a = azar(1, 5); b = a + azar(1, 5); } while (a === 2 && b < 6); return [a, b]; },
          make: (a, b) => ({
            q: `{10^${a} ÷ 10^${b} = 10<sup>?</sup>}<br>¿Qué exponente falta?`, r: a - b,
            pistas: ['Se simplifican los factores 10 de arriba y de abajo.', `¿Cuántos quedan abajo? {${a} − ${b}}`],
            err: errs(a - b, [b - a, 'Los factores que sobran están abajo: el exponente es negativo.'], [a + b, 'Al dividir, los exponentes se restan.']),
            por: `Quedan ${b - a} factores 10 en el denominador.`
          })
        },
        {
          tipo: 'num', ini: [2, 3], rnd: () => { let a, b; do { a = azar(2, 6); b = azar(1, 4); } while (a === 5 && b === 2 || a === 2 && b === 4 || a > 4 && b > 3); return [a, b]; },
          make: (a, k) => ({
            q: `Escribí {${a}^{−${k}}} como fracción.`, r: sf(1, a ** k),
            pistas: ['El exponente negativo dice cuántos factores quedan abajo.', `{[1/${a}^${k}]}`],
            err: errs(1 / a ** k, [-(a ** k), 'El exponente negativo no cambia el signo.'], [a ** k, `Los factores quedan en el denominador.`], [1 / (a * k), 'Son factores: se eleva, no se multiplica.']),
            por: `{[1/${rep(a, k)}] = [1/${a ** k}]}`
          })
        },
        {
          tipo: 'txt', q: 'Alguien escribe {√(0,64) = 0,08}. Comprobalo multiplicando y corregilo.',
          modelo: '0,08 × 0,08 da 0,0064, que es mucho menos que 0,64. Es 0,8, porque 8 décimos de 8 décimos son 64 centésimos: 0,8 × 0,8 = 0,64. Con fracciones, la raíz de 64/100 es 8/10.',
          mirar: ['Comprueba con el cuadrado.', 'Usa décimos y centésimos, o la fracción.']
        }
      ]
    })
  ],

  diag: [
    { t: 'equivalentes', q: `¿Cuál es equivalente a ${m(fr(2, 5))}?`, ok: 1, ops: [fr(4, 7), fr(6, 15), fr(2, 10)], err: { 0: 'Sumaste 2 arriba y abajo. Hay que multiplicar por el mismo número.', 2: 'Cambiaste solo el denominador: las partes son más chicas y tomás la misma cantidad.' } },
    { t: 'equivalentes', q: 'Se reparten 3 alfajores entre 4 personas, en partes iguales. ¿Cuánto recibe cada una?', ok: 0, ops: [`${fr(3, 4)} de alfajor`, `${fr(4, 3)} de alfajor`, `${fr(1, 4)} de alfajor`], err: { 1: 'Hay menos alfajores que personas: a cada una le toca menos de uno.', 2: 'Ese es un cuarto de un solo alfajor, y hay tres.' } },
    { t: 'multiplicar', q: `¿Cuánto es ${m(fr(2, 3))} de ${m(fr(4, 5))}?`, ok: 2, ops: [fr(6, 8), fr(10, 12), fr(8, 15)], err: { 0: 'Sumaste numeradores y denominadores. "De" se escribe con una multiplicación.', 1: 'Multiplicaste en cruz. Eso corresponde a la división.' } },
    { t: 'multiplicar', q: `¿Cómo es ${m(`${fr(1, 2)} × 18`)}?`, ok: 1, ops: ['Mayor que 18, porque multiplicar agranda', 'Menor que 18, porque es la mitad', 'Igual a 36'], err: { 0: 'Multiplicar agranda si el factor es mayor que 1.', 2: '36 es el doble. Un medio de 18 es 9.' } },
    { t: 'sumar', q: `¿Cuánto da ${m(`${fr(1, 4)} + ${fr(2, 3)}`)}?`, ok: 0, ops: [fr(11, 12), fr(3, 7), fr(3, 12)], err: { 1: 'Sumaste numeradores y denominadores. Cuartos y tercios son partes de distinto tamaño.', 2: 'Cambiaste el denominador a 12, pero no los numeradores.' } },
    { t: 'sumar', q: `¿Cuánto da ${m(`${fr(7, 9)} − ${fr(2, 9)}`)}?`, ok: 2, ops: ['5', fr(5, 18), fr(5, 9)], err: { 0: 'Restaste también los denominadores. El tamaño de las partes no cambia.', 1: 'Las partes siguen siendo novenos: el denominador no se suma.' } },
    { t: 'dividir', q: `¿Cuántos vasos de ${m(fr(1, 4))} litro se llenan con 3 litros?`, ok: 0, ops: ['12', fr(3, 4), '7'], err: { 1: `Calculaste ${m(`3 × ${fr(1, 4)}`)}. De cada litro salen 4 vasos.`, 2: 'Sumaste. De cada litro salen 4 vasos.' } },
    { t: 'dividir', q: `¿Cuál es igual a ${m(`${fr(3, 5)} ÷ ${fr(2, 7)}`)}?`, ok: 1, ops: [m(`${fr(5, 3)} × ${fr(2, 7)}`), m(`${fr(3, 5)} × ${fr(7, 2)}`), m(`${fr(3, 5)} × ${fr(2, 7)}`)], err: { 0: 'Diste vuelta la primera. El que se da vuelta es el divisor.', 2: 'Falta dar vuelta el divisor.' } },
    { t: 'decimales', q: '¿Cuál es el mayor?', ok: 2, ops: ['0,45', '0,405', '0,5'], err: { 0: 'Tiene 4 décimos. 0,5 tiene 5, aunque se escriba con menos cifras.', 1: 'Tener más cifras no lo hace mayor: tiene 4 décimos y 0,5 tiene 5.' } },
    { t: 'decimales', q: `¿Cuánto da ${m('0,3 × 0,2')}?`, ok: 1, ops: ['0,6', '0,06', '0,5'], err: { 0: 'Décimos por décimos dan centésimos.', 2: 'Sumaste.' } },
    { t: 'exacto', q: `¿Cómo se escribe ${m(fr(3, 20))} en decimal?`, ok: 0, ops: ['0,15', '3,20', '0,320'], err: { 1: 'La raya de fracción no es una coma.', 2: `Hay que llegar a 100: ${m(`${fr(3, 20)} = ${fr(15, 100)}`)}.` } },
    { t: 'exacto', q: `¿${m(fr(2, 3))} es igual a 0,67?`, ok: 2, ops: ['Sí', 'Sí, porque la calculadora lo muestra así', 'No: 0,67 es una aproximación'], err: { 0: `${m('3 × 0,67 = 2,01')}, y tendría que dar 2.`, 1: 'La calculadora corta o redondea, porque la división no termina.' } },
    ...conMat([
    { t: 'potencias', q: '¿Cuánto da {([1/4])^2}?', ok: 1, ops: ['{[1/8]}', '{[1/16]}', '{[2/4]}'], err: { 0: 'Es 4 × 4, no 4 × 2.', 2: 'Eso es multiplicar por 2. Hay que multiplicar la fracción por sí misma.' } },
    { t: 'potencias', q: '¿Cuánto es {10^{−2}}?', ok: 0, ops: ['0,01', '−100', '−20'], err: { 1: 'El exponente negativo no cambia el signo: deja los factores en el denominador.', 2: 'Es una potencia, no un producto.' } }
    ])
  ],

  examen: [
    {
      temas: ['equivalentes'], q: ['', [`Simplificá ${m(fr(42, 56))} todo lo que se pueda y explicá por qué el valor no cambia.`, `¿Hay una fracción equivalente a ${m(fr(2, 5))} con denominador 8? ¿Y con denominador 15?`]],
      res: [`<b>a)</b> ${m(`${fr(42, 56)} = ${fr(21, 28)} = ${fr(3, 4)}`)}. Dividimos arriba y abajo por el mismo número: hay menos partes, pero más grandes.`, `<b>b)</b> Con 8, no con numerador natural: 8 no es múltiplo de 5. Con 15, sí: ${m(`${fr(2, 5)} = ${fr(6, 15)}`)}.`],
      si: 'Explica qué pasa con las partes, no solo la cuenta.', no: `En b, escribir ${m(fr(5, 8))} por sumar 3 arriba y abajo.`
    },
    {
      temas: ['sumar'], q: [`Un tanque tenía ${m(fr(5, 6))} de su capacidad. Se usó ${m(fr(1, 4))} de la capacidad. ¿Qué parte quedó con agua? ¿Es más o menos de la mitad?`],
      res: [`${m(`${fr(5, 6)} − ${fr(1, 4)} = ${fr(10, 12)} − ${fr(3, 12)} = ${fr(7, 12)}`)}. Es más de la mitad, porque la mitad son ${fr(6, 12)}.`],
      si: 'Se ve cómo pasó a doceavos y compara con la mitad.', no: `Escribir ${m(fr(4, 2))}: restó arriba y abajo por separado, y da 2 tanques.`
    },
    {
      temas: ['dividir', 'multiplicar'], q: ['', [`¿Cuántas botellas de ${m(fr(3, 4))} litro se llenan con 6 litros? Comprobalo.`, `De una de esas botellas se tomó ${m(fr(2, 3))}. ¿Qué cantidad de litros es?`]],
      res: [`<b>a)</b> ${m(`6 ÷ ${fr(3, 4)} = 6 × ${fr(4, 3)} = ${fr(24, 3)} = 8`)} botellas. Comprobación: ${m(`8 × ${fr(3, 4)} = 6`)}.`, `<b>b)</b> ${m(`${fr(2, 3)} × ${fr(3, 4)} = ${fr(6, 12)} = ${fr(1, 2)}`)} litro.`],
      si: 'Elige bien la operación en cada caso y comprueba la primera.', no: `En a, hacer ${m(`6 × ${fr(3, 4)}`)} y contestar 4 y media: con botellas de menos de un litro tienen que ser más de 6.`
    },
    {
      temas: ['decimales'], q: ['', ['Ordená de menor a mayor 0,7; 0,67; 0,607 y 0,76. Decí qué lugar decide en cada comparación.', `Calculá ${m('0,4 × 0,6')} y ${m('2,3 − 0,75')}.`]],
      res: [`<b>a)</b> ${m('0,607 < 0,67 < 0,7 < 0,76')}. Entre 0,607 y 0,67 deciden los centésimos (0 y 7); entre 0,67 y 0,7, los décimos; entre 0,7 y 0,76, los centésimos (0 y 6).`, `<b>b)</b> ${m(`${fr(4, 10)} × ${fr(6, 10)} = ${fr(24, 100)} = 0,24`)}. ${m('2,30 − 0,75 = 1,55')}.`],
      si: 'Nombra los lugares y ubica bien las comas.', no: 'Decir que 0,607 es el mayor porque tiene más cifras.'
    },
    {
      temas: ['exacto'], q: ['Decidí, sin hacer la división, cuáles tienen escritura decimal exacta. Justificá.', [m(fr(7, 40)), m(fr(6, 15)), m(fr(5, 12))]],
      res: [`<b>a)</b> Sí: ${m('40 = 2 × 2 × 2 × 5')}. ${m(`${fr(7, 40)} = ${fr(175, 1000)} = 0,175`)}.`, `<b>b)</b> Sí: simplificada es ${m(`${fr(2, 5)} = 0,4`)}.`, '<b>c)</b> No: no se puede simplificar y 12 tiene un factor 3. Ninguna potencia de 10 es múltiplo de 3.'],
      si: 'Simplifica antes de decidir y mira los factores.', no: 'En b, decir que no porque 15 tiene un factor 3.'
    },
    {
      temas: ['decimales', 'multiplicar'], q: ['En un curso de 30 estudiantes, el 40 % va en bicicleta. De quienes van en bicicleta, un cuarto llega con casco.', ['¿Cuántos van en bicicleta?', '¿Qué fracción del curso llega en bicicleta y con casco?']],
      res: [`<b>a)</b> ${m(`${fr(40, 100)} × 30 = 12`)}.`, `<b>b)</b> ${m(`${fr(1, 4)} × ${fr(40, 100)} = ${fr(40, 400)} = ${fr(1, 10)}`)}. Son 3 de 30.`],
      si: 'En b toma el cuarto de quienes van en bicicleta, no del curso.', no: 'En b, contestar un cuarto: es la parte de los 12, no de los 30.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[5].resumen = {
  equivalentes: [
    ['Una fracción es una división', 'La raya quiere decir "dividido".', '{[3/4] = 3 ÷ 4 = 0,75}', '{[a/b] = a ÷ b}', 'El de abajo no puede ser 0.'],
    ['Fracciones equivalentes', 'Si multiplicás arriba y abajo por el mismo número, la fracción vale lo mismo.', '{[3/5] = [3 × 2/5 × 2] = [6/10]}. Hay más partes, pero más chicas.', '{[a/b] = [a × k/b × k]}', 'Al revés también vale: dividir arriba y abajo por el mismo número es simplificar. Con sumar no pasa.']
  ],
  multiplicar: [
    ['Multiplicar fracciones', 'Multiplicá los de arriba entre sí y los de abajo entre sí.', '{[2/5] × [3/4] = [6/20]}. Es calcular {[2/5]} de {[3/4]}: quedan 6 de 20 partes.', '{[a/b] × [c/d] = [a × c/b × d]}', ''],
    ['¿Da más o da menos?', 'Multiplicar no siempre agranda. Si multiplicás por algo menor que 1, el resultado es más chico.', 'La mitad de 12: {[1/2] × 12 = 6}.', '', 'Con números positivos.']
  ],
  sumar: [
    ['Con el mismo denominador', 'Las partes son del mismo tamaño: sumá o restá los de arriba y dejá el de abajo.', '{[3/8] + [2/8] = [5/8]}: 3 octavos y 2 octavos son 5 octavos.', '{[a/d] + [b/d] = [a + b/d]}<br>{[a/d] − [b/d] = [a − b/d]}', 'Los de abajo no se suman.'],
    ['Con distinto denominador', 'Primero escribilas con el mismo denominador. Después sumá.', '{[2/3] + [1/4] = [8/12] + [3/12] = [11/12]}', '{[a/b] + [c/d] = [a × d + c × b/b × d]}', 'Para el denominador sirve cualquier múltiplo de los dos. El mcm da los números más chicos.']
  ],
  dividir: [
    ['Dividir es ver cuántas veces entra', 'Preguntate cuántas veces entra la segunda en la primera.', '{[2/3] ÷ [1/6] = 4}: en {[2/3]} entran 4 pedacitos de {[1/6]}.', '', ''],
    ['Fracción inversa', 'Es la que tiene los números dados vuelta. Si las multiplicás, da 1.', 'La inversa de {[2/3]} es {[3/2]}: {[2/3] × [3/2] = [6/6] = 1}.', '{[c/d] × [d/c] = 1}', 'El 0 no tiene inversa.'],
    ['Dividir fracciones', 'Dejá la primera igual y multiplicá por la inversa de la segunda.', '{[5/2] ÷ [2/3] = [5/2] × [3/2] = [15/4]}', '{[a/b] ÷ [c/d] = [a/b] × [d/c]}', 'Se da vuelta solo la segunda.'],
    ['¿Da más o da menos?', 'Si dividís por algo menor que 1, el resultado es más grande.', '{3 ÷ [1/2] = 6}: en 3 pizzas entran 6 mitades.', '', 'Con números positivos.']
  ],
  decimales: [
    ['Los lugares después de la coma', 'Primero van los décimos, después los centésimos y después los milésimos.', '{3,07 = 3 + [7/100]}: no tiene décimos y tiene 7 centésimos.', '', 'Más cifras no es más grande: {0,5 > 0,45}. Para comparar, sumar o restar, alineá las comas.'],
    ['Porcentaje', '"Por ciento" quiere decir "de cada 100".', '{40 % = [40/100] = 0,40}', '{p % = [p/100]}', 'Siempre es un porcentaje de algo: 40 % de 50 no es lo mismo que 40 % de 200.'],
    ['Entre dos números siempre hay otro', 'Aunque parezcan seguidos, podés encontrar uno en el medio.', 'Entre 0,2 y 0,3 están 0,22 y 0,25.', '', 'Se llama densidad.']
  ],
  exacto: [
    ['Decimales que terminan', 'Simplificá la fracción y mirá el de abajo. Si se arma multiplicando solo números 2 y 5, el decimal termina.', '{[7/20] = 0,35}, y {20 = 2 × 2 × 5}.', '', 'Se llaman decimales exactos.'],
    ['Decimales que se repiten', 'Si abajo aparece algún otro primo, como 3 o 7, las cifras se repiten sin fin.', '{[2/3] = 0,666…}', '', 'Se llaman decimales periódicos.'],
    ['= y ≈', 'Con = decís que es el mismo número. Con ≈ decís que está cerca.', '{[2/3] ≈ 0,67}, pero {[2/3]} no es igual a 0,67.', '', '']
  ],
  potencias: [
    ['Potencia y raíz de una fracción', 'Se hace arriba y se hace abajo.', '{([3/4])^{2} = [9/16]} y {√([9/16]) = [3/4]}.', '{([a/b])^{n} = [a^{n}/b^{n}]}, con {b} distinto de 0.', 'La raíz sale así cuando los dos números tienen raíz exacta.'],
    ['Exponente negativo', 'Los factores quedan en el denominador.', '{10^{−3} = [1/1.000] = 0,001} y {2^{−3} = [1/8]}.', '{a^{−n} = [1/a^{n}]}, con {a} distinto de 0.', 'El resultado no es negativo.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[5].figs = { equivalentes: 1, multiplicar: 0, sumar: 1, dividir: 0, decimales: 2, potencias: 0 };
