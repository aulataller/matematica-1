// Capítulo 14
CAPS[14] = (() => {
const Pr = s => `<i>P</i>(${s})`, OM = 'Ω';
const casos = s => s < 8 ? s - 1 : 13 - s;                // casillas de cada suma con dos dados
const conj = l => `{${l.join('; ')}}`;
// Tabla 6 × 6 de dos dados con las casillas de una suma marcadas
const dados = q => { const k = 24, x0 = 110, y0 = 30; let s = T(x0 + 3 * k, 11, 'dado azul'); for (let j = 0; j < 6; j++) { s += T(x0 + (j + .5) * k, y0 - 5, j + 1, 'f') + T(x0 - 9, y0 + (j + .5) * k + 5, j + 1, 'f der'); } for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) s += R(x0 + j * k, y0 + i * k, k, k, i + j + 2 === q ? 'g' : 'b') + T(x0 + (j + .5) * k, y0 + (i + .5) * k + 5, i + j + 2, i + j + 2 === q ? 'f' : ''); s += T(x0 - 26, y0 + 3 * k, 'dado', 'der') + T(x0 - 26, y0 + 3 * k + 16, 'rojo', 'der'); return svg(340, y0 + 6 * k + 6, s, `Tabla de las 36 sumas de dos dados, con las casillas de suma ${q} marcadas`); };
// Árbol de dos pasos
const arbol = (a, hijos) => { const tot = hijos.flat().length, dy = 24, H = tot * dy + 14; let y = 18, s = ''; const w = hijos.map((h, i) => { const ys = h.map(() => { const v = y; y += dy; return v; }), c = (ys[0] + ys[ys.length - 1]) / 2; h.forEach((t, j) => { s += L(168, c, 226, ys[j]) + T(234, ys[j] + 5, t, 'izq'); }); s += T(122, c + 5, a[i], 'f'); return c; }); const c0 = (w[0] + w[w.length - 1]) / 2; w.forEach(v => s += L(30, c0, 80, v)); return svg(340, H, s, 'Árbol de posibilidades'); };
return {
  num: 14, titulo: 'Azar y probabilidad: espacio muestral y conteo', corto: 'probabilidad',
  mapa: [['azar'], ['repartir', 'contar'], ['dosdados', 'contrario'], ['registro']],
  fuera: 'El problema de d\'Alembert (sección 4.1, páginas 203 y 204) no tiene ficha propia: si entra, estudialo del libro.',
  previo: 'Este capítulo usa <a href="#5/equivalentes">fracciones</a> (capítulo 5) y las <a href="#13/partes">frecuencias relativas</a> (capítulo 13).',
  pregunta: 'se tiran dos dados y se suman los puntos. ¿Conviene apostar al 7 o al 12?',

  temas: [
    {
      id: 'azar', t: 'Azar y resultados posibles', sec: 'Sección 1', pag: '199', antes: [],
      meta: 'Reconocer un experimento aleatorio y escribir todos sus resultados.',
      esencial: [
        ['Un experimento es aleatorio si tiene más de un resultado posible y ninguno está fijado.', 'Tirar una moneda, sacar una ficha sin mirar.'],
        ['No saber no es lo mismo que azar.', 'Si el número ya está escrito en un sobre cerrado, está fijado aunque no lo veas.'],
        [`El espacio muestral, ${OM}, es el conjunto de todos los resultados posibles.`, 'Depende de lo que decidas anotar.'],
        ['En cada intento sale uno y uno solo.', 'Los resultados no se pueden pisar ni dejar casos afuera.']
      ],
      ejemplo: {
        t: 'Se tira un dado. Escribir el espacio muestral según lo que se anote.',
        pasos: [
          [`${OM} = {1; 2; 3; 4; 5; 6}`, 'Si se anota la cara.'],
          [`${OM} = {par; impar}`, 'Si se anota solo si es par o impar.'],
          ['{par; 1; 3}', 'No sirve: si sale 5, no hay dónde anotarlo.']
        ]
      },
      cuidado: 'Dos resultados no pueden ocurrir a la vez. {par; mayor que 3} no es un espacio muestral: el 4 estaría en los dos y el 1, en ninguno.',
      videos: [['que-puede-salir', '¿Qué puede salir?']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 4)],
          make: k => { const [si, a, b] = [['Sacar una carta de un mazo mezclado sin mirar', 'Leer la hora en un reloj', 'Elegir a la persona más alta de la fila'], ['Tirar una chinche y ver cómo cae', 'Contar las ventanas del aula', 'Abrir un sobre que ya tiene escrito el ganador'], ['Sacar un papelito de una bolsa sin mirar', 'Calcular 7 · 8', 'Mirar qué día es hoy'], ['Hacer girar una ruleta', 'Medir el largo de una mesa', 'Elegir el número más bajo de una lista'], ['Tirar dos monedas', 'Ordenar tres números de menor a mayor', 'Leer el precio en una etiqueta']][k]; return {
            q: '¿Cuál es un experimento aleatorio?', ok: 1, ops: [a, si, b], pistas: ['¿Cuál puede dar otra cosa si lo repetís en las mismas condiciones?', 'En los otros, el resultado ya está fijado.'], err: [[0, 'El resultado está fijado, aunque no lo sepas.'], [2, 'El resultado está fijado, aunque no lo sepas.']], por: 'Puede salir más de un resultado y ninguno está fijado de antemano.' }; }
        },
        {
          tipo: 'num', ini: [12, 7], rnd: () => { const N = azar(6, 20); return [N, azar(2, N - 2)]; },
          make: (N, a) => ({
            q: `Una ruleta tiene los números del 1 al ${N}. ¿Cuántos resultados tiene el espacio muestral si se anota el número? ¿Y si solo se anota "mayor que ${a}" o "no mayor que ${a}"?`, r: [N, 2], rot: ['Con el número', 'Con mayor o no'],
            pistas: ['Contá cuántas cosas distintas se pueden anotar en cada caso.', 'En el segundo hay solo dos anotaciones posibles.'],
            err: [[[N, N - a], `Hay ${N - a} números mayores que ${a}, pero todos se anotan igual.`]].filter(z => z[0][1] !== 2),
            por: `Se puede anotar cualquiera de los ${N} números. En el segundo caso, una de dos cosas.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'En una bolsa hay fichas con los números 1, 2, 3 y 4. ¿Cuál puede ser un espacio muestral?', ok: 2, ops: [conj(['1', '2', 'par']), conj(['1', '2', '3']), conj(['menor que 3', '3', '4'])],
            pistas: ['Cada ficha tiene que tener un lugar, y uno solo.', 'Probá dónde anotás el 2 y dónde el 4.'],
            err: [[0, 'El 2 tiene dos lugares, y el 3, ninguno.'], [1, 'El 4 no tiene lugar.']],
            por: 'El 1 y el 2 van en "menor que 3". El 3 y el 4 tienen su lugar.'
          })
        },
        {
          tipo: 'txt', q: 'Un amigo escondió una moneda en una mano. ¿Es azar en qué mano está?',
          modelo: 'No: ya eligió una mano, el resultado está fijado aunque yo no lo sepa. Si abre la mano dos veces, la moneda está en el mismo lugar. Sería azar si antes tirara otra moneda para decidir en qué mano la pone.',
          mirar: ['Distingue "no lo sé" de "no está fijado".', 'Dice qué habría que cambiar para que haya azar.']
        }
      ]
    },
    {
      id: 'repartir', t: 'Calcular una probabilidad', sec: 'Sección 2', pag: '200 y 201', antes: ['azar'],
      meta: 'Justificar que los resultados tienen la misma chance y contar los que interesan.',
      esencial: [
        ['Los resultados son equiprobables si tienen la misma chance.', 'Tiene que haber una razón: un dado parejo, papeles iguales.'],
        ['El 1 se reparte en partes iguales.', `Cada cara de un dado pesa ${m(fr(1, 6))}.`],
        ['La probabilidad junta los resultados que interesan.', m(`${Pr('A')} = ${fr('los que interesan', 'todos los posibles')}`)],
        ['Va de 0 a 1.', '0 si es imposible; 1 si es seguro.'],
        ['Esa cuenta solo vale si son equiprobables.', '']
      ],
      fig: () => { let s = ''; for (let i = 0; i < 6; i++) s += R(20 + i * 50, 8, 50, 34, i === 2 || i === 5 ? 'g' : 'b') + T(45 + i * 50, 31, i + 1, 'f'); return svg(340, 66, s + T(170, 61, 'sale múltiplo de 3: dos partes de seis'), 'El 1 repartido en seis partes, con el 3 y el 6 marcados'); },
      ejemplo: {
        t: 'En una bolsa hay 3 papeles con A, 2 con B y 1 con C, todos iguales. ¿Cuál es la probabilidad de sacar A?',
        pasos: [
          ['3 + 2 + 1 = 6', 'Lo que pesa igual son los papeles, no las letras.'],
          ['3', 'Papeles con A.'],
          [`${Pr('A')} = ${fr(3, 6)} = ${fr(1, 2)}`, 'Tres partes de seis.']
        ]
      },
      cuidado: 'Que haya tres letras no quiere decir que cada una tenga probabilidad un tercio. Contá papeles, que son los que tienen la misma chance.',
      videos: [['girar-la-ruleta', 'Girar la ruleta']],
      ej: [
        {
          tipo: 'num', ini: [4, 3, 5], rnd: () => [azar(1, 8), azar(1, 8), azar(1, 8)],
          make: (a, b, c) => ({
            q: `En una bolsa hay ${a} bolitas rojas, ${b} verdes y ${c} azules, todas iguales al tacto. ¿Cuál es la probabilidad de sacar una roja?`, r: F(a, a + b + c),
            pistas: ['¿Cuántas bolitas hay en total?', `Interesan ${a} de ${a + b + c}.`],
            err: [[F(1, 3), 'Hay tres colores, pero no la misma cantidad de cada uno.'], [F(a, b + c), 'El total incluye también las rojas.']].filter(z => z[0].a * (a + b + c) !== a * z[0].b),
            por: `${m(fr(a, a + b + c))}${mcd(a, a + b + c) > 1 ? `, que es ${m(simple(a, a + b + c))}` : ''}.`
          })
        },
        {
          tipo: 'num', ini: [0], rnd: () => [azar(0, 5)],
          make: k => { const [t, l] = [['un número par', [2, 4, 6]], ['un número mayor que 4', [5, 6]], ['un divisor de 6', [1, 2, 3, 6]], ['un número primo', [2, 3, 5]], ['un número menor que 6', [1, 2, 3, 4, 5]], ['un 5', [5]]][k]; return {
            q: `Se tira un dado parejo. ¿Cuál es la probabilidad de que salga ${t}?`, r: F(l.length, 6),
            pistas: ['Escribí qué caras interesan.', `Son ${conj(l)}.`],
            err: [[F(1, 2), 'Que ocurra o no ocurra no quiere decir mitad y mitad. Contá las caras.'], [F(1, 6), 'Eso pesa una sola cara.']].filter(z => z[0].a * 6 !== l.length * z[0].b),
            por: `Son ${l.length} de 6: ${m(fr(l.length, 6))}.` }; }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'La pantalla de una impresora puede decir "Listo" o "Revisar". ¿Cada mensaje tiene probabilidad 1/2?'.replace('1/2', m(fr(1, 2))), ok: 1, ops: ['Sí, porque son dos', 'No hay razón para suponerlo', 'No, porque "Listo" siempre sale'],
            pistas: ['¿Hay alguna simetría que los iguale, como en una moneda?', 'Que haya dos resultados no alcanza.'],
            err: [[0, 'Dos posibles no quiere decir igual de posibles.'], [2, 'Tampoco lo sabemos: habría que tener un registro.']],
            por: 'Para dividir el 1 en partes iguales hace falta una razón. Acá se puede juntar un registro.'
          })
        },
        {
          tipo: 'op', ini: [12], rnd: () => [elegir(8, 10, 12, 15, 20)],
          make: N => ({
            q: `Una ruleta pareja tiene los números del 1 al ${N}. ¿Cuál es un suceso imposible?`, ok: 0, ops: [`Sale ${N + 1}`, 'Sale 1', `Sale un número menor que ${N + 1}`],
            pistas: ['Imposible: no lo cumple ningún resultado.', `¿Está el ${N + 1} en la ruleta?`],
            err: [[1, `Es difícil, pero posible: tiene probabilidad ${m(fr(1, N))}.`], [2, 'Lo cumplen todos: es seguro.']],
            por: `Ningún sector tiene el ${N + 1}: su probabilidad es 0.`
          })
        },
        {
          tipo: 'txt', q: 'Una ruleta tiene cuatro sectores: A ocupa medio círculo, y B, C y D se reparten la otra mitad. ¿Cada letra tiene probabilidad 1 de 4? Explicá.',
          modelo: 'No. Los sectores no son iguales: A ocupa la mitad, así que tiene probabilidad 1/2. Los otros tres se reparten la otra mitad, y a cada uno le toca 1/6. Suman 1: 3/6 + 1/6 + 1/6 + 1/6.',
          mirar: ['Dice que los sectores no pesan lo mismo.', 'Comprueba que las cuatro suman 1.']
        }
      ]
    },
    {
      id: 'contar', t: 'Contar con tablas y árboles', sec: 'Sección 3', pag: '202 y 203', antes: ['azar'],
      meta: 'Contar todos los casos sin olvidar ni repetir.',
      esencial: [
        ['Tabla: una elección en las filas y otra en las columnas.', 'Cada casilla es un caso. Se cuentan multiplicando filas por columnas.'],
        ['Árbol: de cada elección salen las que se pueden hacer después.', 'Cada camino completo es un caso.'],
        ['Si las segundas opciones dependen de la primera, no se multiplica.', 'Se usa el árbol y se suman los caminos.'],
        ['Contar casos no dice si tienen la misma chance.', '']
      ],
      fig: () => arbol(['milanesa', 'pescado'], [['puré', 'ensalada'], ['ensalada']]),
      ejemplo: {
        t: 'Hay remeras blancas y negras en talles S, M y L. ¿Cuántas distintas hay?',
        pasos: [
          ['2 filas y 3 columnas', 'Una fila por color y una columna por talle.'],
          ['2 · 3 = 6', 'Seis casillas: seis remeras distintas.'],
          ['Blanca S, blanca M, blanca L, negra S, negra M, negra L', 'La lista ordenada, para comprobar.']
        ]
      },
      cuidado: 'Cara y cruz no es lo mismo que cruz y cara, si las monedas son dos. Con dos monedas hay 4 casos, no 3.',
      videos: [['dos-tiros-de-moneda', 'El error de d\'Alembert']],
      ej: [
        {
          tipo: 'num', ini: [4, 3], rnd: () => [azar(3, 9), azar(2, 6)],
          make: (a, b) => ({
            q: `Una heladería tiene ${a} gustos y ${b} tipos de cucurucho. ¿Cuántos pedidos distintos de un gusto y un cucurucho hay?`, r: a * b,
            pistas: ['Imaginá una tabla con los gustos en las filas.', `Tiene ${a} filas y ${b} columnas.`],
            err: [[a + b, 'Sumaste las opciones. Cada gusto se puede combinar con todos los cucuruchos.']].filter(z => z[0] !== a * b),
            por: `${m(`${a} · ${b} = ${a * b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 2, 4], rnd: () => { let l; do l = [azar(1, 5), azar(1, 5), azar(1, 5)]; while (new Set(l).size < 2); return l; },
          make: (a, b, c) => ({
            q: `Para llegar a una playa se toma la ruta 1, la 2 o la 3. Desde la 1 salen ${a} ${a === 1 ? 'camino' : 'caminos'}; desde la 2, ${b}, y desde la 3, ${c}. ¿De cuántas maneras se puede llegar?`, r: a + b + c,
            pistas: ['Dibujá el árbol. De cada ruta salen cantidades distintas.', 'Contá los caminos completos.'],
            err: [[a * b * c, 'Multiplicar sería elegir un camino de cada ruta. Se toma una sola.'], [3 * Math.max(a, b, c), 'No de todas las rutas sale la misma cantidad.']].filter(z => z[0] !== a + b + c),
            por: `${m(`${a} + ${b} + ${c} = ${a + b + c}`)} caminos completos.`
          })
        },
        {
          tipo: 'num', ini: [2, 6], rnd: () => elegir([2, 6], [2, 2], [4, 6], [6, 6], [2, 8], [6, 10]),
          make: (a, b) => { const q = v => v === 2 ? 'una moneda' : `un dado de ${v} caras`; return {
            q: `Se ${a === b && a === 2 ? 'tiran una moneda chica y otra grande' : `tiran ${q(a)} y ${a === b ? 'otro ' + q(b).slice(3) : q(b)}`}, y se anota qué salió en cada uno. ¿Cuántos resultados posibles hay?`.replace('en cada uno', a === 2 && b === 2 ? 'en cada una' : 'en cada uno'), r: a * b,
            pistas: ['Armá la tabla: un objeto en las filas y el otro en las columnas.', `Son ${a} filas de ${b}.`],
            err: [[a + b, 'Sumaste. Cada resultado del primero se combina con todos los del segundo.'], [3, 'Cara y cruz es distinto de cruz y cara.']].filter(z => z[0] !== a * b && (z[0] !== 3 || a * b === 4)),
            por: `${m(`${a} · ${b} = ${a * b}`)}.` }; }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Un menú tiene carne o pastas. La carne viene con ensalada, puré o papas; las pastas, con tuco o crema. ¿Cuál es la cuenta?', ok: 1, ops: [m('2 · 3 = 6'), m('3 + 2 = 5'), m('2 · 5 = 10')],
            pistas: ['¿La carne se puede pedir con tuco?', 'Contá los caminos de cada rama.'],
            err: [[0, 'Las pastas tienen dos opciones, no tres.'], [2, 'No todo se combina con todo.']],
            por: 'Tres caminos con carne y dos con pastas.'
          })
        },
        {
          tipo: 'txt', q: 'Escribí todos los resultados posibles al tirar una moneda y después un dado. ¿Cómo sabés que no te falta ninguno?',
          modelo: 'C1, C2, C3, C4, C5, C6, X1, X2, X3, X4, X5, X6. Son 2 filas (cara y cruz) por 6 columnas (las caras del dado): 12 casillas, y en la lista hay 12 sin repetir.',
          mirar: ['La lista está ordenada.', 'Controla con la cuenta 2 · 6.']
        }
      ]
    },
    {
      id: 'dosdados', t: 'Equiprobabilidad: cuándo vale contar', sec: 'Sección 4', pag: '203 y 204', antes: ['repartir', 'contar'],
      meta: 'Buscar resultados que pesen lo mismo y después agruparlos.',
      esencial: [
        ['Las 11 sumas de dos dados no tienen la misma chance.', 'El 2 sale de una sola manera; el 7, de seis.'],
        ['Lo que pesa igual son los pares.', 'Son 36: 6 caras de un dado por 6 del otro.'],
        ['Primero contás los pares y después los agrupás.', `${m(`${Pr('suma 7')} = ${fr(6, 36)}`)} y ${m(`${Pr('suma 12')} = ${fr(1, 36)}`)}.`],
        ['(1; 6) y (6; 1) son dos casos distintos.', 'Aunque los dados sean del mismo color.']
      ],
      fig: () => dados(7),
      ejemplo: {
        t: '¿Cuál es la probabilidad de que la suma sea 5?',
        pasos: [
          ['(1; 4), (2; 3), (3; 2), (4; 1)', 'Las casillas que suman 5.'],
          ['6 · 6 = 36', 'Todas las casillas.'],
          [`${fr(4, 36)} = ${fr(1, 9)}`, 'Cuatro de treinta y seis.']
        ]
      },
      cuidado: `Con dos monedas pueden salir 0, 1 o 2 caras, pero no son tres casos iguales. Una cara sale de dos maneras: ${m(`${Pr('una cara')} = ${fr(2, 4)}`)}.`,
      videos: [['dos-dados', 'Dos dados, 36 casillas']],
      ej: [
        {
          tipo: 'num', ini: [9], rnd: () => [azar(2, 12)],
          make: s => ({
            q: `Se tiran dos dados parejos. ¿Cuál es la probabilidad de que la suma sea ${s}?`, r: F(casos(s), 36),
            pistas: ['Buscá en la tabla las casillas con esa suma.', `Hay ${casos(s)} ${casos(s) === 1 ? 'casilla' : 'casillas'}. ¿Sobre cuántas?`],
            err: [[F(1, 11), 'Hay 11 sumas, pero no pesan lo mismo. Contá casillas.'], [F(casos(s), 12), 'Las casillas son 6 por 6, no 6 más 6.']],
            por: `${m(fr(casos(s), 36))}.` + dados(s)
          })
        },
        {
          tipo: 'op', ini: [6, 3], rnd: () => { let a, b; do { a = azar(2, 12); b = azar(2, 12); } while (casos(a) === casos(b)); return [a, b]; },
          make: (a, b) => { const ok = casos(a) > casos(b) ? 0 : 1; return {
            q: `Se tiran dos dados. ¿Conviene apostar a la suma ${a} o a la ${b}?`, ok, ops: [`Al ${a}`, `Al ${b}`, 'Da lo mismo'],
            pistas: ['¿De cuántas maneras se arma cada una?', `El ${a} tiene ${casos(a)} ${casos(a) === 1 ? 'casilla' : 'casillas'}.`],
            err: [[1 - ok, `El ${a} sale de ${casos(a)} ${casos(a) === 1 ? 'manera' : 'maneras'} y el ${b}, de ${casos(b)}.`], [2, 'Las sumas no tienen la misma cantidad de casillas.']],
            por: `El ${a}: ${casos(a)} de 36. El ${b}: ${casos(b)} de 36.`
          }; }
        },
        {
          tipo: 'num', ini: [1], rnd: () => [azar(0, 2)],
          make: k => { const c = [1, 2, 1][k], t = ['ninguna cara', 'exactamente una cara', 'dos caras'][k]; return {
            q: `Se tiran dos monedas. ¿Cuál es la probabilidad de que salga ${t}?`.replace('salga dos', 'salgan dos'), r: F(c, 4),
            pistas: ['Dibujá el árbol: hay cuatro caminos.', 'Son CC, CX, XC y XX.'],
            err: [[F(1, 3), 'Hay tres cantidades de caras posibles, pero no pesan lo mismo.'], ...(c === 1 ? [[F(1, 2), 'Eso vale para una sola moneda.']] : [[F(1, 4), 'CX y XC son dos caminos distintos.']])],
            por: `${c === 1 ? 'Un camino' : 'Dos caminos'} de cuatro: ${m(fr(c, 4))}.` }; }
        },
        {
          tipo: 'num', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const [t, c, p] = [['que salgan dos números iguales', 6, 'Son la diagonal: (1; 1), (2; 2) y así hasta (6; 6).'], ['que la suma sea mayor que 10', 3, 'Son las de suma 11 y 12: 2 casillas y 1 casilla.'], ['que la suma sea menor que 5', 6, 'Son las de suma 2, 3 y 4: 1, 2 y 3 casillas.'], ['que los dos salgan pares', 9, 'Hay 3 pares en cada dado: 3 filas por 3 columnas.']][k]; return {
            q: `Se tiran dos dados parejos. ¿Cuál es la probabilidad de ${t}?`, r: F(c, 36),
            pistas: ['Marcá las casillas en la tabla de 36.', p],
            err: [[F(1, 36), 'Esa es la probabilidad de una sola casilla.'], [F(c, 12), 'El total son 36 casillas, no 12.']],
            por: `${p} En total, ${c} de 36: ${m(`${fr(c, 36)} = ${simple(c, 36)}`)}.` }; }
        },
        {
          tipo: 'txt', q: 'El Conejo dice: "hay 11 sumas, así que cada una sale una de cada 11 veces". ¿Dónde está el error?',
          modelo: 'Supone que las 11 sumas pesan lo mismo. Pero el 2 sale solo con (1; 1) y el 7, con seis pares. Lo que tiene la misma chance son los 36 pares: la suma 2 tiene 1 de 36 y la 7, 6 de 36.',
          mirar: ['Señala que no son equiprobables.', 'Da dos sumas con distinta cantidad de casillas.']
        }
      ]
    },
    {
      id: 'contrario', t: 'El contrario de un suceso', sec: 'Subsección 2.2', pag: '201 y 202', antes: ['repartir'],
      meta: 'Usar que un suceso y su contrario reparten el 1.',
      esencial: [
        ['El contrario de A reúne todos los resultados que no están en A.', 'El contrario de {3; 6} es {1; 2; 4; 5}.'],
        ['Entre los dos completan el 1.', m(`${Pr('no A')} = 1 − ${Pr('A')}`)],
        ['Dos sucesos son incompatibles si no pueden ocurrir juntos.', 'Entonces sus probabilidades se suman.'],
        ['Incompatibles no quiere decir contrarios.', '"Sale 1" y "sale 6" no pueden pasar juntos, pero si sale 3 no pasó ninguno.'],
        ['"Al menos uno" suele ser más fácil por el contrario.', 'Su contrario es "ninguno".']
      ],
      ejemplo: {
        t: 'Con dos tiros de un dado, ¿cuál es la probabilidad de sacar al menos un 6?',
        pasos: [
          ['Ningún 6', 'El contrario de "al menos un 6".'],
          ['5 · 5 = 25', 'Casillas sin ningún 6: quedan 5 caras en cada tiro.'],
          [`1 − ${fr(25, 36)} = ${fr(11, 36)}`, 'Lo que falta para el 1.']
        ]
      },
      cuidado: 'El contrario de "salen dos caras" no es "salen dos cruces". Es "no salen dos caras": también incluye una cara y una cruz.',
      videos: [['suceso-contrario', 'El contrario de un suceso']],
      ej: [
        {
          tipo: 'num', ini: [3, 10], rnd: () => { const N = azar(5, 20); return [azar(1, N - 1), N]; },
          make: (a, N) => ({
            q: `La probabilidad de ganar una rifa es ${m(fr(a, N))}. ¿Cuál es la de no ganar?`, r: F(N - a, N),
            pistas: ['Ganar y no ganar completan el 1.', `¿Cuánto le falta a ${m(fr(a, N))} para llegar a ${m(fr(N, N))}?`],
            err: [[F(a, N), 'Esa es la de ganar.'], [F(1, 2), 'Que haya dos opciones no las hace iguales.']].filter(z => z[0].a * N !== (N - a) * z[0].b),
            por: `${m(`1 − ${fr(a, N)} = ${fr(N - a, N)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [0.35], rnd: () => [azar(1, 19) * 0.05],
          make: v => { v = +v.toFixed(2); return {
            q: `La probabilidad de que llueva mañana es ${n(v)}. ¿Cuál es la de que no llueva?`, r: +(1 - v).toFixed(2),
            pistas: ['Llover y no llover reparten el 1.', m(`1 − ${n(v)}`)],
            err: [[+(100 - v).toFixed(2), 'La probabilidad va de 0 a 1: el total es 1, no 100.'], [v, 'Esa es la de que llueva.']].filter(z => z[0] !== +(1 - v).toFixed(2)),
            por: `${m(`1 − ${n(v)} = ${n(+(1 - v).toFixed(2))}`)}.` }; }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Se tira un dado. ¿Cuál es el contrario de "sale un número mayor que 4"?', ok: 2, ops: ['Sale 1', 'Sale un número menor que 4', 'Sale 4 o menos'],
            pistas: ['Escribí los resultados de "mayor que 4": 5 y 6.', '¿Cuáles quedan?'],
            err: [[0, 'El 2, el 3 y el 4 tampoco son mayores que 4.'], [1, 'Falta el 4: tampoco es mayor que 4.']],
            por: 'El contrario de {5; 6} es {1; 2; 3; 4}.'
          })
        },
        {
          tipo: 'num', ini: [2, 3, 7], rnd: () => { const a = azar(1, 5), b = azar(1, 5); return [a, b, azar(2, 9)]; },
          make: (a, b, c) => ({
            q: `En una bolsa hay ${a} ${a === 1 ? 'ficha roja' : 'fichas rojas'}, ${b} ${b === 1 ? 'verde' : 'verdes'} y ${c} azules, iguales al tacto. ¿Cuál es la probabilidad de sacar una roja o una verde?`, r: F(a + b, a + b + c),
            pistas: ['Una ficha no puede ser roja y verde a la vez: se suman.', `Son ${a + b} de ${a + b + c}.`],
            err: [[F(c, a + b + c), 'Esa es la probabilidad del contrario: sacar una azul.'], [F(a + b, c), 'El total incluye todas las fichas.']].filter(z => z[0].a * (a + b + c) !== (a + b) * z[0].b),
            por: `${m(`${fr(a, a + b + c)} + ${fr(b, a + b + c)} = ${fr(a + b, a + b + c)}`)}. También: ${m(`1 − ${fr(c, a + b + c)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Con un dado, inventá dos sucesos incompatibles que no sean contrarios. Explicá por qué no lo son.',
          modelo: 'Por ejemplo, "sale 2" y "sale impar". No pueden pasar juntos porque 2 es par. No son contrarios porque si sale 4 o 6 no ocurre ninguno: entre los dos no cubren todos los resultados.',
          mirar: ['Los dos sucesos no comparten resultados.', 'Muestra un resultado que queda afuera de los dos.']
        }
      ]
    },
    {
      id: 'registro', t: 'Probabilidad y frecuencia relativa', sec: 'Sección 5', pag: '204 y 205', antes: ['dosdados'],
      meta: 'Distinguir lo que se calcula de lo que pasó.',
      esencial: [
        ['El registro dice qué pasó.', 'La frecuencia relativa: 12 de 18 tiros.'],
        ['El modelo anticipa.', 'La probabilidad: 1 de 6 para cada cara.'],
        ['El modelo no dice qué va a salir en el próximo tiro.', ''],
        ['Con pocos tiros pueden no parecerse. Con muchos, suelen quedar cerca.', 'Si con muchos tiros se alejan, hay que sospechar del modelo.'],
        ['El dado no tiene memoria.', 'Después de tres 6 seguidos, el 6 sigue teniendo 1 de 6.']
      ],
      ejemplo: {
        t: 'Se tiró una moneda 10 veces y salieron 7 caras. ¿Está cargada?',
        pasos: [
          [`${fr(7, 10)} = 0,7`, 'Frecuencia relativa: lo que pasó.'],
          ['0,5', 'Lo que anticipa el modelo de una moneda pareja.'],
          ['No alcanza para saberlo', 'Con 10 tiros, 7 caras es bastante común.'],
          [`${fr(700, 1000)} = 0,7`, 'Si fueran 700 en 1.000 tiros, habría que sospechar.']
        ]
      },
      cuidado: '"Hace mucho que no sale el 6, ya le toca" es falso. Cada tiro empieza de nuevo.',
      videos: [['frecuencia-probabilidad', 'Registro y modelo']],
      ej: [
        {
          tipo: 'num', ini: [60], rnd: () => [6 * azar(5, 100)],
          make: N => ({
            q: `Se tira ${N} veces un dado parejo. ¿Alrededor de cuántas veces esperás que salga el 4?`, r: N / 6,
            pistas: ['¿Qué probabilidad tiene el 4?', `Es una de cada seis: ${m(fr(N, 6))}.`],
            err: [[N / 2, 'Que salga o no salga no es mitad y mitad: son 1 cara contra 5.'], [N * 4 / 6, 'El 4 es el número de la cara, no cuántas caras interesan.']],
            por: `${m(`${fr(N, 6)} = ${N / 6}`)}. Es un valor aproximado: puede salir más o menos.`
          })
        },
        {
          tipo: 'op', ini: [4], rnd: () => [azar(3, 8)],
          make: k => ({
            q: `Una moneda pareja salió cara ${k} veces seguidas. ¿Qué es más probable en el próximo tiro?`, ok: 2, ops: ['Cruz, porque ya le toca', 'Cara, porque viene saliendo', 'Las dos igual'],
            pistas: ['¿La moneda se acuerda de lo que salió antes?', '¿Cambió algo en la moneda?'],
            err: [[0, 'La moneda no compensa: cada tiro empieza de nuevo.'], [1, 'Los tiros anteriores no cambian la moneda.']],
            por: `Sigue siendo ${m(fr(1, 2))} para cada una.`
          })
        },
        {
          tipo: 'op', ini: [600, 190], rnd: () => { const N = 600 * azar(1, 3); return [N, N / 6 * 2 - azar(5, 20)]; },
          make: (N, a) => ({
            q: `En ${n(N)} tiros de un dado, el 1 salió ${a} veces. ¿Qué conclusión es razonable?`, ok: 1, ops: ['Es normal: es azar', 'Hay que sospechar que el dado no es parejo', 'El 1 no va a salir por un tiempo'],
            pistas: [`¿Cuántas veces se esperaba, más o menos?`, `Se esperaban cerca de ${n(N / 6)}.`],
            err: [[0, `Con tantos tiros tendría que quedar cerca de ${n(N / 6)}.`], [2, 'Los tiros anteriores no cambian los que vienen.']],
            por: `Se esperaban unas ${n(N / 6)} y salió casi el doble. Con tantos tiros, eso hace dudar del modelo.`
          })
        },
        {
          tipo: 'num', ini: [3, 10, 9, 15], rnd: () => { let M, N, a, b; do { M = elegir(5, 10, 8, 20); N = elegir(12, 15, 20, 30, 40); a = azar(1, M - 1); b = azar(2, N - 1); } while (M === N); return [a, M, b, N]; },
          make: (a, M, b, N) => ({
            q: `En un entrenamiento, una jugadora metió ${a} tiros de ${M} y en otro, ${b} de ${N}. ¿Cuál es la frecuencia relativa si se juntan los dos?`, r: F(a + b, M + N),
            pistas: ['Tiros metidos con tiros metidos, totales con totales.', `Metió ${a + b} de ${M + N}.`],
            err: [[F(a * N + b * M, M * N), 'Sumaste las fracciones. Acá no son partes de un mismo entero: se juntan los registros.'], [F(a * N + b * M, 2 * M * N), 'Promediaste. Los entrenamientos tuvieron distinta cantidad de tiros.']].filter(z => Math.abs(z[0].a / z[0].b - (a + b) / (M + N)) > 1e-9),
            por: `${m(`${fr(`${a} + ${b}`, `${M} + ${N}`)} = ${fr(a + b, M + N)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una jugadora metió 12 de 18 tiros libres. Una nota dice: "va a meter el próximo". Corregila.',
          modelo: 'La nota puede decir que metió 12 de 18, dos de cada tres. Es un registro de lo que pasó y sirve para estimar, pero no asegura el próximo tiro: puede errarlo. Tampoco tenemos un modelo con simetría, como en un dado.',
          mirar: ['Separa lo que pasó de lo que va a pasar.', 'Reescribe la nota con los datos.']
        }
      ]
    }
  ],

  diag: [
    { t: 'azar', q: '¿Cuál es un experimento aleatorio?', ok: 1, ops: ['Leer un número escrito en un sobre cerrado', 'Sacar una ficha de una bolsa sin mirar', 'Sumar los números de dos fichas que ves'], err: { 0: 'El número ya está escrito: no lo sabés, pero está fijado.', 2: 'El resultado de una suma está fijado.' } },
    { t: 'azar', q: `Se tira un dado y se anota si sale "menor que 3" o "no menor que 3". ¿Cuántos resultados tiene ${OM}?`, ok: 0, ops: ['2', '6', '3'], err: { 1: 'Seis son las caras. Acá se anota una de dos cosas.', 2: 'El 3 es parte de la condición, no una cantidad de resultados.' } },
    { t: 'repartir', q: 'En una bolsa hay 5 caramelos de menta y 3 de frutilla. ¿Cuál es la probabilidad de sacar uno de frutilla?', ok: 2, ops: [m(fr(1, 2)), m(fr(3, 5)), m(fr(3, 8))], err: { 0: 'Hay dos gustos, pero no la misma cantidad de cada uno.', 1: 'El total son los 8 caramelos, no solo los de menta.' } },
    { t: 'repartir', q: '¿Cuándo podés dividir los casos que interesan por el total de casos?', ok: 0, ops: ['Cuando todos tienen la misma chance', 'Siempre', 'Cuando hay menos de diez casos'], err: { 1: 'Si unos resultados salen más que otros, la cuenta no sirve.', 2: 'No depende de cuántos haya, sino de que pesen lo mismo.' } },
    { t: 'contar', q: 'Hay 3 panes y 4 rellenos. ¿Cuántos sándwiches de un pan y un relleno se pueden armar?', ok: 1, ops: ['7', '12', '4'], err: { 0: 'Sumaste. Cada pan se combina con los 4 rellenos.', 2: 'Esos son los de un solo pan.' } },
    { t: 'contar', q: 'Se tiran dos monedas distintas y se anota qué salió en cada una. ¿Cuántos resultados hay?', ok: 2, ops: ['2', '3', '4'], err: { 0: 'Esos son los de una moneda.', 1: 'Cara y cruz es distinto de cruz y cara.' } },
    { t: 'dosdados', q: 'Se tiran dos dados. ¿Qué suma es más probable?', ok: 0, ops: ['7', '12', 'Todas igual'], err: { 1: 'El 12 sale solo con dos 6.', 2: 'El 7 sale de seis maneras y el 12, de una.' } },
    { t: 'dosdados', q: 'Se tiran dos dados. ¿Cuál es la probabilidad de que la suma sea 3?', ok: 1, ops: [m(fr(1, 11)), m(fr(2, 36)), m(fr(1, 36))], err: { 0: 'Las 11 sumas no pesan lo mismo.', 2: 'Son dos casillas: (1; 2) y (2; 1).' } },
    { t: 'contrario', q: `Si ${m(`${Pr('A')} = ${fr(2, 7)}`)}, ¿cuánto es ${m(Pr('no A'))}?`, ok: 2, ops: [m(fr(1, 2)), m(fr(7, 2)), m(fr(5, 7))], err: { 0: 'Que haya dos opciones no las hace iguales.', 1: 'Una probabilidad no puede ser mayor que 1.' } },
    { t: 'contrario', q: 'Se tira un dado. ¿Cuál es el contrario de "sale 6"?', ok: 1, ops: ['Sale 1', 'Sale 1, 2, 3, 4 o 5', 'Sale impar'], err: { 0: 'Si sale 3, tampoco salió 6: hay más casos.', 2: 'Faltan el 2 y el 4, que tampoco son 6.' } },
    { t: 'registro', q: 'En 20 tiros de un dado, el 5 salió 6 veces. ¿Cuál es la probabilidad del 5 si el dado es parejo?', ok: 0, ops: [m(fr(1, 6)), m(fr(6, 20)), m(fr(5, 6))], err: { 1: 'Esa es la frecuencia relativa: lo que pasó en esos tiros.', 2: 'Esa es la probabilidad de que no salga.' } },
    { t: 'registro', q: 'Salieron tres 6 seguidos. ¿Qué pasa con el 6 en el próximo tiro?', ok: 1, ops: ['Es menos probable', 'Tiene la misma probabilidad de siempre', 'Es más probable'], err: { 0: 'El dado no se acuerda de lo que salió.', 2: 'El dado no se acuerda de lo que salió.' } }
  ],

  examen: [
    {
      temas: ['azar'], q: ['', ['¿Es un experimento aleatorio elegir a la persona de menor edad de un grupo? ¿Y sortear una persona con papelitos? Explicá.', 'Una ruleta tiene los números del 1 al 5. Escribí Ω si se anota el número y si se anota "par" o "impar".']],
      res: ['<b>a)</b> El primero no: el resultado ya está fijado. El segundo sí: puede salir cualquiera.', `<b>b)</b> ${OM} = {1; 2; 3; 4; 5} y ${OM} = {par; impar}.`],
      si: 'Distingue "no lo sé" de "no está fijado".', no: 'En b, decir que par e impar tienen la misma probabilidad: hay 2 pares y 3 impares.'
    },
    {
      temas: ['repartir', 'contrario'], q: ['En una bolsa hay 10 fichas iguales, numeradas del 1 al 10.', ['¿Cuál es la probabilidad de sacar un múltiplo de 3?', '¿Y la de no sacar un múltiplo de 3?', '¿Qué tiene que cumplir la bolsa para que esas cuentas valgan?']],
      res: [`<b>a)</b> Son {3; 6; 9}: ${m(fr(3, 10))}.`, `<b>b)</b> ${m(`1 − ${fr(3, 10)} = ${fr(7, 10)}`)}.`, '<b>c)</b> Las fichas tienen que ser iguales al tacto y sacarse sin mirar: así todas tienen la misma chance.'],
      si: 'En c nombra la razón de la equiprobabilidad.', no: 'En a, contar los números en lugar de los múltiplos.'
    },
    {
      temas: ['contar'], q: ['Un colegio elige delegado entre Ana, Beto y Caro, y subdelegado entre las otras dos personas.', ['Dibujá el árbol.', '¿Cuántos resultados posibles hay?', 'Si se elige por sorteo, ¿cuál es la probabilidad de que Ana tenga alguno de los dos cargos?']],
      res: ['<b>a)</b> Del inicio salen tres ramas (A, B, C) y de cada una, dos: las personas que quedan.', `<b>b)</b> ${m('3 · 2 = 6')}: AB, AC, BA, BC, CA y CB.`, `<b>c)</b> Ana está en AB, AC, BA y CA: ${m(`${fr(4, 6)} = ${fr(2, 3)}`)}.`],
      si: 'Escribe los seis casos sin repetir.', no: 'Contar AB y BA como el mismo resultado.'
    },
    {
      temas: ['dosdados'], q: ['Se tiran dos dados parejos y se suman los puntos.', ['Calculá la probabilidad de que la suma sea 4 y de que sea 10.', '¿Conviene apostar al 6 o al 9?', 'Alguien dice que cada suma tiene probabilidad 1 de 11. Refutalo.']],
      res: [`<b>a)</b> Suma 4: (1; 3), (2; 2), (3; 1), ${m(fr(3, 36))}. Suma 10: (4; 6), (5; 5), (6; 4), también ${m(fr(3, 36))}.`, '<b>b)</b> Al 6: tiene 5 casillas y el 9, 4.', '<b>c)</b> El 2 sale solo con (1; 1) y el 7, de seis maneras. No pueden tener la misma probabilidad.'],
      si: 'Cuenta pares ordenados sobre 36.', no: 'Contar (1; 3) y (3; 1) como uno solo.'
    },
    {
      temas: ['registro'], q: ['Un curso tiró 60 veces un dado y el 2 salió 14 veces.', ['¿Cuál es la frecuencia relativa del 2?', '¿Cuál es su probabilidad si el dado es parejo?', '¿El registro prueba que el dado está cargado?']],
      res: [`<b>a)</b> ${m(`${fr(14, 60)}`)}, cerca de 0,23.`, `<b>b)</b> ${m(fr(1, 6))}, cerca de 0,17. Se esperaban unos 10.`, '<b>c)</b> No: con 60 tiros, una diferencia así puede ser azar. Habría que tirar muchas veces más.'],
      si: 'No confunde lo que pasó con lo que anticipa el modelo.', no: 'En b, contestar 14 de 60.'
    },
    {
      temas: ['contrario', 'dosdados'], q: ['Se tiran dos monedas parejas.', ['¿Cuál es la probabilidad de que salga al menos una cara?', 'Resolvelo de otra manera, usando el contrario.', 'Alguien dice que pueden salir 0, 1 o 2 caras, así que cada caso tiene 1 de 3. ¿Qué está mal?']],
      res: [`<b>a)</b> CC, CX y XC, de cuatro casos: ${m(fr(3, 4))}.`, `<b>b)</b> El contrario es "ninguna cara", XX: ${m(`1 − ${fr(1, 4)} = ${fr(3, 4)}`)}.`, '<b>c)</b> Los tres casos no pesan lo mismo: una cara sale de dos maneras, CX y XC.'],
      si: 'Escribe los cuatro casos.', no: 'Contestar 2 de 3.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[14].resumen = {
  azar: [
    ['Qué es el azar', 'Sabés qué puede salir, pero no qué va a salir.', 'Tirar un dado.', '', 'Se llama experimento aleatorio.'],
    ['Todo lo que puede salir', 'Hacé la lista completa. Se llama espacio muestral y se escribe {Ω}.', 'Con un dado: {Ω = {1; 2; 3; 4; 5; 6}}.', '', 'Cada vez que probás, sale uno solo de la lista.']
  ],
  repartir: [
    ['Calcular una probabilidad', 'Dividí los resultados que te sirven por todos los que pueden salir.', 'Que en un dado salga múltiplo de 3: sirven el 3 y el 6. Son 2 de 6: {[2/6] = [1/3]}.', '{P(A) = [k/N]}: {k} son los que sirven y {N}, todos.', 'Vale solo si todos tienen la misma chance de salir.'],
    ['Entre qué números está', 'Va de 0 a 1. Da 0 si es imposible y 1 si es seguro.', 'Que en un dado salga 7: 0. Que salga menos de 7: 1.', '{0 ≤ P(A) ≤ 1}', 'Si te da más de 1, hay un error.']
  ],
  contar: [
    ['Multiplicar para contar', 'Si para cada primera opción hay la misma cantidad de segundas, multiplicá.', 'Una moneda y un dado: 2 caras por 6 números, {2 · 6 = 12} casos.', 'casos = {m · n}', ''],
    ['Hacer un árbol', 'Dibujá una rama por cada opción. Cada camino, de principio a fin, es un caso.', 'En el dibujo hay 3 menús: milanesa con puré, milanesa con ensalada y pescado con ensalada.', '', 'Sirve cuando las segundas opciones cambian según la primera. Ahí no se puede multiplicar.']
  ],
  dosdados: [
    ['Sumar dos dados', 'Hay 36 pares posibles, todos con la misma chance. Las sumas, en cambio, no tienen la misma chance.', '7 sale con 6 pares: {[6/36]}. 12 sale con uno solo, 6 y 6: {[1/36]}.', '{P(suma s) = [k/36]}, si {k} pares suman {s}', 'No cuentes las 11 sumas como si fueran iguales.']
  ],
  contrario: [
    ['Que no pase', 'Restale a 1 la probabilidad de que pase.', 'Con un dado, sacar 6 tiene probabilidad {[1/6]}. No sacarlo, {1 − [1/6] = [5/6]}.', '{P(no A) = 1 − P(A)}', ''],
    ['Que pase una cosa o la otra', 'Si no pueden pasar las dos a la vez, sumá las probabilidades.', 'Que en un dado salga 1 o 6: {[1/6] + [1/6] = [2/6]}.', '{P(A o B) = P(A) + P(B)}', 'Si pueden pasar juntas, así las contarías dos veces.'],
    ['Que pase al menos una vez', 'Es más fácil calcular que no pase nunca y restárselo a 1.', 'Tirás dos monedas. Que no salga ninguna cara: {[1/4]}. Que salga al menos una: {1 − [1/4] = [3/4]}.', '{P(al menos uno) = 1 − P(ninguno)}', '']
  ],
  registro: [
    ['Lo que esperás y lo que pasó', 'La probabilidad se calcula antes de probar. La frecuencia relativa se cuenta después.', 'Esperás cara la mitad de las veces. Tirás 10 veces y salen 7 caras: la frecuencia relativa es {[7/10]}.', '', 'No quiere decir que la moneda esté mal.'],
    ['Con muchos tiros', 'Cuantas más veces probás, más suele acercarse lo que pasó a lo que esperabas.', 'Con 10 tiros pueden salir 7 caras. Con 1.000, lo común es que salgan cerca de 500.', '', ''],
    ['El azar no tiene memoria', 'Lo que ya salió no cambia lo que viene.', 'Salieron tres 6 seguidos. En el próximo tiro, el 6 sigue teniendo {[1/6]}.', '', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[14].figs = { repartir: 0, contar: 1, dosdados: 0 };
