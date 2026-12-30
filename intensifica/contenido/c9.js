// Capítulo 9
CAPS[9] = (() => {
const Y = '<i>y</i>', a_ = '<i>a</i>', b_ = '<i>b</i>', t_ = '<i>t</i>', V = '<i>V</i>';
const s = v => n(v).replace('-', '−');
const par = (a, b) => `(${s(a)}; ${s(b)})`;
const regla = (a, b) => `${Y} = ${a === 1 ? '' : a === -1 ? '−' : s(a)}${x}${b ? (b > 0 ? ' + ' : ' − ') + n(Math.abs(b)) : ''}`;
const mil = v => '$' + n(v);
return {
  num: 9, titulo: 'Función lineal: pendiente y ordenada al origen', corto: 'función lineal',
  mapa: [['fija'], ['usar', 'pendiente'], ['datos', 'baja'], ['cruce']],
  previo: 'Este capítulo usa la <a href="#7/reconocer">proporcionalidad</a> (capítulo 7), las <a href="#8/puntos">coordenadas</a> (capítulo 8) y las <a href="#6/una">ecuaciones</a> (capítulo 6).',
  pregunta: 'una lavandería cobra $6.000 fijos más $3.000 por prenda. ¿Duplicar las prendas duplica el importe?',

  temas: [
    {
      id: 'fija', t: 'Función lineal y ordenada al origen', sec: 'Sección 1', pag: '134 y 135', antes: [],
      meta: `Reconocer una función lineal y saber qué cuentan ${a_} y ${b_}.`,
      esencial: [
        ['Una función lineal junta dos partes.', `${m(`${Y} = ${a_}${x} + ${b_}`)}: una crece en proporción y la otra queda fija.`],
        [`${a_} es la pendiente.`, 'Lo que cambia la salida por cada unidad de entrada.'],
        [`${b_} es la ordenada al origen.`, `La salida cuando ${m(`${x} = 0`)}: ahí el gráfico corta el eje vertical.`],
        ['El gráfico es una recta.', `Es la de ${m(`${Y} = ${a_}${x}`)}, trasladada hacia arriba o hacia abajo.`],
        [`Si ${b_} no es 0, duplicar la entrada no duplica la salida.`, 'Se duplica solo la parte que varía.']
      ],
      fig: () => plano({ ex: [4, 1, 'recipientes'], ey: [28, 4, 'litros'], alto: 180, trazos: [[[[0, 12], [4, 28]]], [[[0, 0], [4, 16]], 'eje']], puntos: [[0, 12, '12'], [2, 20, ''], [4, 28, '', -9]], rot: 'La recta de 4x + 12 es la de 4x trasladada 12 hacia arriba' }),
      ejemplo: {
        t: 'Un tanque tiene 12 L y se agregan recipientes de 4 L. ¿Cuál es la regla?',
        pasos: [
          [`4${x}`, `Lo agregado con ${x} recipientes.`],
          [`${Y} = 4${x} + 12`, 'El total: lo agregado más lo que ya había.'],
          ['4 · 2 + 12 = 20', 'Con 2 recipientes, 20 L.'],
          ['4 · 4 + 12 = 28', 'Con el doble, 28 L y no 40.']
        ]
      },
      cuidado: `En ${m(`${Y} = 5 + 2${x}`)}, la pendiente es 2, no 5. Es el número que multiplica a ${x}, esté donde esté.`,
      videos: [['funcion-lineal', 'Una proporcionalidad con parte fija']],
      ej: [
        {
          tipo: 'op', ini: [3, 8], rnd: () => { const a = azar(2, 7); let b; do b = azar(2, 12); while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `Un tanque tiene ${b} L y una canilla agrega ${a} L por minuto. ¿Qué regla da los litros después de ${x} minutos?`, ok: 0, ops: [m(regla(a, b)), m(regla(b, a)), m(`${Y} = ${a + b}${x}`)],
            pistas: ['¿Qué parte cambia con los minutos y cuál queda fija?', `En ${x} minutos la canilla agrega ${a}${x}.`],
            err: [[1, `Eso diría que entran ${b} L por minuto y que había ${a}.`], [2, `Eso diría que los ${b} L del comienzo también se agregan en cada minuto.`]],
            por: `Lo agregado es ${a}${x} y lo que había, ${b}.`
          })
        },
        {
          tipo: 'num', ini: [5, 9], rnd: () => { const a = azar(2, 9); let b; do b = azar(1, 15); while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuáles son la pendiente y la ordenada al origen de ${m(`${Y} = ${b} + ${a}${x}`)}?`, r: [a, b], rot: ['Pendiente', 'Ordenada al origen'],
            pistas: [`La pendiente es el número que multiplica a ${x}.`, `La ordenada al origen es la salida para ${m(`${x} = 0`)}.`],
            err: [[[b, a], `Están al revés. ${a} multiplica a ${x}: es la pendiente.`]],
            por: `Por cada unidad de ${x}, la salida sube ${a}. Con ${m(`${x} = 0`)}, da ${b}.`
          })
        },
        {
          tipo: 'num', ini: [2500, 7000, 6], rnd: () => [500 * azar(2, 9), 1000 * azar(2, 9), azar(2, 9)],
          make: (a, b, k) => ({
            q: `Una lavandería cobra ${mil(b)} fijos por pedido y ${mil(a)} por prenda. ¿Cuántos pesos cuesta un pedido de ${k} prendas?`, r: a * k + b,
            pistas: ['Calculá primero lo que depende de las prendas.', `Las prendas cuestan ${m(`${k} · ${n(a)} = ${n(a * k)}`)}. Falta el cargo fijo.`],
            err: [[a * k, 'Falta el cargo fijo.'], [(a + b) * k, 'El cargo fijo se paga una sola vez, no por prenda.']],
            por: `${m(`${k} · ${n(a)} + ${n(b)} = ${n(a * k + b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 5], rnd: () => [azar(2, 6), azar(2, 9)],
          make: (a, b) => ({
            q: `¿Qué pasa con el gráfico de ${m(`${Y} = ${a}${x}`)} si pasamos a ${m(regla(a, b))}?`, ok: 1, ops: ['Se inclina más', `Sube ${b}, con la misma inclinación`, `Se corre ${b} a la derecha`],
            pistas: ['Compará las salidas para una misma entrada.', `Todas las salidas aumentan ${b}.`],
            err: [[0, `La inclinación la da la pendiente, y sigue siendo ${a}.`], [2, `Lo que aumenta es la salida: se mueve hacia arriba.`]],
            por: `Cada punto queda ${b} más arriba: la recta se traslada.`
          })
        },
        {
          tipo: 'txt', q: 'Un taxi cobra $2.000 de bajada y $900 por kilómetro. Alguien dice: "si 5 km cuestan $6.500, 10 km cuestan $13.000". ¿Está bien?',
          modelo: 'No. La bajada se paga una sola vez. 10 km cuestan 900 · 10 + 2.000 = 11.000. Al duplicar los kilómetros se duplica lo que depende de ellos (de 4.500 a 9.000), pero no los $2.000.',
          mirar: ['Separa la parte fija de la que varía.', 'Calcula $11.000.']
        }
      ]
    },
    {
      id: 'usar', t: 'Usar la regla y volver al problema', sec: 'Secciones 1 y 3', pag: '135 y 138', antes: ['fija'],
      meta: 'Encontrar una salida, una entrada, y decidir si la respuesta tiene sentido.',
      esencial: [
        ['Si conocés la entrada, reemplazás.', `En ${m(`${Y} = 3${x} + 5`)}, con 4 da ${m('3 · 4 + 5 = 17')}.`],
        ['Si conocés la salida, planteás una ecuación.', `${m(`3${x} + 5 = 17`)}.`],
        ['Después mirá el dominio.', 'Una solución puede no servir: no se lavan 4,5 prendas.'],
        ['Un punto está en la recta si cumple la regla.', 'Reemplazá la abscisa y fijate si da la ordenada.']
      ],
      ejemplo: {
        t: 'Una lavandería cobra $6.000 fijos y $3.000 por prenda. ¿Cuántas se lavan con $21.000?',
        pasos: [
          [`3.000${x} + 6.000 = 21.000`, 'Igualamos la regla al dinero que hay.'],
          [`3.000${x} = 15.000`, 'Restamos 6.000 en los dos miembros.'],
          [`${x} = 5`, 'Dividimos los dos miembros por 3.000.'],
          ['3.000 · 5 + 6.000 = 21.000', 'Comprobamos. Es un número entero de prendas: sirve.']
        ]
      },
      cuidado: 'Con $20.000, la ecuación da un poco más de 4,6. Se pueden lavar 4 prendas, no 5: con 5 no alcanza el dinero.',
      videos: [['ida-y-vuelta', 'Usar la regla de ida y de vuelta']],
      ej: [
        {
          tipo: 'num', ini: [4, 7, 6], rnd: () => [azar(2, 9), azar(1, 15), azar(2, 10)],
          make: (a, b, k) => ({
            q: `¿Para qué valor de ${x} la salida de ${m(regla(a, b))} es ${a * k + b}?`, r: k,
            pistas: [m(`${a}${x} + ${b} = ${a * k + b}`), `Restá ${b} en los dos miembros y después dividí.`],
            err: [[a * (a * k + b) + b, `Usaste ${a * k + b} como entrada. Es la salida.`], [a * k, `Falta dividir por ${a}.`]],
            por: `${m(`${a}${x} = ${a * k}`)} y ${m(`${x} = ${k}`)}. Comprobación: ${m(`${a} · ${k} + ${b} = ${a * k + b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4000, 9000, 6, 2000], rnd: () => { const a = 1000 * azar(3, 6); return [a, 1000 * azar(2, 9), azar(3, 9), 1000 * azar(1, a / 1000 - 1)]; },
          make: (a, b, k, z) => ({
            q: `Una instalación cuesta ${mil(b)} fijos más ${mil(a)} por pieza. Con ${mil(a * k + b + z)}, ¿cuántas piezas se pueden pedir como máximo?`, r: k,
            pistas: ['Primero descontá el costo fijo.', `Quedan ${mil(a * k + z)} para piezas de ${mil(a)}.`],
            err: [[k + 1, `Con ${k + 1} piezas costaría ${mil(a * (k + 1) + b)}: no alcanza.`], [Math.floor((a * k + b + z) / a), 'Faltó descontar el costo fijo.']].filter((e, i) => i === 0 || e[0] > k + 1),
            por: `${k} piezas cuestan ${mil(a * k + b)} y sobran ${mil(z)}, que no alcanzan para otra.`
          })
        },
        {
          tipo: 'op', ini: [2, 3, 4], rnd: () => [azar(2, 5), azar(1, 9), azar(2, 7)],
          make: (a, b, k) => ({
            q: `¿Cuál de estos puntos está en la recta ${m(regla(a, b))}?`, ok: 2, ops: [par(a * k + b, k), par(k, a * k), par(k, a * k + b)],
            pistas: ['Reemplazá la abscisa en la regla.', `Con ${m(`${x} = ${k}`)}, ¿cuánto da?`],
            err: [[0, 'Las coordenadas están al revés: primero va la entrada.'], [1, `Falta sumar ${b}.`]],
            por: `${m(`${a} · ${k} + ${b} = ${a * k + b}`)}.`
          })
        },
        {
          tipo: 'op', ini: [5000, 3000], rnd: () => [1000 * azar(3, 8), 1000 * azar(2, 9)],
          make: (a, b) => ({
            q: `Un club alquila la cancha de 1 a 4 horas enteras y cobra ${mil(a)} por hora más ${mil(b)} fijos. ¿Puede cobrar ${mil(b)} alguna vez?`, ok: 1, ops: ['Sí, cuando se alquila 0 horas', 'No, porque 0 horas no está en el dominio', 'Sí, la primera hora'],
            pistas: [`¿Con cuántas horas la regla da ${mil(b)}?`, '¿Esa cantidad de horas está permitida?'],
            err: [[0, 'La cuenta da eso, pero la cancha se alquila desde 1 hora.'], [2, `La primera hora ya cuesta ${mil(a + b)}.`]],
            por: `Lo menos que cobra es ${mil(a + b)}, por 1 hora.`
          })
        },
        {
          tipo: 'txt', q: `Un micro escolar lleva la cuenta ${m(`${Y} = 40${x} + 20`)}: pasajeros según la cantidad de viajes. Para transportar 150, la ecuación da 3,25 viajes. ¿Qué contestás?`,
          modelo: 'Que hacen falta 4 viajes. Los viajes son enteros: 3,25 resuelve la ecuación, pero no está en el dominio. Con 3 viajes se llega a 140 y faltan 10 pasajeros.',
          mirar: ['Dice que los viajes son enteros.', 'Elige 4 y explica por qué 3 no alcanza.']
        }
      ]
    },
    {
      id: 'pendiente', t: 'La pendiente', sec: 'Sección 2', pag: '135 a 137', antes: ['fija'],
      meta: 'Calcular cuánto cambia la salida por cada unidad de entrada.',
      esencial: [
        ['La pendiente compara dos cambios.', m(`${a_} = ${fr('cambio de la salida', 'cambio de la entrada')}`)],
        ['Con dos puntos de la recta alcanza.', `Entre ${par(2, 11)} y ${par(6, 21)}: ${m(`${fr('21 − 11', '6 − 2')} = 2,5`)}.`],
        ['Da lo mismo qué puntos elijas.', 'La parte fija está al principio y al final: en la resta se va.'],
        ['Para comparar dos pendientes, tienen que estar en las mismas unidades.', '']
      ],
      fig: () => plano({ ex: [6, 1, 'metros'], ey: [24, 4, 'miles de $'], alto: 170, trazos: [[[[0, 6], [6, 21]]], [[[2, 11], [6, 11], [6, 21]], 'eje']], puntos: [[2, 11, '', -9], [6, 21, '', -9]], rot: 'De 2 a 6 metros, el costo sube de 11 a 21 miles de pesos' }),
      ejemplo: {
        t: 'Un taller cobra $11.000 por 2 m de cinta y $21.000 por 6 m. ¿Cuánto cobra por cada metro más?',
        pasos: [
          ['21.000 − 11.000 = 10.000', 'Cambio de la salida.'],
          ['6 − 2 = 4', 'Cambio de la entrada.'],
          [`${fr(10000, 4)} = 2.500`, '$2.500 por metro. Esa es la pendiente.']
        ]
      },
      cuidado: `No alcanza con dividir ${m(fr(21000, 6))}. Ahí se mezcla la parte fija: hay que dividir los cambios.`,
      videos: [['pendiente', 'La pendiente no depende de los puntos']],
      ej: [
        {
          tipo: 'num', ini: [2, 7, 5, 16], rnd: () => { const a = azar(2, 8), b = azar(1, 12), p = azar(1, 5), q = p + azar(2, 5); return [p, a * p + b, q, a * q + b]; },
          make: (p, u, q, v) => ({
            q: `¿Cuál es la pendiente de la recta que pasa por ${par(p, u)} y ${par(q, v)}?`, r: (v - u) / (q - p),
            pistas: ['¿Cuánto cambia la salida? ¿Cuánto cambia la entrada?', m(fr(`${v} − ${u}`, `${q} − ${p}`))],
            err: [[v - u, `Eso es lo que sube en ${q - p} unidades. ¿Cuánto sube en una?`], [q - p, 'Eso es lo que cambia la entrada.'], ...((q - p) % (v - u) ? [] : [[(q - p) / (v - u), 'Dividiste al revés.']])].filter(z => z[0] !== (v - u) / (q - p)),
            por: `${m(`${fr(v - u, q - p)} = ${(v - u) / (q - p)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2.5, 9, 3, 7], rnd: () => { const p = azar(1, 5); return [elegir(1.5, 2.5, 3, 4, 0.5), azar(2, 20), p, p + 2 * azar(1, 4)]; },
          make: (a, b, p, q) => ({
            q: `En ${m(regla(a, b))}, ¿cuánto aumenta la salida cuando ${x} pasa de ${p} a ${q}?`, r: a * (q - p),
            pistas: ['No hace falta calcular las dos salidas.', `Son ${q - p} saltos de ${n(a)}.`],
            err: [[a * (q - p) + b, `Los ${b} fijos están al principio y al final: no forman parte del cambio.`], [a * q + b, `Esa es la salida para ${q}.`]],
            por: `${m(`${q - p} · ${n(a)} = ${n(a * (q - p))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 0, 2, 12], rnd: () => { const a = elegir(1, 2, 3, 4), b = 2 * azar(0, 3); return [a, b]; },
          make: (a, b) => { const M = Math.max(8, 4 * a + b), P = M > 12 ? 4 : 2, t = Math.ceil(M / P) * P; return {
            q: '¿Cuál es la pendiente de esta recta?' + plano({ ex: [4, 1, 'x'], ey: [t, P, 'y'], alto: 160, trazos: [[[[0, b], [4, 4 * a + b]]]], puntos: [[0, b, ''], [4, 4 * a + b, par(4, 4 * a + b), -9, -6]], rot: 'Recta para leer la pendiente' }), r: a,
            pistas: ['Elegí dos puntos que se lean bien.', `De ${par(0, b)} a ${par(4, 4 * a + b)}: avanza 4 y sube ${4 * a}.`],
            err: [[4 * a, 'Eso sube al avanzar 4.'], [4 * a + b, 'Esa es la salida del último punto.'], [b, `Esa es la ordenada al origen.`]].filter(z => z[0] !== a),
            por: `${m(`${fr(4 * a, 4)} = ${a}`)}.`
          }; }
        },
        {
          tipo: 'op', ini: [2, 3, 3, 5], rnd: () => { let p, q, u, v; do { p = azar(1, 5); q = azar(2, 7); u = azar(1, 5); v = azar(2, 7); } while (p * v <= u * q || p === u && q === v); return elegir([p, q, u, v], [u, v, p, q]); },
          make: (p, q, u, v) => { const w = p * v > u * q ? 0 : 1; return {
            q: `La rampa A sube ${p} por cada ${q} que avanza. La B sube ${u} por cada ${v}. ¿Cuál es más empinada?`, ok: w, ops: ['A', 'B', 'Son iguales'],
            pistas: ['Escribí las dos pendientes como fracción.', `Compará ${m(fr(p, q))} y ${m(fr(u, v))} con el mismo denominador.`],
            err: [[1 - w, `Compará los cocientes: ${m(`${fr(p * v, q * v)}`)} y ${m(`${fr(u * q, q * v)}`)}.`], [2, `${m(fr(p, q))} y ${m(fr(u, v))} no son equivalentes.`]],
            por: `${m(`${fr(p, q)} = ${fr(p * v, q * v)}`)} y ${m(`${fr(u, v)} = ${fr(u * q, q * v)}`)}: es más empinada la ${w ? 'B' : 'A'}.`
          }; }
        },
        {
          tipo: 'txt', q: 'Un taller cobra $11.000 por 2 m y $21.000 por 6 m. ¿Por qué al restar los dos importes desaparece el cargo fijo?',
          modelo: 'Porque está en los dos importes. 11.000 son 6.000 fijos más 5.000 de cinta, y 21.000 son 6.000 fijos más 15.000 de cinta. Al restar, 6.000 − 6.000 da 0 y queda solo la diferencia de cinta: 10.000 por 4 metros.',
          mirar: ['Dice que la parte fija está en los dos.', 'Concluye que el cambio sale solo de los metros.']
        }
      ]
    },
    {
      id: 'datos', t: 'Función lineal a partir de dos puntos', sec: 'Sección 3', pag: '137 y 138', antes: ['usar', 'pendiente'],
      meta: 'Reconstruir la regla: primero la pendiente, después la parte fija.',
      esencial: [
        ['Primero, la pendiente.', 'Con los cambios entre los dos datos.'],
        ['Después, la parte fija, con una ecuación.', 'Reemplazás uno de los datos en la regla.'],
        ['Comprobás con el otro dato.', ''],
        ['Es un modelo: supone que el ritmo no cambia.', 'Y vale solo en su dominio.']
      ],
      ejemplo: {
        t: `Encontrar la regla que pasa por (4; 17) y (8; 29)`,
        pasos: [
          [`${fr('29 − 17', '8 − 4')} = 3`, 'La pendiente.'],
          [`3 · 4 + ${b_} = 17`, 'Reemplazamos el primer dato.'],
          [`12 + ${b_} = 17`, 'Calculamos.'],
          [`${b_} = 5`, 'Restamos 12 en los dos miembros.'],
          [`${Y} = 3${x} + 5`, 'La regla.'],
          ['3 · 8 + 5 = 29', 'Comprobamos con el segundo dato.']
        ]
      },
      cuidado: 'La parte fija no es la salida del primer dato. En el ejemplo, 17 corresponde a la entrada 4, no a la 0.',
      videos: [['dos-datos-una-regla', 'Dos datos y una regla']],
      ej: [
        {
          tipo: 'num', ini: [3, 5, 2, 6], rnd: () => { const p = azar(1, 4); return [azar(2, 7), azar(1, 12), p, p + azar(2, 5)]; },
          make: (a, b, p, q) => ({
            q: `Una recta pasa por ${par(p, a * p + b)} y ${par(q, a * q + b)}. Encontrá su pendiente y su ordenada al origen.`, r: [a, b], rot: ['Pendiente', 'Ordenada al origen'],
            pistas: [`Pendiente: ${m(fr(`${a * q + b} − ${a * p + b}`, `${q} − ${p}`))}.`, `Reemplazá un punto: ${m(`${a} · ${p} + ${b_} = ${a * p + b}`)}.`],
            err: [[[a, a * p + b], `${a * p + b} es la salida para ${p}, no para 0.`], [[b, a], 'Están al revés.']],
            por: `${m(`${fr(a * (q - p), q - p)} = ${a}`)} y ${m(`${a * p} + ${b_} = ${a * p + b}`)}, así que ${m(`${b_} = ${b}`)}. Comprobación: ${m(`${a} · ${q} + ${b} = ${a * q + b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 9, 1, 5, 3], rnd: () => { const p = azar(1, 3), q = p + azar(3, 5); return [azar(2, 9), azar(3, 20), p, q, azar(p + 1, q - 1)]; },
          make: (a, b, p, q, c) => ({
            q: `Una fábrica tenía ${a * p + b} piezas a las ${p} h y ${a * q + b} a las ${q} h. Si el ritmo es siempre el mismo, ¿cuántas tenía a las ${c} h?`, r: a * c + b,
            pistas: ['¿Cuántas piezas se agregan por hora?', `Se agregan ${a} por hora. Partí de las ${a * p + b} que había a las ${p}.`],
            err: [[a * c, 'Falta la parte fija: no se empezó de 0.']],
            por: `${m(`${a * p + b} + ${c - p} · ${a} = ${a * c + b}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 17, 6], rnd: () => { const a = azar(2, 5); return [a, azar(5, 20), azar(4, 7)]; },
          make: (a, b, q) => ({
            q: `Un modelo lineal da ${a + b} en 1 y ${2 * a + b} en 2. Se mide ${a * q + b + 1} en ${q}. ¿El registro coincide con el modelo?`, ok: 1, ops: ['Sí', `No: el modelo da ${a * q + b}`, `No: el modelo da ${a * q}`],
            pistas: ['¿Cuánto sube por cada unidad?', `Sube ${a}. De 2 a ${q} hay ${q - 2} saltos.`],
            err: [[0, 'Calculá la salida que da el modelo.'], [2, 'Olvidaste la parte fija.']],
            por: `${m(`${2 * a + b} + ${q - 2} · ${a} = ${a * q + b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2500, 6000, 2, 6], rnd: () => { const p = azar(1, 4); return [500 * azar(2, 9), 1000 * azar(2, 9), p, p + azar(2, 5)]; },
          make: (a, b, p, q) => ({
            q: `Un envío de ${p} kg cuesta ${mil(a * p + b)} y uno de ${q} kg, ${mil(a * q + b)}. Hay un cargo fijo y un precio por kilo. ¿Cuántos pesos vale cada uno?`, r: [a, b], rot: ['Por kilo', 'Cargo fijo'],
            pistas: [`${q - p} kg más cuestan ${mil(a * (q - p))} más.`, `Cada kilo cuesta ${mil(a)}. ¿Cuánto de los ${mil(a * p + b)} corresponde a los kilos?`],
            err: [[[b, a], 'Están al revés.'], [[a, a * p + b], `De los ${mil(a * p + b)} hay que descontar los ${p} kg.`]],
            por: `Por kilo: ${m(`${fr(a * (q - p), q - p)} = ${n(a)}`)}. Fijo: ${m(`${n(a * p + b)} − ${n(a * p)} = ${n(b)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Un caminante llevaba 17 km a las 4 h y 29 km a las 8 h. La regla da 5 km a las 0 h. ¿Podés asegurar que empezó en el kilómetro 5?',
          modelo: 'No. Los datos son de las 4 y las 8 h. El 5 completa la regla, pero solo sirve si el ritmo fue el mismo desde el comienzo. Nadie midió a las 0 h: esa entrada puede estar fuera del dominio del modelo.',
          mirar: ['Distingue los datos de lo que se calcula con la regla.', 'Nombra la suposición del ritmo uniforme o el dominio.']
        }
      ]
    },
    {
      id: 'baja', t: 'Función lineal con pendiente negativa', sec: 'Sección 4', pag: '139 y 140', antes: ['pendiente'], neg: true,
      meta: 'Interpretar una pendiente negativa y resolver con ella.',
      esencial: [
        ['Si la salida baja, la pendiente es negativa.', `Un tanque que pierde 2 L por minuto tiene pendiente −2.`],
        ['Es el cambio lo que es negativo, no la cantidad.', 'El tanque tiene 10 L: un número positivo.'],
        ['La recta baja de izquierda a derecha.', ''],
        ['Restá siempre en el mismo orden arriba y abajo.', `De ${par(1, 16)} a ${par(4, 10)}: ${m(`${fr('10 − 16', '4 − 1')} = −2`)}.`]
      ],
      fig: () => plano({ ex: [9, 1, 'minutos'], ey: [18, 2, 'litros'], alto: 170, trazos: [[[[0, 18], [6, 6]]]], puntos: [[0, 18, '', 9], [1, 16, ''], [4, 10, ''], [6, 6, '']], rot: 'El volumen baja de 18 litros a 6 litros en 6 minutos' }),
      ejemplo: {
        t: `Un depósito tiene 18 L y pierde 2 L por minuto. ¿Cuándo tiene 12 L?`,
        pasos: [
          [`18 − 2${t_} = 12`, 'Igualamos la regla a 12.'],
          [`−2${t_} = −6`, 'Restamos 18 en los dos miembros.'],
          [`${t_} = 3`, 'Dividimos los dos miembros por −2.'],
          ['18 − 2 · 3 = 12', 'Comprobamos: a los 3 minutos.']
        ]
      },
      cuidado: 'Que una cantidad baje cuando la otra sube no la hace inversamente proporcional. En el depósito, tiempo por volumen no da siempre lo mismo.',
      videos: [['pendiente-negativa', 'Un tanque que se vacía']],
      ej: [
        {
          tipo: 'num', ini: [1, 16, 4, 10], rnd: () => { const a = azar(2, 6), p = azar(1, 3), q = p + azar(2, 4), b = a * q + azar(1, 12); return [p, b - a * p, q, b - a * q]; },
          make: (p, u, q, v) => ({
            q: `Un depósito tiene ${u} L en el minuto ${p} y ${v} L en el minuto ${q}. Si pierde siempre lo mismo, ¿cuál es la pendiente, en litros por minuto?`, r: (v - u) / (q - p),
            pistas: ['¿La cantidad sube o baja?', m(fr(`${v} − ${u}`, `${q} − ${p}`))],
            err: [[(u - v) / (q - p), 'El tamaño está bien, pero el volumen baja: la pendiente es negativa.'], [v - u, `Eso cambió en ${q - p} minutos.`]],
            por: `${m(`${fr(s(v - u), q - p)} = ${s((v - u) / (q - p))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12, 2.5, 6], rnd: () => [azar(5, 20), elegir(0.5, 1.5, 2, 2.5, 3), azar(2, 8)],
          make: (b, a, k) => ({
            q: `Una cámara está a ${b} °C y se enfría ${n(a)} °C por minuto. ¿Qué temperatura tiene a los ${k} minutos?`, r: b - a * k, u: '°C',
            pistas: [`¿Cuántos grados baja en ${k} minutos?`, m(`${b} − ${n(a)} · ${k}`)],
            err: [[b + a * k, 'Se enfría: la temperatura baja.'], [a * k, 'Eso es lo que baja.'], [(b - a) * k, 'Primero se multiplica.']].filter(z => z[0] !== b - a * k),
            por: `${m(`${b} − ${n(a)} · ${k} = ${s(b - a * k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30, 4, 5], rnd: () => { const a = azar(2, 6), k = azar(3, 9); return [a * k + azar(2, 20), a, k]; },
          make: (b, a, k) => ({
            q: `Una vela mide ${b} cm y se consume ${a} cm por hora. ¿A las cuántas horas mide ${b - a * k} cm?`, r: k, u: 'h',
            pistas: [m(`${b} − ${a}${t_} = ${b - a * k}`), `Se consumieron ${a * k} cm, a ${a} por hora.`],
            err: [[a * k, `Esos son los centímetros que se consumieron. Falta dividir por ${a}.`]],
            por: `${m(`−${a}${t_} = −${a * k}`)}, así que ${m(`${t_} = ${k}`)}. Comprobación: ${m(`${b} − ${a} · ${k} = ${b - a * k}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3, 20], rnd: () => [azar(2, 6), azar(15, 40)],
          make: (a, b) => ({
            q: `¿Qué cuenta ${m(`${Y} = −${a}${x} + ${b}`)}?`, ok: 0, ops: [`Había ${b} L y salen ${a} L por minuto`, `Había −${a} L y entran ${b} L por minuto`, `Había ${b} L y entran ${a} L por minuto`],
            pistas: [`¿Cuánto vale ${Y} cuando ${m(`${x} = 0`)}?`, '¿Qué signo tiene la pendiente?'],
            err: [[1, `El que multiplica a ${x} es −${a}: ese es el cambio por minuto.`], [2, `La pendiente es −${a}: la cantidad baja.`]],
            por: `Al empezar hay ${b}. Cada minuto cambia −${a}.`
          })
        },
        {
          tipo: 'txt', q: 'Dos depósitos: A pasa de 20 L a 14 L en 3 minutos; B, de 5 L a 11 L en 3 minutos. ¿En qué se parecen y en qué se diferencian sus pendientes?',
          modelo: 'La de A es (14 − 20) dividido 3, que da −2. La de B es (11 − 5) dividido 3, que da 2. Los dos cambian 2 L por minuto, pero A pierde y B gana. Las rectas tienen la misma inclinación, una baja y la otra sube.',
          mirar: ['Calcula −2 y 2.', 'Explica qué significa el signo en cada depósito.']
        }
      ]
    },
    conMat({
      id: 'cruce', t: 'El cruce de dos rectas', sec: 'Sección 4.1', pag: '139 y 140', antes: ['baja'],
      meta: 'Encontrar cuándo dos cantidades son iguales, con el gráfico y con una ecuación.',
      esencial: [
        ['En el punto de cruce, las dos reglas dan lo mismo.', 'Es la misma entrada y la misma salida.'],
        ['El gráfico muestra el lugar aproximado.', 'Sirve para anticipar.'],
        ['La ecuación da el valor exacto.', 'Se igualan las dos reglas y se resuelve.'],
        ['Se comprueba en las dos reglas.', 'Tienen que dar el mismo número.'],
        ['Dos rectas con la misma pendiente y distinto comienzo no se cruzan.', '']
      ],
      fig: () => plano({ ex: [10, 2, 'tiempo (min)'], ey: [80, 20, 'altura (m)'], alto: 170, trazos: [[[[0, 10], [10, 50]], 'gr'], [[[0, 70], [10, 10]], '']], puntos: [[6, 34, 'se cruzan', 10, 4], [0, 10, 'globo', 10, 14], [0, 70, 'dron', 12, -2]], guias: [[6, 34]], rot: 'Dos rectas: el globo sube desde 10 m y el dron baja desde 70 m. Se cruzan a los 6 minutos, a 34 m de altura' }),
      ejemplo: {
        t: 'Un globo está a 10 m y sube 4 m por minuto. Un dron está a 70 m y baja 6 m por minuto. ¿Cuándo están a la misma altura?',
        pasos: [
          ['{10 + 4t} y {70 − 6t}', 'Las alturas del globo y del dron a los {t} minutos.'],
          ['{10 + 4t = 70 − 6t}', 'Igualamos las dos reglas.'],
          ['{10t = 60}', 'Sumamos {6t} y restamos 10 en los dos miembros.'],
          ['{t = 6}', 'Dividimos por 10.'],
          ['10 + 4 · 6 = 34', 'Comprobamos con la otra: 70 − 6 · 6 = 34. A los 6 minutos están a 34 m.']
        ]
      },
      cuidado: 'La solución de la ecuación es la entrada. Para saber la altura hay que reemplazarla en una regla.',
      videos: [['dos-reglas-a-la-vez', '¿Cuándo están a la misma altura?']],
      ej: [
        {
          tipo: 'num', ini: [5, 3, 23, 3, 3], rnd: () => { const t = azar(2, 9), a = azar(2, 9), c = azar(1, 8), b = azar(1, 20); return [b, a, b + (a + c) * t, c, t]; },
          make: (b, a, d, c, t) => ({
            q: `Una planta mide ${b} cm y crece ${a} cm por mes. Una vela larga mide ${d} cm y se acorta ${c} cm por mes de uso. ¿A los cuántos meses miden lo mismo?`, r: t,
            pistas: ['Escribí las dos reglas e igualalas.', `{${b} + ${a}m = ${d} − ${c}m}, y queda {${a + c}m = ${d - b}}.`],
            err: errs(t, [(d - b) / Math.abs(a - c), 'Una crece y la otra baja: se acercan con los dos cambios juntos.'], [d - b, `Esa es la diferencia al principio. Falta dividir por ${a + c}.`], [b + a * t, 'Esa es la medida, no el tiempo.']),
            por: `{${d - b} ÷ ${a + c} = ${t}}. Las dos miden ${b + a * t} cm.`
          })
        },
        {
          tipo: 'num', ini: [2000, 500, 5000, 200], rnd: () => { let q, a, c; do { q = azar(2, 12); a = azar(4, 12) * 100; c = azar(1, 8) * 100; } while (a <= c); const b = azar(1, 8) * 500; return [b, a, b + (a - c) * q, c]; },
          make: (b, a, d, c) => { const q = (d - b) / (a - c); return {
            q: `Un taller cobra $${n(b)} fijos más $${a} por copia. Otro cobra $${n(d)} fijos más $${c} por copia. ¿Con cuántas copias cobran lo mismo?`, r: q,
            pistas: ['Escribí lo que cobra cada uno por {c} copias.', `{${b} + ${a}c = ${d} + ${c}c}. Restá {${c}c} en los dos miembros.`],
            err: errs(q, [(d - b) / (a + c), 'Las dos suben: se restan los cambios, no se suman.'], [d - b, `Falta dividir por la diferencia entre los precios por copia.`], [b + a * q, 'Ese es el importe, no la cantidad de copias.']),
            por: `{${a - c}c = ${d - b}}, y {c = ${q}}.` }; }
        },
        {
          tipo: 'op', ini: [3, 5, 3, 9], rnd: () => { const w = azar(0, 1), a = azar(2, 9), b = azar(1, 9); let c, d; do { c = w ? a : azar(2, 9); d = azar(1, 20); } while (d === b || !w && c === a); return [a, b, c, d]; },
          make: (a, b, c, d) => { const ok = a === c ? 2 : 0; return {
            q: `¿Se cruzan las rectas {y = ${a}x + ${b}} e {y = ${c}x + ${d}}?`, ok, ops: ['Sí, en un punto', 'Sí, en dos puntos', 'No'],
            pistas: ['Compará las pendientes.', 'Si suben lo mismo en cada paso, la diferencia no cambia.'],
            err: [[1, 'Dos rectas distintas no pueden cruzarse dos veces.'], [ok ? 0 : 2, ok ? 'Tienen la misma pendiente: siempre están a la misma diferencia.' : 'Tienen pendientes distintas: en algún momento se cruzan.']],
            por: ok ? `Las dos tienen pendiente ${a}: van siempre a la par.` : `Las pendientes son distintas: ${a} y ${c}.` }; }
        },
        {
          tipo: 'num', ini: [4, 3, 31], rnd: () => { const t = azar(2, 8), a = azar(2, 9), b = azar(1, 20); return [t, a, b + a * t]; },
          make: (t, a, y) => ({
            q: `Dos rectas se cruzan en {x = ${t}}. Una es {y = ${a}x + ${y - a * t}}. ¿Cuál es la ordenada del punto de cruce?`, r: y,
            pistas: ['El punto de cruce está en las dos rectas. Alcanza con una regla.', `{${a} · ${t} + ${y - a * t}}`],
            err: errs(y, [t, 'Esa es la abscisa.'], [a * t, `Falta sumar ${y - a * t}.`], [y - a * t, 'Esa es la ordenada al origen.']),
            por: `{${a} · ${t} + ${y - a * t} = ${y}}`
          })
        },
        {
          tipo: 'txt', q: 'En un gráfico, el cruce de dos rectas parece estar en {t = 2,5}. La ecuación da {t = 2,4}. ¿Con cuál te quedás? ¿Para qué sirvió el gráfico?',
          modelo: 'Con 2,4: la ecuación da el valor exacto, y se comprueba reemplazando en las dos reglas. El gráfico sirvió para anticipar y para controlar: si la ecuación hubiera dado 24, se notaría que hubo un error.',
          mirar: ['Elige la ecuación para el valor exacto.', 'Dice que el gráfico sirve para anticipar o controlar.']
        }
      ]
    })
  ],

  diag: [
    { t: 'fija', q: 'Un club cobra $5.000 de inscripción y $2.000 por clase. ¿Qué regla da el total de x clases, en miles de pesos?'.replace('de x', 'de ' + x), ok: 2, ops: [m(regla(5, 2)), m(`${Y} = 7${x}`), m(regla(2, 5))], err: { 0: 'Lo que se repite en cada clase son los 2, no los 5.', 1: 'La inscripción se paga una sola vez.' } },
    { t: 'fija', q: `¿Cuál es la pendiente de ${m(`${Y} = 8 + 3${x}`)}?`, ok: 1, ops: ['8', '3', '11'], err: { 0: 'Ese es el valor fijo: la ordenada al origen.', 2: `La pendiente es solo el número que multiplica a ${x}.` } },
    { t: 'usar', q: `¿Para qué valor de ${x} la salida de ${m(regla(4, 3))} es 23?`, ok: 0, ops: ['5', '95', '20'], err: { 1: 'Usaste 23 como entrada. Es la salida.', 2: `20 es 4${x}. Falta dividir por 4.` } },
    { t: 'usar', q: `¿El punto ${par(3, 7)} está en la recta ${m(regla(2, 1))}?`, ok: 0, ops: [`Sí, porque ${m('2 · 3 + 1 = 7')}`, 'No', 'No se puede saber sin el gráfico'], err: { 1: 'Reemplazá: 2 · 3 + 1 es 7.', 2: 'Alcanza con la regla: reemplazá la abscisa.' } },
    { t: 'pendiente', q: `Una recta pasa por ${par(1, 5)} y ${par(4, 14)}. ¿Cuál es su pendiente?`, ok: 1, ops: ['9', '3', '3,5'], err: { 0: '9 es lo que sube al avanzar 3. ¿Cuánto sube al avanzar 1?', 2: 'Dividiste 14 por 4. Hay que dividir los cambios.' } },
    { t: 'pendiente', q: 'De 2 a 5 horas, un costo sube de $10.000 a $16.000. ¿Cuánto sube por hora?', ok: 2, ops: ['$6.000', '$3.200', '$2.000'], err: { 0: 'Eso sube en 3 horas.', 1: 'Dividiste 16.000 por 5. Ahí se mezcla la parte fija.' } },
    { t: 'datos', q: `Una recta tiene pendiente 4 y pasa por ${par(2, 11)}. ¿Cuál es su ordenada al origen?`, ok: 0, ops: ['3', '11', '19'], err: { 1: '11 es la salida para 2, no para 0.', 2: 'Para ir de 2 a 0 hay que retroceder: la salida baja 8.' } },
    { t: 'datos', q: `¿Qué regla pasa por ${par(1, 5)} y ${par(3, 9)}?`, ok: 2, ops: [m(regla(4, 1)), m(regla(3, 2)), m(regla(2, 3))], err: { 0: 'Con 3 da 13, no 9.', 1: 'Con 3 da 11, no 9.' } },
    { t: 'baja', q: 'Un tanque pasa de 20 L a 12 L en 4 minutos, siempre al mismo ritmo. ¿Cuál es la pendiente?', ok: 1, ops: ['2', '−2', '−8'], err: { 0: 'El volumen baja: el cambio es negativo.', 2: 'Eso baja en 4 minutos.' } },
    { t: 'baja', q: `Si ${m(`${V}(${t_}) = 30 − 5${t_}`)}, ¿cuánto vale ${m(`${V}(4)`)}?`, ok: 0, ops: ['10', '100', '50'], err: { 1: 'Primero se multiplica 5 · 4 y después se resta.', 2: 'Sumaste. La cantidad baja 5 por cada unidad de tiempo.' } },
    ...conMat([
    { t: 'cruce', q: 'Una cantidad es {20 + 3t} y otra, {50 − 2t}. ¿Qué ecuación dice cuándo son iguales?', ok: 2, ops: ['{20 + 3t = 0}', '{20 + 3t + 50 − 2t = 0}', '{20 + 3t = 50 − 2t}'], err: { 0: 'Esa dice cuándo la primera vale 0.', 1: 'No se suman: se igualan.' } },
    { t: 'cruce', q: 'Dos rectas se cruzan en (4; 11). ¿Qué quiere decir?', ok: 0, ops: ['Con entrada 4, las dos dan 11', 'Con entrada 11, las dos dan 4', 'Las dos empiezan en 4'], err: { 1: 'Primero va la entrada y después la salida.', 2: 'Donde empiezan se lee con entrada 0.' } }
    ])
  ],

  examen: [
    {
      temas: ['fija', 'usar'], q: ['Una pista de patinaje cobra $5.000 de entrada y $2.000 por cada media hora.', ['Escribí la regla. Decí qué representa cada letra.', '¿Es una proporcionalidad? Justificá.', '¿Cuántas medias horas se pueden pagar con $17.000?']],
      res: [`<b>a)</b> ${m(`${Y} = 2.000${x} + 5.000`)}. ${x} es la cantidad de medias horas; ${Y}, el importe en pesos.`, '<b>b)</b> No: con 1 media hora se pagan $7.000 y con 2, $9.000, que no es el doble. La entrada se paga una sola vez.', `<b>c)</b> ${m(`2.000${x} + 5.000 = 17.000`)}, ${m(`2.000${x} = 12.000`)}, ${m(`${x} = 6`)}.`],
      si: 'En b usa un ejemplo con números o habla de la parte fija.', no: 'En c, dividir 17.000 por 2.000 sin descontar la entrada.'
    },
    {
      temas: ['pendiente'], q: ['Una recta pasa por (1; 6), (3; 12) y (7; 24).', ['Calculá la pendiente con los dos primeros puntos y después con los dos últimos.', '¿Por qué da lo mismo?']],
      res: [`<b>a)</b> ${m(`${fr('12 − 6', '3 − 1')} = 3`)} y ${m(`${fr('24 − 12', '7 − 3')} = 3`)}.`, `<b>b)</b> Porque la salida cambia 3 por cada unidad de ${x}, en cualquier tramo. La parte fija está en las dos salidas y se va al restar.`],
      si: 'Divide el cambio de la salida por el de la entrada.', no: `Calcular ${m(`${fr(12, 3)} = 4`)}: eso no compara cambios.`
    },
    {
      temas: ['datos'], q: ['Una planta medía 14 cm el día 3 y 24 cm el día 8. Suponé que creció siempre lo mismo.', ['Encontrá la regla y comprobala con los dos datos.', '¿Cuánto medía el día 5?', '¿Podés usar la regla para el día 300?']],
      res: [`<b>a)</b> ${m(`${fr('24 − 14', '8 − 3')} = 2`)}; ${m(`2 · 3 + ${b_} = 14`)}, así que ${m(`${b_} = 8`)}. La regla es ${m(`${Y} = 2${x} + 8`)}. Comprobación: ${m('2 · 8 + 8 = 24')}.`, `<b>b)</b> ${m('2 · 5 + 8 = 18')} cm.`, '<b>c)</b> No sin otra suposición: daría más de 6 metros. El modelo vale cerca de los días medidos.'],
      si: 'Comprueba con el dato que no usó para hallar la parte fija.', no: `Escribir ${m(`${Y} = 2${x} + 14`)}: 14 es la altura del día 3, no la del día 0.`
    },
    {
      temas: ['baja', 'usar'], q: ['Un celular tiene 90 % de batería y gasta 15 % por hora, siempre igual.', ['Escribí la regla y su pendiente.', '¿Cuánta batería queda a las 4 horas?', '¿Cuándo se queda sin batería? ¿Hasta qué hora vale la regla?']],
      res: [`<b>a)</b> ${m(`${Y} = 90 − 15${x}`)}. La pendiente es −15: baja 15 puntos por hora.`, `<b>b)</b> ${m('90 − 15 · 4 = 30')}: queda 30 %.`, `<b>c)</b> ${m(`90 − 15${x} = 0`)} da ${m(`${x} = 6`)}. La regla vale de 0 a 6 horas: después daría una carga negativa, que no tiene sentido.`],
      si: 'Dice que el signo de la pendiente indica que baja.', no: 'En c, seguir usando la regla después de las 6 horas.'
    },
    {
      temas: ['fija'], q: [`En los mismos ejes, dibujá ${m(`${Y} = 2${x}`)} y ${m(`${Y} = 2${x} + 3`)} para ${x} de 0 a 5.`, ['¿Qué tienen en común y en qué se diferencian?', '¿Se cruzan en algún punto? Explicá sin mirar el dibujo.']],
      res: ['<b>a)</b> Tienen la misma pendiente, así que la misma inclinación. La segunda está siempre 3 más arriba y corta el eje vertical en 3.', '<b>b)</b> No: para cualquier entrada, la segunda da 3 más. Nunca pueden dar lo mismo.'],
      si: 'En b argumenta para cualquier entrada.', no: 'En b, decir "en mi dibujo no se cruzan".'
    },
    {
      temas: ['pendiente', 'usar'], q: ['Dos planes de internet: A cuesta $8.000 fijos más $1.000 por giga; B, $2.000 por giga, sin cargo fijo.', ['¿Cuál conviene para 5 gigas?', '¿Con cuántos gigas cuestan lo mismo?']],
      res: ['<b>a)</b> A cuesta 1.000 · 5 + 8.000 = 13.000 y B, 2.000 · 5 = 10.000. Conviene B.'.replace('1.000 · 5 + 8.000 = 13.000', m('1.000 · 5 + 8.000 = 13.000')).replace('2.000 · 5 = 10.000', m('2.000 · 5 = 10.000')), `<b>b)</b> ${m(`1.000${x} + 8.000 = 2.000${x}`)}. Restamos ${m(`1.000${x}`)} en los dos miembros: ${m(`8.000 = 1.000${x}`)}, así que ${m(`${x} = 8`)}. Con 8 gigas, los dos cuestan $16.000.`],
      si: 'Comprueba reemplazando en los dos planes.', no: 'Elegir B siempre "porque no tiene cargo fijo".'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[9].resumen = {
  fija: [
    ['Una parte fija y otra que cambia', 'Hay algo que ya está al principio y algo que se agrega siempre igual.', 'Un tanque tiene 12 litros y cada recipiente le agrega 4: {y = 4x + 12}.', '{y = ax + b}', 'Se llama función lineal. Su gráfico es una recta.'],
    ['El número que multiplica a la x', 'Dice cuánto cambia {y} cada vez que {x} aumenta 1. Se llama pendiente.', 'En {y = 4x + 12}, la pendiente es 4: cada recipiente agrega 4 litros.', 'La pendiente es {a}.', ''],
    ['El número suelto', 'Es lo que vale {y} cuando {x} es 0. Se llama ordenada al origen.', 'En {y = 4x + 12}, al principio hay 12 litros. La recta corta el eje vertical en 12.', 'La recta pasa por {(0; b)}.', ''],
    ['Si no hay parte fija', 'Es una proporcionalidad: la recta pasa por el (0; 0).', '{y = 4x}: el doble de recipientes da el doble de litros.', 'Si {b = 0}, queda {y = ax}.', 'Con parte fija, el doble de {x} no da el doble de {y}.']
  ],
  usar: [
    ['Tengo x, busco y', 'Poné el número en lugar de la {x} y hacé la cuenta.', 'En {y = 3x + 5}, con {x = 4}: {3 · 4 + 5 = 17}.', 'Si {x = p}, entonces {y = ap + b}.', ''],
    ['Tengo y, busco x', 'Sacá la parte fija y después dividí.', 'En {y = 3x + 5}, si {y = 17}:<br>{3x + 5 = 17}<br>{3x = 12}<br>{x = 4}', 'Si {ax + b = c}, entonces {x = [c − b/a]}.', 'Volvé al problema: si {x} cuenta personas, no puede dar 4,5.'],
    ['¿El punto está en la recta?', 'Poné la {x} del punto en la regla. Si te da su {y}, está.', '(4; 17) está en la recta de {y = 3x + 5}, porque {3 · 4 + 5 = 17}.', '{(p; q)} está en la recta cuando {q = ap + b}.', '']
  ],
  pendiente: [
    ['Calcular la pendiente', 'Dividí lo que cambió {y} por lo que cambió {x}.', 'De (2; 11) a (6; 21), {y} subió 10 y {x} avanzó 4: {[21 − 11/6 − 2] = [10/4] = 2,5}.', '{a = [y_2 − y_1/x_2 − x_1]}', 'Restá siempre en el mismo orden. Con cualquier par de puntos de la recta da lo mismo.']
  ],
  datos: [
    ['Primero, la pendiente', 'Con los dos datos, dividí lo que cambió {y} por lo que cambió {x}.', 'Datos: (2; 9) y (5; 15). Subió 6 y avanzó 3: {6 ÷ 3 = 2}.', '{a = [y_2 − y_1/x_2 − x_1]}', ''],
    ['Después, la parte fija', 'Poné uno de los datos en la regla y mirá cuánto falta.', 'Con (2; 9): {2 · 2 = 4}, y para llegar a 9 faltan 5. La regla es {y = 2x + 5}.', '{b = y_1 − a · x_1}', 'Comprobá con el otro dato: {2 · 5 + 5 = 15}.']
  ],
  baja: [
    ['Hacia dónde va la recta', 'Pendiente positiva: sube. Pendiente negativa: baja. Pendiente 0: queda horizontal.', 'De (1; 16) a (4; 10), {y} bajó 6 y {x} avanzó 3: {[10 − 16/4 − 1] = −2}. Pierde 2 litros por minuto.', '{a > 0}: sube<br>{a < 0}: baja<br>{a = 0}: no cambia', 'Se mira de izquierda a derecha.']
  ],
  cruce: [
    ['Cuándo son iguales', 'Escribí las dos reglas, igualalas y resolvé la ecuación. Después reemplazá para saber cuánto valen.', '{10 + 4t = 70 − 6t} da {t = 6}, y las dos valen 34.', 'Si {y = ax + b} e {y = cx + d}, el cruce cumple {ax + b = cx + d}.', 'Con la misma pendiente y distinto comienzo, no se cruzan.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[9].figs = { fija: 0, pendiente: 0, baja: 0, cruce: 0 };
