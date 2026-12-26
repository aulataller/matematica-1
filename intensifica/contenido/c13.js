// Capítulo 13
CAPS[13] = (() => {
const orden = l => [...l].sort((a, b) => a - b);
const suma = l => l.reduce((a, b) => a + b, 0);
const mas = l => l.map(n).join(' + ');
const lista = l => l.map(n).join(', ').replace(/, ([^,]*)$/, ' y $1');
const mediana = l => { const o = orden(l), k = o.length; return k % 2 ? o[(k - 1) / 2] : (o[k / 2 - 1] + o[k / 2]) / 2; };
// Gráfico de sectores: partes en unidades enteras
const sectores = (partes, nombres) => { const N = suma(partes), z = ['g', 'cl', 'b', 'g']; let a = 90, s = ''; partes.forEach((v, i) => { const b = a - v * 360 / N, q = (t, r) => [170 + r * Math.cos(t * Math.PI / 180), 72 - r * Math.sin(t * Math.PI / 180)].map(u => +u.toFixed(1)); s += `<path class="${z[i]}" d="M170 72L${q(a, 62)}A62 62 0 ${v * 360 / N > 180 ? 1 : 0} 1 ${q(b, 62)}Z"/>`; const c = q((a + b) / 2, 36); s += T(c[0], c[1] + 5, nombres[i], 'f'); a = b; }); return svg(340, 144, s, 'Gráfico de sectores'); };
return {
  num: 13, titulo: 'Estadística: gráficos, media, moda y mediana', corto: 'estadística',
  mapa: [['contar'], ['barras', 'partes'], ['alcance', 'media'], ['mediana', 'acumulado']],
  fuera: 'Los pictogramas (sección 3.2, página 190) no tienen ficha propia: si entran, estudialos del libro.',
  previo: 'Este capítulo usa el <a href="#7/porcentaje">porcentaje</a> (capítulo 7) y <a href="#5/equivalentes">comparar fracciones</a> (capítulo 5).',
  pregunta: 'de 30 chicos de un curso respondieron 28, y 21 dijeron que sí. ¿Se puede publicar "el 75 % de la escuela dijo que sí"?',

  temas: [
    {
      id: 'contar', t: 'Unidad, variable, población y muestra', sec: 'Secciones 1 y 2', pag: '188 y 189', antes: [],
      meta: 'Nombrar unidad, variable, población y muestra, y armar una tabla de frecuencias.',
      esencial: [
        ['Unidad: lo que se mira de a uno.', 'Cada bicicleta, cada estudiante.'],
        ['Variable: lo que se anota de cada unidad.', 'Cualitativa si es una categoría; cuantitativa si es un número que cuenta o mide.'],
        ['Población: todas las unidades que interesan.', 'Muestra: las que se miraron.'],
        ['Frecuencia: cuántas veces aparece cada categoría.', ''],
        ['Las frecuencias suman el total solo si cada unidad cae en una categoría y en una sola.', 'Si alguien puede marcar dos, suman más.']
      ],
      fig: () => tabla(['Transporte', 'Frecuencia'], [['A pie', 12], ['Colectivo', 9], ['Bicicleta', 4], ['Total', 25]]),
      ejemplo: {
        t: 'Se preguntó a 25 estudiantes de una escuela cómo llegan. ¿Qué es cada cosa?',
        pasos: [
          ['Unidad', 'Cada estudiante.'],
          ['Variable', 'Cómo llega. Es cualitativa: se anota con palabras.'],
          ['Población y muestra', 'Todos los estudiantes de la escuela; los 25 que respondieron.'],
          ['12 + 9 + 4 = 25', 'Suman el total porque cada quien eligió una sola respuesta.']
        ]
      },
      cuidado: 'Un dato que falta no es un cero. Si no sabemos cuántos libros leyó alguien, anotar 0 es inventar un dato.',
      videos: [['que-se-cuenta', '¿Qué se cuenta?']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 5)],
          make: k => { const [v, ok, w] = [['la cantidad de hermanos', 1, 'Es un número que cuenta.'], ['el club del que es hincha', 0, 'Se anota con el nombre de una categoría.'], ['la altura en centímetros', 1, 'Es un número que mide.'], ['el número de documento', 0, 'Es un número, pero no cuenta ni mide nada: nombra a una persona.'], ['el talle de remera: S, M o L', 0, 'Se anota con una categoría.'], ['los minutos que tarda en llegar', 1, 'Es un número que mide.']][k]; return {
            q: `De cada estudiante se anota ${v}. ¿Qué tipo de variable es?`, ok, ops: ['Cualitativa', 'Cuantitativa', 'Ninguna: es la muestra'],
            pistas: ['¿Cuenta o mide algo?', '¿Tendría sentido sumar esos datos?'],
            err: [[1 - ok, w], [2, 'La muestra es el grupo de estudiantes. Lo que se anota es la variable.']], por: w }; }
        },
        {
          tipo: 'num', ini: [30, 11, 8, 6], rnd: () => { const a = azar(5, 14), b = azar(4, 12), c = azar(2, 9); return [a + b + c + azar(3, 10), a, b, c]; },
          make: (N, a, b, c) => ({
            q: `${N} personas eligieron una sola fruta: ${a} manzana, ${b} banana, ${c} pera y el resto, naranja. ¿Cuál es la frecuencia de naranja?`, r: N - a - b - c,
            pistas: ['Cada persona está en una categoría y en una sola. ¿Cuánto suman las frecuencias?', `Las tres primeras suman ${a + b + c}.`],
            err: [[a + b + c, 'Esas son las que no eligieron naranja.']].filter(z => z[0] !== N - a - b - c),
            por: `${m(`${N} − ${a + b + c} = ${N - a - b - c}`)}.`
          })
        },
        {
          tipo: 'op', ini: [28, 16, 12, 7], rnd: () => { const N = azar(20, 32), a = azar(10, 18), b = azar(8, 14); return [N, a, b, N - a - b + azar(3, 8)]; },
          make: (N, a, b, c) => ({
            q: `En un curso de ${N} estudiantes, ${a} hacen fútbol, ${b} vóley y ${c} natación. Las tres suman ${a + b + c}. ¿Qué pasó?`, ok: 2, ops: ['Hay un error de cuentas', `En el curso hay ${a + b + c} estudiantes`, 'Hay quienes hacen más de un deporte'],
            pistas: ['¿Puede una misma persona estar en dos deportes?', 'Quien hace dos deportes está anotado dos veces.'],
            err: [[0, 'La suma está bien. Lo que se suma son inscripciones, no personas.'], [1, 'Son inscripciones. Una misma persona puede tener más de una.']],
            por: `Las categorías se pisan: ${a + b + c} cuenta inscripciones y ${N}, personas.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Una planilla agrupa edades: "de 0 a 10", "de 10 a 20" y "de 20 a 30". ¿Qué problema tiene?', ok: 1, ops: ['Ninguno', 'El 10 y el 20 entran en dos grupos', 'Faltan los que tienen 15'],
            pistas: ['¿Dónde anotás a alguien de 10 años?', 'Cada edad tiene que caer en un solo grupo.'],
            err: [[0, 'Buscá dónde va alguien de 10 años.'], [2, 'El 15 está en "de 10 a 20".']],
            por: 'Se arregla, por ejemplo, con "de 0 a 9", "de 10 a 19" y "de 20 a 30".'
          })
        },
        {
          tipo: 'txt', q: 'Se quiere saber cuánto duermen los estudiantes de una escuela de 600 y se pregunta a 40. Nombrá la unidad, la variable y de qué tipo es, la población y la muestra.',
          modelo: 'La unidad es cada estudiante. La variable es la cantidad de horas que duerme; es cuantitativa, porque es un número que mide. La población son los 600 estudiantes de la escuela. La muestra, los 40 que respondieron.',
          mirar: ['No confunde la variable con la unidad.', 'La población son los 600, no los 40.']
        }
      ]
    },
    {
      id: 'barras', t: 'Gráficos de barras', sec: 'Sección 3', pag: '190 y 191', antes: ['contar'],
      meta: 'Leer y dibujar barras que conserven las proporciones.',
      esencial: [
        ['El largo de cada barra es proporcional a su frecuencia.', 'El doble de casos, el doble de largo.'],
        ['Por eso el eje empieza en 0.', 'Una frecuencia 0 tiene que medir 0.'],
        ['Si el eje está cortado, las diferencias se ven más grandes.', 'Leé los números, no el largo.'],
        ['Un gráfico completo tiene título, nombres y escala.', 'Se tiene que entender sin el enunciado.']
      ],
      fig: () => columnas([['Papel', 3], ['Tela', 6], ['Plástico', 2]], { max: 8, paso: 2, titulo: 'Cantidad de sobres' }),
      ejemplo: {
        t: 'Un gráfico empieza en 10. La barra A llega a 12 y la B, a 14. ¿B es el doble?',
        pasos: [
          ['12 − 10 = 2', 'Lo que se ve de A.'],
          ['14 − 10 = 4', 'Lo que se ve de B: parece el doble.'],
          [`${fr(14, 12)} ≈ 1,17`, 'Los valores completos: B es un 17 % más, no el doble.']
        ]
      },
      cuidado: 'Un eje cortado no es siempre una trampa, pero hay que avisarlo. En un gráfico de barras, conviene empezar en 0.',
      videos: [['barras-desde-cero', 'Barras que no engañan']],
      ej: [
        {
          tipo: 'num', ini: [6, 9, 4, 7], rnd: () => [azar(3, 10), azar(3, 10), azar(2, 10), azar(2, 10)],
          make: (a, b, c, d) => ({
            q: 'El gráfico muestra cuántos libros se prestaron cada día. ¿Cuántos se prestaron en total?' + columnas([['Lun', a], ['Mar', b], ['Mié', c], ['Jue', d]], { max: 10, paso: 2, valores: false, alto: 120 }), r: a + b + c + d,
            pistas: ['Leé en el eje la altura de cada barra.', `El lunes fueron ${a} y el martes, ${b}.`],
            err: [[Math.max(a, b, c, d), 'Ese es el día de más préstamos. Falta sumar los otros.'], [4, 'Esa es la cantidad de días.']].filter(z => z[0] !== a + b + c + d),
            por: `${m(`${a} + ${b} + ${c} + ${d} = ${a + b + c + d}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12, 6], rnd: () => { const k = elegir(0.5, 0.25, 2), a = 4 * azar(2, 6); return [a, a * k]; },
          make: (a, l) => { const b = a + 4; return {
            q: `En un gráfico de barras que empieza en 0, ${a} cajas se dibujan con ${n(l)} cm. ¿Cuántos centímetros mide la barra de ${b} cajas?`, r: b * l / a, u: 'cm',
            pistas: ['¿Cuánto mide cada caja?', m(`${fr(l, a)} = ${n(l / a)}`)],
            err: [[l + 4, `Sumaste 4 cm. Cada caja ocupa ${n(l / a)} cm, no 1.`], [b, 'Esas son las cajas. ¿Cuánto mide cada una en el dibujo?']].filter(z => z[0] !== b * l / a),
            por: `${m(`${b} · ${n(l / a)} = ${n(b * l / a)}`)} cm.`
          }; }
        },
        {
          tipo: 'op', ini: [40, 43, 3], rnd: () => { const e = 10 * azar(2, 9), u = azar(2, 3); return [e, e + u, 3]; },
          make: (e, a, k) => { const b = e + (a - e) * k; return {
            q: `En un gráfico cuyo eje empieza en ${e}, la barra de ${b} se ve el triple de larga que la de ${a}. ¿Cuál es la relación verdadera?`, ok: 0, ops: [`${b} es un poco más que ${a}`, `${b} es el triple de ${a}`, `${b} es el doble de ${a}`],
            pistas: ['Compará los números, no los largos.', `¿Cuánto es el triple de ${a}?`],
            err: [[1, `El triple de ${a} es ${3 * a}. Lo que se ve son ${a - e} y ${b - e} unidades sobre el corte.`], [2, `El doble de ${a} es ${2 * a}.`]],
            por: `La diferencia es de ${b - a} sobre ${a}.`
          }; }
        },
        {
          tipo: 'txt', q: 'En un curso, 8 personas eligieron rock, 14 cumbia, 6 pop y 2 folclore. Dibujá en tu hoja el gráfico de barras y escribí la escala que usaste.',
          modelo: 'Por ejemplo, 0,5 cm por persona: rock 4 cm, cumbia 7 cm, pop 3 cm y folclore 1 cm. El eje empieza en 0, las barras tienen el mismo ancho y el título dice "Música preferida, 30 estudiantes".',
          mirar: ['El eje empieza en 0.', 'Todas las barras usan la misma escala.', 'Tiene título y nombres.']
        }
      ]
    },
    {
      id: 'partes', t: 'Frecuencia relativa y gráficos de sectores', sec: 'Sección 4', pag: '191 a 193', antes: ['contar'],
      meta: 'Comparar grupos de distinto tamaño y repartir la vuelta completa.',
      esencial: [
        ['La frecuencia relativa es la frecuencia dividida por el total.', `2 de 5: ${m(`${fr(2, 5)} = 0,4`)}, un 40 %.`],
        ['Para comparar grupos de distinto tamaño, usá las relativas.', '2 de 5 es una parte mayor que 2 de 10.'],
        ['En un gráfico de sectores, el total es la vuelta: 360°.', 'A cada unidad le toca la misma parte.'],
        ['Para juntar dos grupos, casos con casos y totales con totales.', 'No se promedian los porcentajes.']
      ],
      fig: () => sectores([3, 2, 1], ['A', 'B', 'C']),
      ejemplo: {
        t: 'De 6 piezas, 3 son del tipo A, 2 del B y 1 del C. ¿Qué ángulo le toca a cada tipo?',
        pasos: [
          [`${fr('360°', 6)} = 60°`, 'Lo que le toca a cada pieza.'],
          ['3 · 60° = 180°', 'A: media vuelta.'],
          ['2 · 60° = 120°', 'B.'],
          ['1 · 60° = 60°', 'C.'],
          ['180° + 120° + 60° = 360°', 'Comprobamos: completan la vuelta.']
        ]
      },
      cuidado: 'Al juntar 2 de 5 (40 %) con 2 de 10 (20 %) no queda 30 %. Quedan 4 de 15, un 27 %: el grupo más grande pesa más.',
      videos: [['juntar-dos-grupos', 'Juntar dos grupos'], ['de-la-tira-al-circulo', 'De la tira al círculo']],
      ej: [
        {
          tipo: 'num', ini: [12, 40], rnd: () => { const N = elegir(20, 25, 40, 50, 80, 200), k = azar(1, 19); return [N * k / 20, N].every(Number.isInteger) ? [N * k / 20, N] : [N / 5, N]; },
          make: (a, N) => ({
            q: `En una encuesta a ${N} personas, ${a} respondieron que sí. ¿Qué porcentaje es?`, r: 100 * a / N, u: '%',
            pistas: ['Dividí la cantidad de casos por el total.', m(`${fr(a, N)} = ${n(a / N)}`)],
            err: [[a, `Son ${a} personas. Como el total no es 100, el porcentaje es otro número.`], [100 * (N - a) / N, 'Ese es el porcentaje de quienes no dijeron que sí.']].filter(z => z[0] !== 100 * a / N),
            por: `${m(`${fr(a, N)} = ${n(a / N)}`)}: un ${n(100 * a / N)} %.`
          })
        },
        {
          tipo: 'op', ini: [6, 25, 4, 9], rnd: () => { let a, N, b, M; do { a = azar(3, 9); N = azar(12, 30); b = azar(2, 8); M = azar(5, 11); } while (b >= a || b >= M || Math.abs(a / N - b / M) < .05 || a / N > b / M); return [a, N, b, M]; },
          make: (a, N, b, M) => ({
            q: `En el turno mañana faltaron ${a} de ${N} y en el turno tarde, ${b} de ${M}. ¿En cuál faltó una parte mayor?`, ok: 1, ops: ['En la mañana', 'En la tarde', 'En los dos igual'],
            pistas: ['No alcanza con comparar cuántos faltaron. ¿Sobre cuántos?', `Compará ${m(fr(a, N))} con ${m(fr(b, M))}.`],
            err: [[0, `Faltaron más personas, pero sobre un grupo más grande: ${m(`${fr(a, N)} ≈ ${n(+(a / N).toFixed(2))}`)}.`], [2, `Las fracciones no son equivalentes.`]],
            por: `Mañana: cerca de ${Math.round(100 * a / N)} %. Tarde: cerca de ${Math.round(100 * b / M)} %.`
          })
        },
        {
          tipo: 'num', ini: [8, 3], rnd: () => { const N = elegir(5, 6, 8, 9, 10, 12, 18, 20, 24); return [N, azar(1, N - 1)]; },
          make: (N, a) => ({
            q: `En un gráfico de sectores que representa ${N} votos, ¿cuántos grados ocupa una lista que sacó ${a}?`, r: 360 * a / N, u: '°',
            pistas: ['¿Cuántos grados le tocan a cada voto?', m(`${fr('360°', N)} = ${360 / N}°`)],
            err: [[+(100 * a / N).toFixed(2), 'Ese es el porcentaje. La vuelta completa son 360°.'], [360 / N, 'Eso le toca a un solo voto.']].filter(z => Math.abs(z[0] - 360 * a / N) > 1e-6),
            por: `${m(`${a} · ${360 / N}° = ${360 * a / N}°`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 5, 6, 15], rnd: () => { let M, N, a, b; do { M = elegir(5, 10, 20); N = elegir(10, 15, 20, 30, 40); a = azar(1, M - 1); b = azar(1, N - 1); } while (M === N || ![20, 25, 40, 50].includes(M + N) || a / M === b / N); return [a, M, b, N]; },
          make: (a, M, b, N) => ({
            q: `Un grupo resolvió bien ${a} de ${M} problemas y otro, ${b} de ${N}. Si se juntan los dos registros, ¿qué porcentaje está bien?`, r: 100 * (a + b) / (M + N), u: '%',
            pistas: ['Sumá los aciertos por un lado y los totales por otro.', `Son ${a + b} de ${M + N}.`],
            err: [[+(50 * a / M + 50 * b / N).toFixed(4), 'Promediaste los porcentajes. Eso olvida que los grupos tienen distinto tamaño.']].filter(z => Math.abs(z[0] - 100 * (a + b) / (M + N)) > 1e-6),
            por: `${m(`${fr(`${a} + ${b}`, `${M} + ${N}`)} = ${fr(a + b, M + N)} = ${n((a + b) / (M + N))}`)}: ${n(100 * (a + b) / (M + N))} %.`
          })
        },
        {
          tipo: 'txt', q: 'En una encuesta se puede marcar más de una respuesta. ¿Por qué no sirve un gráfico de sectores? Da un ejemplo.',
          modelo: 'Porque las categorías se pisan y suman más que el total. Si de 10 personas 8 marcan "mate" y 6 "café", son 80 % y 60 %: 140 %. Los sectores tendrían que sumar más de una vuelta. Sirve un gráfico de barras.',
          mirar: ['El ejemplo suma más que el total.', 'Relaciona eso con la vuelta de 360°.']
        }
      ]
    },
    {
      id: 'alcance', t: 'Conclusiones a partir de una muestra', sec: 'Sección 5', pag: '193', antes: ['partes'],
      meta: 'Separar lo que los datos dicen de lo que alguien quiere que digan.',
      esencial: [
        ['Describir: qué pasó en lo que se miró.', 'Siempre se puede, con los totales a la vista: "21 de los 28 que respondieron".'],
        ['Generalizar: extenderlo a toda la población.', 'Hay que justificar cómo se eligió la muestra.'],
        ['Explicar una causa: un registro como estos no alcanza.', 'Que dos cosas pasen juntas no dice que una provoque la otra.'],
        ['Quien no respondió no cuenta como "sí" ni como "no".', '']
      ],
      ejemplo: {
        t: 'De 30 chicos de 1.° A respondieron 28, y 21 dijeron que sí. ¿Qué se puede publicar?',
        pasos: [
          [`${fr(21, 28)} = 0,75`, 'El 75 % de los que respondieron.'],
          ['"21 de los 28 que respondieron en 1.° A dijeron que sí"', 'Se puede: describe el registro.'],
          ['"El 75 % de la escuela"', 'No se puede: solo se preguntó en un curso.']
        ]
      },
      cuidado: 'Una muestra grande tampoco alcanza si está mal elegida. Preguntar en la puerta de una cancha no dice qué deporte prefiere toda la ciudad.',
      videos: [['a-quienes-preguntamos', '¿A quiénes les preguntamos?']],
      ej: [
        {
          tipo: 'op', ini: [12, 4], rnd: () => { const N = azar(8, 25); return [N, azar(2, N - 3)]; },
          make: (N, a) => ({
            q: `Se revisaron ${N} envases de un depósito grande y ${a} estaban rotos. ¿Qué frase está respaldada?`, ok: 2, ops: [`En el depósito hay exactamente ${a} envases rotos`, `Los envases se rompieron por el calor`, `En el depósito hay al menos ${a} envases rotos`],
            pistas: ['¿Se revisó todo el depósito?', '¿Qué puede haber entre los que no se revisaron?'],
            err: [[0, 'Entre los que no se revisaron puede haber más.'], [1, 'El registro no dice nada de las causas.']],
            por: `Esos ${a} están seguros. De los demás no sabemos.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Se quiere saber cuántas horas de deporte hacen los estudiantes de una escuela. ¿Cuál muestra es mejor?', ok: 0, ops: ['50 estudiantes sorteados de la lista completa', '50 estudiantes que salen del entrenamiento', 'Los 50 primeros que quieran contestar por redes'],
            pistas: ['¿Qué grupo se parece más a toda la escuela?', '¿Alguien queda afuera por cómo se elige?'],
            err: [[1, 'Quienes salen de entrenar hacen más deporte que el resto.'], [2, 'Contestan quienes siguen esa red y tienen ganas: puede no parecerse al resto.']],
            por: 'Con el sorteo, cualquiera de la escuela puede salir.'
          })
        },
        {
          tipo: 'num', ini: [30, 24, 18], rnd: () => { const r = elegir(20, 25, 40, 50), k = azar(4, 18); return [r + azar(2, 9), r, Math.round(r * k / 20)]; },
          make: (N, r, a) => ({
            q: `De ${N} personas consultadas, respondieron ${r}, y ${a} dijeron que sí. ¿Qué porcentaje de las que respondieron dijo que sí?`, r: 100 * a / r, u: '%',
            pistas: ['¿Cuál es el total de las que respondieron?', m(fr(a, r))],
            err: [[a, 'Esa es la cantidad de personas.'], [+(100 * (r - a) / r).toFixed(4), 'Ese es el porcentaje de quienes no dijeron que sí.']].filter(z => z[0] !== 100 * a / r),
            por: `${m(`${fr(a, r)} = ${n(a / r)}`)}: ${n(100 * a / r)} %. Las ${N - r} que no respondieron se informan aparte.`
          })
        },
        {
          tipo: 'txt', q: 'Un titular dice: "Quienes desayunan tienen mejores notas: el desayuno mejora las notas". Los datos comparan dos grupos de estudiantes. ¿Qué parte se puede defender?',
          modelo: 'Se puede decir que, en los estudiantes observados, el grupo que desayuna tuvo mejores notas. No se puede decir que el desayuno sea la causa: puede haber otra diferencia entre los grupos, como cuánto duermen o cuánto tiempo tienen.',
          mirar: ['Separa la descripción de la causa.', 'Da otra explicación posible.']
        }
      ]
    },
    {
      id: 'media', t: 'Media y moda', sec: 'Secciones 6.1 y 6.2', pag: '194 y 195', antes: ['partes'],
      meta: 'Calcular la media como un reparto parejo y encontrar la moda.',
      esencial: [
        ['La media es lo que tendría cada dato si el total se repartiera en partes iguales.', 'Sumás todo y dividís por la cantidad de datos.'],
        ['El total no cambia.', 'Por eso, media por cantidad de datos da la suma.'],
        ['La media puede no estar en la lista.', 'Y puede tener coma.'],
        ['La moda es lo que más se repite.', 'Sirve también para categorías. Puede haber más de una.']
      ],
      fig: () => { const v = [2, 2, 6, 6]; let s = ''; v.forEach((k, i) => { for (let j = 0; j < k; j++) s += C(46 + i * 34, 96 - j * 15, 6, j < 4 ? 'n' : 'g'); s += T(46 + i * 34, 122, k, 'f'); }); [4, 4, 4, 4].forEach((k, i) => { for (let j = 0; j < k; j++) s += C(206 + i * 34, 96 - j * 15, 6, i < 2 && j > 1 ? 'g' : 'n'); s += T(206 + i * 34, 122, k, 'f'); }); return svg(340, 130, s + `<line x1="164" y1="66" x2="186" y2="66" ${PUNTA}/>`, 'Los grupos de 6 pasan dos fichas a los de 2: quedan cuatro grupos de 4'); },
      ejemplo: {
        t: 'Media y moda de 3, 5, 3, 8 y 6',
        pasos: [
          ['3 + 5 + 3 + 8 + 6 = 25', 'El total.'],
          [`${fr(25, 5)} = 5`, 'Son cinco datos: a cada uno le tocan 5. Esa es la media.'],
          ['3', 'La moda: aparece dos veces.']
        ]
      },
      cuidado: 'Los ceros cuentan. La media de 0, 4 y 8 es 12 dividido 3, no 12 dividido 2.',
      videos: [['media', 'La media: repartir']],
      ej: [
        {
          tipo: 'num', ini: [4, 7, 9, 12], rnd: () => { let l; do l = Array.from({ length: elegir(4, 5) }, () => azar(1, 15)); while (suma(l) % l.length && suma(l) * 2 % l.length); return l; },
          make: (...l) => ({
            q: `¿Cuál es la media de ${lista(l)}?`, r: suma(l) / l.length,
            pistas: ['Juntá todo y repartí en partes iguales.', `El total es ${suma(l)} y hay ${l.length} datos.`],
            err: [[suma(l), 'Ese es el total. Falta repartirlo.'], [mediana(l), 'Ese es el valor del medio, no el reparto parejo.']].filter(z => z[0] !== suma(l) / l.length),
            por: `${m(`${fr(mas(l), l.length)} = ${fr(suma(l), l.length)} = ${n(suma(l) / l.length)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7, 4, 6, 5, 8], rnd: () => { let M, k, l, z; do { k = 4; M = azar(5, 9); l = [azar(2, 10), azar(2, 10), azar(2, 10)]; z = M * k - suma(l); } while (z < 1 || z > 10); return [M, k, ...l]; },
          make: (M, k0, ...l) => { const k = l.length + 1; return {
            q: `Un estudiante tiene ${lista(l)} en ${k - 1} pruebas. ¿Cuánto necesita en la próxima para que su media sea ${M}?`, r: M * k - suma(l),
            pistas: [`¿Cuánto tienen que sumar las ${k} pruebas?`, `Tienen que sumar ${m(`${k} · ${M} = ${k * M}`)} y ya suman ${suma(l)}.`],
            err: [[M, `Con ${M} no alcanza a compensar lo que falta o sobra en las otras.`]].filter(z => z[0] !== M * k - suma(l)),
            por: `${m(`${k * M} − ${suma(l)} = ${k * M - suma(l)}`)}.`
          }; }
        },
        {
          tipo: 'num', ini: [5, 6, 10], rnd: () => { const k = elegir(4, 5, 8, 10); return [k, azar(4, 20), k * azar(1, 4)]; },
          make: (k, M, s) => ({
            q: `La media de ${k} datos es ${M}. Uno de los datos aumenta ${s} y los demás no cambian. ¿Cuál es la nueva media?`, r: M + s / k,
            pistas: ['¿Cuánto aumenta el total?', `Esos ${s} de más se reparten entre los ${k} datos.`],
            err: [[M + s, `Eso pasaría si todos los datos aumentaran ${s}.`], [M, 'El total cambió, así que la media también.']],
            por: `A cada dato le tocan ${m(`${fr(s, k)} = ${s / k}`)} más: ${m(`${M} + ${s / k} = ${M + s / k}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 5, 5, 8, 9, 5], rnd: () => { const w = azar(1, 9); let o; do o = [azar(1, 9), azar(1, 9), azar(1, 9)]; while (new Set([w, ...o]).size < 4); return mezclar([w, w, w, ...o]); },
          make: (...l) => { const c = v => l.filter(z => z === v).length, w = l.reduce((a, b) => c(b) > c(a) ? b : a); return {
            q: `¿Cuál es la moda de ${lista(l)}?`, r: w,
            pistas: ['¿Qué valor aparece más veces?', `Hay uno que aparece ${c(w)} veces.`],
            err: [[c(w), 'Esa es la cantidad de veces que aparece. La moda es el valor.'], [Math.max(...l), 'Ese es el mayor, no el que más se repite.']].filter(z => z[0] !== w),
            por: `${w} aparece ${c(w)} veces.`
          }; }
        },
        {
          tipo: 'txt', q: 'Cuatro personas llevaron 0, 2, 3 y 7 alfajores. Alguien calcula la media dividiendo por 3 "porque una no llevó". ¿Qué le decís?',
          modelo: 'Que hay que dividir por 4. La media es lo que tendría cada persona si se repartieran los 12 en partes iguales, y son cuatro personas: 3 cada una. El 0 es un dato: dice que llevó ninguno.',
          mirar: ['Divide por 4 y llega a 3.', 'Explica que 0 es un dato, no uno que falta.']
        }
      ]
    },
    {
      id: 'mediana', t: 'La mediana', sec: 'Sección 6.3', pag: '196 y 197', antes: ['media'],
      meta: 'Encontrar el valor del medio y elegir qué resumen conviene.',
      esencial: [
        ['Se ordenan los datos de menor a mayor.', 'La mediana es el que queda en el medio.'],
        ['Si son pares, quedan dos en el medio.', `Se toma la media de esos dos. Con 1, 3, 8 y 12: ${m(`${fr('3 + 8', 2)} = 5,5`)}.`],
        ['Un dato muy alto arrastra la media, pero no la mediana.', 'La mediana mira el lugar, no el tamaño.'],
        ['Si hay un dato muy distinto de los demás, la mediana suele describir mejor.', '']
      ],
      ejemplo: {
        t: 'En un taller, los sueldos son $700.000, $700.000, $800.000, $900.000 y $3.900.000. ¿Qué número los describe mejor?',
        pasos: [
          ['7.000.000', 'La suma, en pesos.'],
          [`${fr(7000000, 5)} = 1.400.000`, 'La media. Cuatro de los cinco cobran bastante menos.'],
          ['800.000', 'La mediana: dos cobran menos y dos, más.'],
          ['La mediana', 'El sueldo más alto arrastró la media.']
        ]
      },
      cuidado: 'Antes de buscar el medio hay que ordenar. En 4, 9, 2, 6 y 3, el del medio de la lista escrita es 2, y la mediana es 4.',
      videos: [['media-y-mediana', 'La media se mueve, la mediana no']],
      ej: [
        {
          tipo: 'num', ini: [8, 3, 12, 5, 8, 1, 10], rnd: () => Array.from({ length: elegir(5, 7) }, () => azar(1, 20)),
          make: (...l) => { const o = orden(l), k = (l.length - 1) / 2; return {
            q: `¿Cuál es la mediana de ${lista(l)}?`, r: o[k],
            pistas: ['Primero ordená los datos de menor a mayor.', `Son ${l.length}: el del medio ocupa el lugar ${k + 1}.`],
            err: [[l[k], 'Ese está en el medio de la lista sin ordenar.'], [+(suma(l) / l.length).toFixed(4), 'Esa es la media.']].filter(z => z[0] !== o[k]),
            por: `Ordenados: ${lista(o)}. El del medio es ${o[k]}.`
          }; }
        },
        {
          tipo: 'num', ini: [8, 3, 12, 5], rnd: () => Array.from({ length: elegir(4, 6) }, () => azar(1, 20)),
          make: (...l) => { const o = orden(l), k = l.length / 2, a = o[k - 1], b = o[k]; return {
            q: `¿Cuál es la mediana de ${lista(l)}?`, r: (a + b) / 2,
            pistas: ['Ordenalos. Quedan dos en el medio.', `Los del medio son ${a} y ${b}.`],
            err: [[a, `En el medio hay dos datos: ${a} y ${b}. Falta promediarlos.`], [b, `En el medio hay dos datos: ${a} y ${b}. Falta promediarlos.`], [+(suma(l) / l.length).toFixed(4), 'Esa es la media de todos los datos.']].filter(z => z[0] !== (a + b) / 2),
            por: `Ordenados: ${lista(o)}. ${m(`${fr(`${a} + ${b}`, 2)} = ${n((a + b) / 2)}`)}.`
          }; }
        },
        {
          tipo: 'op', ini: [2, 5, 7, 9, 12], rnd: () => orden([azar(1, 4), azar(5, 7), azar(8, 10), azar(11, 13), azar(14, 18)]),
          make: (a, b, c, d, e) => ({
            q: `En la lista ${lista([a, b, c, d, e])}, el ${e} se corrige por ${e + 20}. ¿Qué cambia?`, ok: 0, ops: ['La media sube y la mediana no cambia', 'Suben las dos', 'La mediana sube y la media no cambia'],
            pistas: ['¿Cambia el orden de los datos?', '¿Cambia el total?'],
            err: [[1, `El del medio sigue siendo ${c}.`], [2, 'Al revés: cambia el total, así que cambia la media.']],
            por: `La mediana sigue siendo ${c}. La media sube ${m(`${fr(20, 5)} = 4`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Un local vende zapatillas y quiere saber de qué talle le conviene tener más. ¿Qué resumen usa?', ok: 2, ops: ['La media', 'La mediana', 'La moda'],
            pistas: ['¿Qué quiere saber: un reparto, el del medio o el más pedido?', 'Una media de 38,4 no es un talle que se pueda pedir.'],
            err: [[0, 'Puede dar un talle que no existe o que casi nadie usa.'], [1, 'Dice cuál queda en el medio, no cuál se vende más.']],
            por: 'La moda es el talle que más se repite.'
          })
        },
        {
          tipo: 'txt', q: 'Cinco amigos tardaron 10, 12, 11, 13 y 54 minutos en llegar. ¿Qué número describe mejor cuánto tardaron, la media o la mediana? Calculá las dos.',
          modelo: 'La media es 100 dividido 5, o sea 20. La mediana, ordenando 10, 11, 12, 13 y 54, es 12. Cuatro de los cinco tardaron entre 10 y 13: la mediana los describe mejor. El 54 arrastra la media a un valor que nadie tuvo.',
          mirar: ['Calcula 20 y 12.', 'Explica qué efecto tiene el 54.']
        }
      ]
    },
    conMat({
      id: 'acumulado', t: 'Gráficos acumulados', sec: 'Sección 3', pag: '191', antes: ['media'],
      meta: 'Armar un gráfico que cuenta todo lo que hubo hasta cada momento.',
      esencial: [
        ['En un gráfico común, cada barra cuenta lo de su período.', 'Responde cuánto hubo en ese mes.'],
        ['En un gráfico acumulado, cada barra cuenta todo desde el principio.', 'Responde cuánto hubo hasta ese mes.'],
        ['Cada barra es la anterior más lo nuevo.', 'La última muestra el total.'],
        ['Para volver atrás, se resta.', 'Lo de un mes es su barra menos la anterior.']
      ],
      fig: () => columnas([['mar', 4], ['abr', 11], ['may', 13], ['jun', 18]], { max: 20, paso: 5, titulo: 'Libros leídos hasta cada mes', alto: 120, rot: 'Gráfico acumulado: 4 hasta marzo, 11 hasta abril, 13 hasta mayo y 18 hasta junio' }),
      ejemplo: {
        t: 'Un curso leyó 4 libros en marzo, 7 en abril, 2 en mayo y 5 en junio. ¿Cómo es el gráfico acumulado?',
        pasos: [
          ['4', 'Hasta marzo.'],
          ['4 + 7 = 11', 'Hasta abril: lo que había más lo nuevo.'],
          ['11 + 2 = 13', 'Hasta mayo.'],
          ['13 + 5 = 18', 'Hasta junio. Es el total del período.']
        ],
        fin: 'En mayo se leyó poco, y por eso la barra casi no sube.'
      },
      cuidado: 'Una barra acumulada más alta no quiere decir que ese mes haya sido mejor. Fijate cuánto subió.',
      videos: [['hasta-ese-mes', 'En ese mes o hasta ese mes']],
      ej: [
        {
          tipo: 'num', ini: [6, 9, 4], rnd: () => [azar(2, 15), azar(2, 15), azar(2, 15)],
          make: (a, b, c) => ({
            q: `Una biblioteca prestó ${a} películas en enero, ${b} en febrero y ${c} en marzo. En un gráfico acumulado, ¿qué altura tienen las barras de febrero y de marzo?`, r: [a + b, a + b + c], rot: ['Febrero', 'Marzo'],
            pistas: ['Cada barra cuenta todo desde enero.', `Hasta febrero: ${a} + ${b}.`],
            err: [[[b, c], 'Esas son las barras del gráfico común.'], [[a + b, b + c], 'La de marzo también incluye enero.'], [[a + b, a + b], 'Falta sumar lo de marzo.']],
            por: `${a} + ${b} = ${a + b} y ${a + b} + ${c} = ${a + b + c}`
          })
        },
        {
          tipo: 'num', ini: [12, 20, 35, 41, 1], rnd: () => { const a = azar(3, 15), b = a + azar(2, 14), c = b + azar(2, 14); return [a, b, c, c + azar(2, 14), azar(1, 3)]; },
          make: (a, b, c, d, w) => { const l = [a, b, c, d], v = l[w] - l[w - 1], S = ['lunes', 'martes', 'miércoles', 'jueves']; return {
            q: `El gráfico muestra las entradas vendidas hasta cada día. ¿Cuántas se vendieron el ${S[w]}?` + columnas(l.map((q, i) => [S[i], q]), { max: Math.ceil(d / 10) * 10, paso: d > 30 ? 10 : 5, alto: 110, rot: `Acumulado: ${l.join(', ')}` }), r: v,
            pistas: ['La barra incluye los días anteriores.', `${l[w]} − ${l[w - 1]}`],
            err: errs(v, [l[w], `Esas son todas las vendidas hasta el ${S[w]}.`], [l[w - 1], 'Esas son las que ya se habían vendido antes.'], [l[w] + l[w - 1], 'La barra ya incluye lo anterior: hay que restar.']),
            por: `${l[w]} − ${l[w - 1]} = ${v}` }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: w => { const [q, k] = [['¿Cuánta lluvia cayó en lo que va del año?', 1], ['¿En qué mes llovió más?', 0], ['¿Ya se juntaron los $50.000 para el viaje?', 1], ['¿Qué día hubo menos visitas?', 0]][w]; return {
            q: `¿Qué gráfico responde más rápido esta pregunta? "${q}"`, ok: k, ops: ['Uno de barras común', 'Uno acumulado', 'Los dos igual'],
            pistas: ['¿Pregunta por un período o por todo lo que hubo hasta ahora?', '¿Haría falta sumar o restar para contestarla?'],
            err: [[1 - k, k ? 'Con ese hay que sumar todas las barras.' : 'Con ese hay que restar cada barra de la anterior.'], [2, 'En uno se lee directo y en el otro hay que hacer cuentas.']], por: k ? 'Se lee en la última barra.' : 'Se compara el largo de las barras.' }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => ({
            q: ['En un gráfico acumulado, dos barras seguidas tienen la misma altura. ¿Qué pasó en el segundo período?', '¿Una barra de un gráfico acumulado de ventas puede ser más baja que la anterior?', 'En un gráfico acumulado, ¿en qué período hubo más?'][w], ok: [1, 2, 0][w],
            ops: [['Hubo lo mismo que en el primero', 'No hubo nada nuevo', 'Se perdieron datos'], ['Sí, si ese mes se vendió menos', 'Sí, si ese mes no se vendió', 'No'], ['Donde la barra sube más respecto de la anterior', 'En el de la barra más alta', 'En el último']][w],
            pistas: ['Cada barra es la anterior más lo nuevo.', ['¿Cuánto se sumó?', 'Lo nuevo no puede ser menos que 0.', 'Lo de cada período es lo que sube la barra.'][w]],
            err: [[[0, 'En ese caso la barra subiría.'], [2, 'Se sumó 0: es un dato posible.']], [[0, 'Si se vendió algo, aunque sea poco, la barra sube.'], [1, 'Si no se vendió nada, queda igual.']], [[1, 'La más alta es siempre la última: junta todo.'], [2, 'La última junta todo, pero puede haber subido poco.']]][w], por: ['Se sumó 0.', 'Se suma algo o se suma 0: nunca baja.', 'Lo que sube es lo que hubo en ese período.'][w]
          })
        },
        {
          tipo: 'txt', q: 'Una empresa muestra un gráfico con barras que crecen cada mes y dice: "vendemos cada vez más". El gráfico es acumulado. ¿Es cierto lo que dice? ¿Qué mirarías?',
          modelo: 'No se sabe con esa razón. En un gráfico acumulado de ventas, las barras nunca bajan, aunque cada mes se venda menos. Hay que mirar cuánto sube cada barra respecto de la anterior, o pedir el gráfico común.',
          mirar: ['Dice que en un acumulado las barras no bajan.', 'Compara cuánto sube cada una.']
        }
      ]
    })
  ],

  diag: [
    { t: 'contar', q: 'De cada auto de un estacionamiento se anota el color. ¿Cuál es la variable?', ok: 1, ops: ['Cada auto', 'El color', 'El estacionamiento'], err: { 0: 'Cada auto es la unidad: lo que se mira de a uno.', 2: 'De ahí salen los autos. La variable es lo que se anota de cada uno.' } },
    { t: 'contar', q: '¿Cuándo es seguro que las frecuencias sumen el total?', ok: 2, ops: ['Siempre', 'Cuando la muestra es grande', 'Cuando cada unidad está en una sola categoría'], err: { 0: 'Si alguien puede estar en dos categorías, suman más.', 1: 'No depende del tamaño, sino de que las categorías no se pisen.' } },
    { t: 'barras', q: '¿Por qué un gráfico de barras tiene que empezar en 0?', ok: 0, ops: ['Para que el doble de casos se vea el doble', 'Para que entren todas las barras', 'Porque siempre hay algún 0'], err: { 1: 'Las barras entran igual. Lo que cambia es la proporción.', 2: 'No hace falta que haya un dato 0. Importa que el largo sea proporcional.' } },
    { t: 'barras', q: 'En un gráfico que empieza en 50, una barra llega a 52 y otra a 56. ¿La segunda vale el triple?', ok: 1, ops: ['Sí', 'No: vale un poco más', 'No: vale el doble'], err: { 0: 'Se ve el triple porque el eje está cortado. 56 no es el triple de 52.', 2: 'El doble de 52 es 104.' } },
    { t: 'partes', q: 'De 20 fichas, 8 son negras. ¿Qué porcentaje es?', ok: 2, ops: ['8 %', '80 %', '40 %'], err: { 0: 'Sería 8 % si fueran 8 de 100.', 1: `${m(`${fr(8, 20)}`)} no llega a la mitad.` } },
    { t: 'partes', q: 'Un equipo acertó 3 de 5 tiros y otro, 4 de 10. ¿Cuál acertó una parte mayor?', ok: 0, ops: ['El primero', 'El segundo', 'Igual'], err: { 1: 'Acertó más tiros, pero sobre el doble de intentos: 40 % contra 60 %.', 2: '3 de 5 es 60 % y 4 de 10, 40 %.' } },
    { t: 'alcance', q: 'En un curso, el 80 % prefiere el turno mañana. ¿Qué se puede afirmar?', ok: 1, ops: ['Que el 80 % de la escuela prefiere la mañana', 'Que el 80 % de ese curso prefiere la mañana', 'Que a la mañana se aprende más'], err: { 0: 'Solo se preguntó en un curso.', 2: 'El registro habla de preferencias, no de cuánto se aprende.' } },
    { t: 'alcance', q: 'De 25 encuestados, 5 no contestaron. ¿Cómo se los cuenta?', ok: 2, ops: ['Como "no"', 'Como "sí"', 'Aparte: no se sabe'], err: { 0: 'No contestar no es decir que no.', 1: 'No contestar no es decir que sí.' } },
    { t: 'media', q: '¿Cuál es la media de 2, 5, 5 y 8?', ok: 0, ops: ['5', '20', '6'], err: { 1: 'Ese es el total. Falta dividir por 4.', 2: 'Dividiste mal: 20 entre 4 es 5. El 5 repetido cuenta dos veces.' } },
    { t: 'media', q: 'La media de 3 notas es 6. ¿Cuánto suman las tres?', ok: 1, ops: ['6', '18', '2'], err: { 0: '6 es lo que le tocaría a cada una.', 2: 'Hay que multiplicar, no dividir.' } },
    { t: 'mediana', q: '¿Cuál es la mediana de 7, 1, 9, 3 y 4?', ok: 2, ops: ['9', '4,8', '4'], err: { 0: 'Está en el medio de la lista sin ordenar.', 1: 'Esa es la media.' } },
    { t: 'mediana', q: 'En un grupo, un dato es muchísimo más alto que los demás. ¿Qué resumen no se deja arrastrar?', ok: 0, ops: ['La mediana', 'La media', 'Las dos se mueven igual'], err: { 1: 'Lo que le sobra a ese dato se reparte entre todos y la media sube.', 2: 'La mediana depende del orden, no de cuán alto es el mayor.' } },
    ...conMat([
    { t: 'acumulado', q: 'Se vendieron 5 entradas el lunes, 8 el martes y 3 el miércoles. En un gráfico acumulado, ¿qué altura tiene el miércoles?', ok: 2, ops: ['3', '11', '16'], err: { 0: 'Esa es la del gráfico común.', 1: 'Falta sumar también las del lunes.' } },
    { t: 'acumulado', q: 'En un gráfico acumulado, junio marca 40 y julio, 46. ¿Cuánto hubo en julio?', ok: 1, ops: ['46', '6', '86'], err: { 0: 'Eso es todo lo que hubo hasta julio.', 2: 'La barra de julio ya incluye junio.' } }
    ])
  ],

  examen: [
    {
      temas: ['contar'], q: ['En una biblioteca se anotó, para 40 libros devueltos, el género y los días que estuvieron prestados.', ['¿Cuál es la unidad?', 'Nombrá las dos variables y decí de qué tipo es cada una.', 'Si un libro puede tener dos géneros, ¿las frecuencias suman 40?']],
      res: ['<b>a)</b> Cada libro devuelto.', '<b>b)</b> El género, cualitativa; los días de préstamo, cuantitativa.', '<b>c)</b> Pueden sumar más, porque un mismo libro se anota en dos géneros.'],
      si: 'En c explica que las categorías se pisan.', no: 'En a, contestar "40 libros".'
    },
    {
      temas: ['partes', 'barras'], q: ['Se preguntó a 24 personas qué toman a la mañana: 12 mate, 6 café, 4 té y 2 nada.', ['Calculá el porcentaje que toma mate y el que toma café.', 'Calculá los ángulos de un gráfico de sectores.', '¿Cuánto mide cada barra si se dibuja con 0,5 cm por persona?']],
      res: [`<b>a)</b> ${m(fr(12, 24))} y ${m(fr(6, 24))}: el 50 % y el 25 %.`, `<b>b)</b> A cada persona le tocan ${m('360° ÷ 24 = 15°')}: 180°, 90°, 60° y 30°. Suman 360°.`, '<b>c)</b> 6 cm, 3 cm, 2 cm y 1 cm.'],
      si: 'Comprueba que los ángulos completan la vuelta.', no: 'En b, usar los porcentajes como si fueran grados.'
    },
    {
      temas: ['media', 'mediana'], q: ['Siete puestos de feria vendieron 5, 8, 6, 5, 7, 5 y 34 plantas.', ['Calculá la media, la moda y la mediana.', '¿Cuál describe mejor lo que vendió la mayoría? ¿Por qué?', 'Si el 34 se corrige por 6, ¿cuáles cambian? Anticipalo antes de calcular.']],
      res: [`<b>a)</b> Suman 70: la media es ${m(`${fr(70, 7)} = 10`)}. La moda es 5. Ordenados, 5, 5, 5, 6, 7, 8 y 34: la mediana es 6.`, '<b>b)</b> La mediana: seis de los siete vendieron entre 5 y 8. La media, 10, no se parece a ninguno.', `<b>c)</b> Cambia la media: el total baja 28 y la media, ${m(`${fr(28, 7)} = 4`)}; queda en 6. Ordenados, 5, 5, 5, 6, 6, 7 y 8: la moda y la mediana no cambian.`],
      si: 'Ordena antes de buscar la mediana.', no: 'En b, elegir la media "porque usa todos los datos", sin mirar qué hizo el 34.'
    },
    {
      temas: ['alcance'], q: ['En la puerta de un gimnasio se preguntó a 60 personas y 45 dijeron que hacen ejercicio todas las semanas. Un cartel dice: "El 75 % del barrio hace ejercicio".', ['¿De dónde sale el 75 %?', '¿Qué está mal en el cartel?', 'Escribí una frase que se pueda defender.']],
      res: [`<b>a)</b> ${m(`${fr(45, 60)} = 0,75`)}.`, '<b>b)</b> Habla de todo el barrio, pero se preguntó en la puerta de un gimnasio, donde es más fácil encontrar gente que hace ejercicio.', '<b>c)</b> "45 de las 60 personas consultadas en la puerta del gimnasio hacen ejercicio todas las semanas".'],
      si: 'Dice por qué esa muestra no representa al barrio.', no: 'Decir que el problema es la cuenta.'
    },
    {
      temas: ['partes'], q: ['La fábrica Norte revisó 50 piezas y encontró 10 falladas. La Sur revisó 10 y encontró 4.', ['¿Cuál tuvo más fallas? ¿Y una parte mayor?', 'Juntá los dos registros. ¿Qué porcentaje falló?', '¿Por qué no es el promedio de los dos porcentajes?']],
      res: ['<b>a)</b> Más fallas, Norte: 10 contra 4. Una parte mayor, Sur: 40 % contra 20 %.', `<b>b)</b> ${m(`${fr('10 + 4', '50 + 10')} = ${fr(14, 60)}`)}, que es más o menos 23 %.`, '<b>c)</b> El promedio daría 30 %, como si las dos hubieran revisado lo mismo. Norte revisó cinco veces más y pesa más.'],
      si: 'Suma casos con casos y totales con totales.', no: 'En b, contestar 30 % o 60 %.'
    },
    {
      temas: ['barras'], q: ['Una marca muestra dos barras: la suya llega a 96 y la otra a 92. El eje va de 90 a 100.', ['¿Cuántas veces más larga se ve la suya?', '¿Cuál es la relación verdadera?', '¿Qué cambiarías del gráfico?']],
      res: [`<b>a)</b> Se ven 6 y 2: ${m(`${fr(6, 2)} = 3`)} veces.`, `<b>b)</b> ${m(`${fr(96, 92)} ≈ 1,04`)}: un 4 % más.`, '<b>c)</b> El eje: empezarlo en 0, o avisar que está cortado.'],
      si: 'Compara lo que se ve con los valores completos.', no: 'Decir que los datos son falsos.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[13].resumen = {
  contar: [
    ['A quiénes mirás y qué anotás', 'Población: todos los que te interesan.<br>Muestra: los que miraste.<br>Unidad: cada uno.<br>Variable: lo que anotás de cada uno.', 'Querés saber cómo llegan a la escuela 600 estudiantes y les preguntás a 25. La población son los 600; la muestra, los 25; la unidad, cada estudiante; la variable, el transporte.', '', ''],
    ['Frecuencia', 'Es la cantidad de veces que aparece cada respuesta. Si sumás todas, da el total.', '{12 + 9 + 4 = 25}', '', 'Cada estudiante se cuenta una sola vez.']
  ],
  barras: [
    ['El largo de las barras', 'Si hay el doble de casos, la barra mide el doble.', 'Tela tiene 6 y papel, 3: la barra de tela es el doble de alta.', '', 'Para que se cumpla, el eje tiene que empezar en 0.']
  ],
  partes: [
    ['Frecuencia relativa', 'Es qué parte del total representa. Sirve para comparar grupos de distinto tamaño.', '2 de 5: {[2/5] = 0,4 = 40 %}.', '{f_r = [f/N]}: la cantidad dividida por el total', ''],
    ['Gráfico de sectores', 'Toda la torta son 360°. A cada parte le toca la misma fracción del giro.', 'La mitad: {[1/2] · 360° = 180°}. El 40 %: {0,4 · 360° = 144°}.', 'ángulo = {[f/N] · 360°}', ''],
    ['Juntar dos grupos', 'Sumá los casos, sumá los totales y recién ahí dividí.', '2 de 5 y 2 de 10 son 4 de 15: {[4/15]}, cerca de 27 %.', '{f_r = [f_1 + f_2/N_1 + N_2]}', 'Promediar los porcentajes, 40 % y 20 %, daría 30 %. No es lo mismo, porque un grupo es más grande.']
  ],
  alcance: [
    ['Contar lo que pasó', 'De los que miraste podés hablar sin problema.', '"De los 25 que encuestamos, 12 vienen a pie."', '', ''],
    ['Hablar de todos', 'Para decir algo de toda la población, tenés que explicar cómo elegiste la muestra.', 'Si encuestaste solo a quienes bajan del colectivo, no podés decir cómo viene toda la escuela.', '', ''],
    ['Decir que una cosa causa la otra', 'Que dos cosas pasen juntas no prueba que una provoque la otra.', 'En verano se vende más helado y hay más gente en la pileta. El helado no lleva a nadie a la pileta: las dos cosas pasan por el calor.', '', '']
  ],
  media: [
    ['Media o promedio', 'Es lo que le tocaría a cada uno si se repartiera todo en partes iguales. Sumá todo y dividí por la cantidad de datos.', '2, 2, 6 y 6: {[2 + 2 + 6 + 6/4] = [16/4] = 4}.', '{media = [x_1 + x_2 + … + x_n/n]}', 'Puede dar un valor que no aparece en la lista.'],
    ['Volver al total', 'Si sabés la media, multiplicá por la cantidad de datos y tenés la suma.', '4 datos con media 4: {4 · 4 = 16}.', 'media · cantidad de datos = suma', ''],
    ['Moda', 'Es el valor que más se repite.', 'En 2, 2, 5 y 8, la moda es 2.', '', 'Puede haber más de una.']
  ],
  mediana: [
    ['Mediana', 'Ordená los datos de menor a mayor. La mediana es el que queda en el medio.', '1, 3, 4, 8 y 12: la mediana es 4.', '', 'Si no los ordenás, no sirve.'],
    ['Si quedan dos en el medio', 'Sumá esos dos y dividí por 2.', '1, 3, 8 y 12: {[3 + 8/2] = 5,5}.', '', ''],
    ['Cuando un dato es muy distinto', 'La media se corre mucho. La mediana, casi nada.', 'En 1, 3, 8 y 12, la media es 6. Si el 12 pasa a ser 100, la media sube a 28, pero la mediana sigue en 5,5.', '', '']
  ],
  acumulado: [
    ['Todo hasta acá', 'Cada barra es la anterior más lo nuevo.', '4, 7, 2 y 5 libros por mes dan barras de 4, 11, 13 y 18.', '', 'Para saber lo de un mes, restá la barra anterior: 13 − 11 = 2.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[13].figs = { contar: 1, barras: 0, partes: 1, media: 0, acumulado: 0 };
