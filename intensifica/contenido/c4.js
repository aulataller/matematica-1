// Capítulo 4
CAPS[4] = (() => {
// Recta con cambios encadenados desde 0
const cambios = (...cs) => {
  let x = 0; const fl = cs.map(c => [x, x += c, (c > 0 ? '+' : '') + n(c)]);
  const v = [0, ...fl.map(f => f[1])];
  return recta({ a: Math.min(...v) - 1, b: Math.max(...v) + 1, flechas: fl, puntos: [x], rot: `Recorrido desde 0 que termina en ${n(x)}` });
};
const saltos = (k, l) => recta({
  a: Math.min(0, k * l) - 1, b: Math.max(0, k * l) + 1, puntos: [0, k * l],
  arcos: Array.from({ length: k }, (_, i) => [i * l, (i + 1) * l, n(l)]), rot: `${k} saltos de ${n(l)} desde 0`
});


return {
  num: 4, titulo: 'Números enteros: orden y operaciones', neg: true,
  mapa: [['ordenar'], ['sumar'], ['restar', 'multiplicar'], ['dividir']],
  fuera: 'Las potencias de base negativa (sección 3.5, páginas 69 y 70) no están en esta ruta: si entran, estudialas del libro.',
  previo: 'Este capítulo usa dos ideas anteriores: restar es buscar el sumando que falta (<a href="#1/restar">capítulo 1</a>) y el orden en que se hacen las cuentas (<a href="#2/orden">capítulo 2</a>).',
  pregunta: '¿por qué menos por menos da más?',

  temas: [
    {
      id: 'ordenar', t: 'Ubicar y ordenar', sec: 'Sección 1', pag: '61 y 62', antes: [],
      meta: 'Comparar enteros por su lugar en la recta y reconocer opuestos.',
      esencial: [
        ['A la izquierda del 0 están los negativos; a la derecha, los positivos.', 'El 0 no es positivo ni negativo.'],
        ['Es menor el que está más a la izquierda.', `Aunque esté más lejos del 0: ${m('−5 < −2')}.`],
        ['Dos opuestos están a igual distancia del 0, en lados contrarios.', `El opuesto de 5 es −5 y el de −5 es 5. El signo − de ${m('−<i>a</i>')} se lee "el opuesto de <i>a</i>".`]
      ],
      fig: () => recta({ a: -6, b: 6, puntos: [-5, -2, 5], rot: 'Recta con los puntos −5, −2 y 5' }),
      ejemplo: {
        t: 'Ordenar −2, 5, −6 y 0 de menor a mayor',
        pasos: [
          ['−6 y −2', 'Los negativos quedan a la izquierda del 0.'],
          ['−6 < −2', '−6 está más a la izquierda, aunque 6 sea mayor que 2.'],
          ['−6 < −2 < 0 < 5', 'Después vienen el 0 y el positivo.']
        ],
        fin: 'Si los reemplazás por sus opuestos, el orden se da vuelta: −5 < 0 < 2 < 6.'
      },
      cuidado: 'Comparar solo "el tamaño" del número sirve con los naturales. Con dos negativos, el que está más lejos del 0 es el menor.',
      videos: [['bajo-cero', 'Menor, aunque esté más lejos del 0']],
      ej: [
        {
          tipo: 'op', ini: [11, 4, 6], rnd: () => { const b = azar(2, 9); return [b + azar(2, 8), b, azar(1, 9)]; },
          make: (a, b, c) => ({
            q: '¿Cuál de estos números es el menor?', ops: [n(-b), n(-a), n(c)], ok: 1,
            pistas: ['Imaginalos en la recta. ¿Cuáles quedan a la izquierda del 0?', 'De esos dos, ¿cuál está más a la izquierda?'],
            err: [[0, `${n(-b)} está a la derecha de ${n(-a)}: es mayor, aunque esté más cerca del 0.`], [2, `${c} es positivo: está a la derecha de los dos negativos.`]],
            por: `${m(`${n(-a)} < ${n(-b)} < ${c}`)}. ${n(-a)} es el que está más a la izquierda.` + recta({ a: -a - 1, b: c + 1, puntos: [-a, -b, c], rot: 'Los tres números en la recta' })
          })
        },
        {
          tipo: 'num', ini: [7], rnd: () => [azar(2, 30)],
          make: a => ({
            q: `¿Qué entero está justo a la izquierda de ${n(-a)}?`, r: -a - 1,
            pistas: ['Ir a la izquierda es ir hacia los números menores.', `Escribí tres enteros seguidos con ${n(-a)} en el medio. ¿Cuál es el menor?`],
            err: [[-a + 1, `${n(-a + 1)} está a la derecha de ${n(-a)}: es mayor.`], [a - 1, 'Revisá el signo: seguimos a la izquierda del 0.'], [a + 1, 'Revisá el signo: seguimos a la izquierda del 0.']],
            por: `${n(-a - 1)} está un paso a la izquierda de ${n(-a)}. Por eso ${m(`${n(-a - 1)} < ${n(-a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [9], rnd: () => [azar(2, 30)],
          make: a => ({
            q: `<i>a</i> vale ${n(-a)}. ¿Cuánto vale −<i>a</i>?`, r: a,
            pistas: ['Leé −<i>a</i> como "el opuesto de <i>a</i>".', `¿Qué número está a la misma distancia del 0 que ${n(-a)}, del otro lado?`],
            err: [[-a, `${n(-a)} es <i>a</i>. Buscamos su opuesto.`]],
            por: `El opuesto de ${n(-a)} es ${a}. Un número escrito con − adelante de una letra puede ser positivo.`
          })
        },
        {
          tipo: 'num', ini: [7], rnd: () => [azar(3, 20)],
          make: k => ({
            q: `Dos números opuestos están a ${2 * k} unidades de distancia entre sí. Escribí el negativo.`, r: -k,
            pistas: ['¿Qué lugar ocupa el 0 entre dos opuestos?', `El 0 está justo en el medio. ¿A qué distancia del 0 queda cada uno?`],
            err: [[-2 * k, `Entre ${n(-2 * k)} y su opuesto hay ${4 * k} unidades.`], [k, 'Ese es el positivo. Falta el que está del otro lado del 0.']],
            por: `Son ${n(-k)} y ${k}: cada uno está a ${k} unidades del 0, y ${m(`${k} + ${k} = ${2 * k}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice que −10 es mayor que −3 "porque 10 es mayor que 3". ¿Qué le mostrarías para que vea que no es así?',
          modelo: 'En la recta, −10 está a la izquierda de −3, así que es menor. Está más lejos del 0, pero hacia el lado de los números menores. Por ejemplo, un lugar a −10 °C está más frío que uno a −3 °C.',
          mirar: ['Compara lugares en la recta, no distancias al 0.', 'Da una razón o un ejemplo, no solo "está mal".']
        }
      ]
    },
    {
      id: 'sumar', t: 'Sumar', sec: 'Secciones 2 y 2.1', pag: '62 a 64', antes: ['ordenar'],
      meta: 'Leer una suma como cambios seguidos y anticipar dónde termina.',
      esencial: [
        ['Sumar es aplicar cambios, uno detrás de otro.', 'Un cambio positivo va a la derecha; uno negativo, a la izquierda.'],
        ['Si van para el mismo lado, las distancias se suman.', m('−3 + (−4) = −7')],
        ['Si van para lados contrarios, se compensan.', `Restá las distancias y conservá el sentido de los pasos que sobran: ${m('−3 + 5 = 2')}.`],
        ['Podés cambiar el orden y agrupar.', 'Conviene juntar primero los opuestos, porque suman 0.']
      ],
      fig: () => cambios(-3, 5),
      ejemplo: {
        t: 'Calcular −6 + 4 + 6 + (−9) ahorrando trabajo',
        pasos: [
          ['[−6 + 6] + [4 + (−9)]', 'Cambiamos el orden y agrupamos los opuestos.'],
          ['0 + [4 + (−9)]', '−6 y 6 son opuestos: suman 0.'],
          ['4 + (−9) = −5', 'Se compensan 4 pasos; sobran 5 a la izquierda.']
        ],
        fin: 'El resultado es −5.'
      },
      cuidado: '"Menos por menos da más" habla de multiplicar. En −3 + (−4) no hay ninguna multiplicación: los dos cambios van a la izquierda y el resultado es −7.',
      videos: [['sumar-enteros', 'Sumar enteros en la recta']],
      ej: [
        {
          tipo: 'num', ini: [8, 3], rnd: () => { const b = azar(2, 7); return [b + azar(1, 7), b]; },
          make: (a, b) => ({
            q: `${m(`${n(-a)} + ${b}`)}`, r: b - a,
            pistas: ['¿Los dos cambios van para el mismo lado o para lados contrarios?', `Fuiste ${a} pasos a la izquierda y volvés ${b}. ¿Cuántos sobran y de qué lado?`],
            err: [[-a - b, 'Sumaste las distancias, pero los cambios van para lados contrarios.'], [a - b, 'La distancia está bien. ¿De qué lado del 0 terminaste?'], [a + b, 'El primer cambio va a la izquierda. Hacé el recorrido en la recta.']],
            por: `Se compensan ${b} pasos y sobran ${a - b} a la izquierda.` + cambios(-a, b)
          })
        },
        {
          tipo: 'num', ini: [5, 4], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (a, b) => ({
            q: `${m(`${n(-a)} + ${p(-b)}`)}`, r: -a - b,
            pistas: ['¿Hacia qué lado va cada cambio?', `Fuiste ${a} pasos a la izquierda y después ${b} más para el mismo lado.`],
            err: [[a + b, '"Menos por menos da más" es para multiplicar. Acá sumás dos cambios hacia la izquierda.'], [b - a, 'Restaste las distancias, pero los dos cambios van para el mismo lado.'], [a - b, 'Restaste las distancias, pero los dos cambios van para el mismo lado.']],
            por: `Los dos cambios van a la izquierda: ${m(`${a} + ${b} = ${a + b}`)} pasos.` + cambios(-a, -b)
          })
        },
        {
          tipo: 'num', ini: [4, 9, 6], rnd: () => [azar(2, 7), azar(3, 9), azar(2, 8)],
          make: (a, b, c) => ({
            q: `Una ficha sale del 0 y juega tres tarjetas: ${n(-a)}, +${b} y ${n(-c)}. ¿Dónde termina?`, r: b - a - c,
            pistas: ['Podés ir tarjeta por tarjeta, o juntar primero las que van para el mismo lado.', `Hacia la izquierda son ${m(`${a} + ${c}`)} pasos. Hacia la derecha, ${b}.`],
            err: [[a + b + c, 'Sumaste todas las distancias. Fijate hacia dónde va cada tarjeta.'], [b - a + c, `La última tarjeta es ${n(-c)}: va a la izquierda.`], [a + c - b, 'La distancia está bien. Revisá de qué lado termina.']],
            por: `${m(`${n(-a)} + ${b} + ${p(-c)} = ${n(b - a - c)}`)}` + cambios(-a, b, -c)
          })
        },
        {
          tipo: 'num', ini: [13, 5, 8], rnd: () => { const b = azar(2, 8); return [azar(11, 29), b, b + azar(1, 7)]; },
          make: (a, b, c) => ({
            q: `${m(`${n(-a)} + ${b} + ${a} + ${p(-c)}`)}<br><small>Elegí un orden que te ahorre trabajo.</small>`, r: b - c,
            pistas: ['Buscá dos números que sumen 0.', `${n(-a)} y ${a} son opuestos. ¿Qué queda para sumar?`],
            err: [[c - b, 'La distancia está bien. Revisá el signo.'], [b + c, `El último cambio es ${n(-c)}: va a la izquierda.`]],
            por: `${m(`[${n(-a)} + ${a}] + [${b} + ${p(-c)}]`)} ${m(`= 0 + ${p(b - c)} = ${n(b - c)}`)}. Cambiamos el orden y agrupamos los opuestos.`
          })
        },
        {
          tipo: 'txt', q: 'Sumaste un número positivo y uno negativo, y dio negativo. ¿Qué podés asegurar sobre esos dos números? Explicá por qué.',
          modelo: 'El negativo está más lejos del 0 que el positivo. Los pasos se compensan de a pares y sobran pasos hacia la izquierda; para eso tuvo que haber más pasos hacia ese lado. Por ejemplo, −8 + 3 = −5.',
          mirar: ['Habla de cuál está más lejos del 0.', 'Explica que los pasos se compensan y sobran hacia la izquierda.', 'El ejemplo acompaña la explicación, no la reemplaza.']
        }
      ]
    },
    {
      id: 'restar', t: 'Restar', sec: 'Sección 2.2', pag: '64 y 65', antes: ['sumar'],
      meta: 'Leer una resta como el cambio que falta y comprobarla con una suma.',
      esencial: [
        [`${m('<i>a</i> − <i>b</i>')} es el cambio que lleva desde <i>b</i> hasta <i>a</i>.`, 'Llegada menos partida.'],
        ['Restar un entero equivale a sumar su opuesto.', m('3 − (−4) = 3 + 4 = 7')],
        ['Se comprueba con una suma.', `${m('−4 + 7 = 3')}: desde la partida, el cambio te lleva a la llegada.`]
      ],
      fig: () => recta({ a: -5, b: 4, flechas: [[-4, 3, 'cambio que falta: +7']], puntos: [-4, 3], rot: 'Flecha de −4 a 3, cambio +7' }),
      ejemplo: {
        t: 'Había −5 °C y ahora hay 2 °C. ¿Cuál fue el cambio?',
        pasos: [
          ['2 − (−5)', 'Llegada menos partida.'],
          ['= 2 + 5', 'Restar −5 es sumar su opuesto.'],
          ['= 7', 'La temperatura subió 7 °C.'],
          ['−5 + 7 = 2', 'Comprobamos: llegamos a la temperatura de ahora.']
        ]
      },
      cuidado: 'En la resta importa el orden: 2 − (−5) = 7, pero −5 − 2 = −7. El tamaño es el mismo; el sentido, no.',
      videos: [['restar-un-negativo', 'Restar un negativo']],
      ej: [
        {
          tipo: 'num', ini: [6, 3], rnd: () => [azar(1, 9), azar(2, 9)],
          make: (a, b) => ({
            q: m(`${a} − ${p(-b)}`), r: a + b,
            pistas: [`¿Qué cambio te lleva desde ${n(-b)} hasta ${a}?`, `Desde ${n(-b)} hasta el 0 hay ${b} pasos. ¿Y desde el 0 hasta ${a}?`],
            err: [[a - b, `Calculaste ${m(`${a} − ${b}`)}. Acá restamos ${n(-b)}, que está del otro lado del 0.`], [-a - b, `El tamaño está bien. ¿Hacia qué lado vas desde ${n(-b)} hasta ${a}?`], [b - a, `Revisá: buscamos el cambio desde ${n(-b)} hasta ${a}.`]],
            por: `Restar ${n(-b)} equivale a sumar ${b}. Comprobación: ${m(`${n(-b)} + ${a + b} = ${a}`)}.` + recta({ a: -b - 1, b: a + 1, flechas: [[-b, a, '+' + (a + b)]], puntos: [-b, a], rot: `Flecha de ${n(-b)} a ${a}` })
          })
        },
        {
          tipo: 'num', ini: [4, 5], rnd: () => [azar(1, 8), azar(2, 9)],
          make: (a, b) => ({
            q: m(`${n(-a)} − ${b}`), r: -a - b,
            pistas: [`Escribila como una suma: restar ${b} equivale a sumar...`, `${m(`${n(-a)} + ${p(-b)}`)}: los dos cambios van para el mismo lado.`],
            err: [[b - a, `Ese es el resultado de ${m(`${n(-a)} + ${b}`)}.`], [a + b, 'No hay ninguna multiplicación: los dos cambios van a la izquierda.'], [a - b, `Partís de ${n(-a)}, no de ${a}.`]],
            por: `${m(`${n(-a)} − ${b} = ${n(-a)} + ${p(-b)} = ${n(-a - b)}`)}. Comprobación: ${m(`${b} + ${p(-a - b)} = ${n(-a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 7], rnd: () => [azar(1, 5), azar(2, 12)],
          make: (a, b) => ({
            q: `Un ascensor estaba en el piso ${n(-a)} y ahora está en el ${b}. Escribí en tu hoja la resta que da el cambio. ¿Cuánto da?`, r: a + b,
            pistas: ['El cambio es llegada menos partida.', `La llegada es ${b} y la partida, ${n(-a)}. Queda ${m(`${b} − ${p(-a)}`)}.`],
            err: [[b - a, `Perdiste el signo de la partida: salió de ${n(-a)}, no de ${a}.`], [-a - b, 'Restaste al revés. El ascensor subió: el cambio es positivo.']],
            por: `${m(`${b} − ${p(-a)} = ${b} + ${a} = ${a + b}`)}. Subió ${a + b} pisos. Comprobación: ${m(`${n(-a)} + ${a + b} = ${b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7, 3], rnd: () => { const q = azar(1, 6); return [q + azar(1, 8), q]; },
          make: (a, b) => ({
            q: `Después de perder ${a} puntos, un marcador quedó en ${n(-b)}. ¿Cuántos puntos había antes?`, r: a - b,
            pistas: [`${n(-b)} es el puntaje del final. ¿Hacia dónde tenés que ir para volver al de antes?`, `Buscamos el número que, al sumarle ${n(-a)}, da ${n(-b)}.`],
            err: [[-a - b, `Le restaste ${a} al puntaje del final. ${n(-b)} es lo que quedó después de perder.`], [a + b, `Probá tu respuesta: ${m(`${a + b} − ${a} = ${b}`)}, y quedó en ${n(-b)}.`]],
            por: `${m(`${n(-b)} − ${p(-a)} = ${n(-b)} + ${a} = ${a - b}`)}. Comprobación: ${m(`${a - b} + ${p(-a)} = ${n(-b)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien calculó ${m('−2 − 6 = 4')}. Mostrale con una suma que no puede ser y explicá cuál es el resultado.`,
          modelo: 'Si diera 4, desde 6 el cambio 4 tendría que llevar a −2. Pero 6 + 4 = 10. El cambio que lleva desde 6 hasta −2 es −8, porque 6 + (−8) = −2. Entonces −2 − 6 = −8.',
          mirar: ['Usa una suma para comprobar, no repite la resta.', 'Llega a −8.', 'Explica que son 8 pasos hacia la izquierda, o que restar 6 es sumar −6.']
        }
      ]
    },
    {
      id: 'multiplicar', t: 'Multiplicar', sec: 'Secciones 3 a 3.4', pag: '65 a 69', antes: ['sumar'],
      meta: 'Decidir el signo de un producto y poder explicar por qué.',
      esencial: [
        ['Más por menos: saltos hacia la izquierda.', `${m('3 × (−2) = −6')}: tres saltos de largo 2.`],
        ['Menos por más: damos vuelta el producto.', `${m('(−2) × 3 = 3 × (−2) = −6')}. Queremos conservar la conmutatividad.`],
        ['Menos por menos: tiene que compensar.', 'Es el único valor que conserva las propiedades. Está en el ejemplo de abajo.'],
        ['Multiplicar por −1 refleja en el 0.', 'Multiplicar por −2 duplica la distancia al 0 y refleja.']
      ],
      fig: () => saltos(3, -2),
      signos: '×',
      ejemplo: {
        t: '¿Por qué (−2) × (−4) tiene que ser 8?',
        pasos: [
          ['(−2) × 0 = 0', 'Conservamos el producto por cero.'],
          ['(−2) × [4 + (−4)] = 0', '4 y −4 son opuestos: suman 0.'],
          ['(−2) × 4 + (−2) × (−4) = 0', 'Distribuimos el factor −2.'],
          ['−8 + (−2) × (−4) = 0', 'Menos por más da menos.'],
          ['(−2) × (−4) = 8', 'El único número que compensa −8 es 8.']
        ]
      },
      cuidado: 'La regla de los signos es para multiplicar y dividir. No sirve para sumar: (−2) × (−4) = 8, pero −2 + (−4) = −6.',
      videos: [['signos-1', 'Más por más, más por menos, menos por más'], ['signos-2', 'Menos por menos'], ['estirar-la-recta', 'Estirar y reflejar la recta']],
      ej: [
        {
          tipo: 'num', ini: [4, 3], rnd: () => [azar(2, 5), azar(2, 9)],
          make: (a, b) => ({
            q: m(`${a} × ${p(-b)}`), r: -a * b,
            pistas: ['Leelo como saltos. ¿Cuántos son y hacia qué lado van?', `${a} saltos de largo ${b} hacia la izquierda, desde el 0.`],
            err: [[a * b, 'La distancia está bien. ¿Hacia qué lado van los saltos?'], [a - b, `Eso es ${m(`${a} + ${p(-b)}`)}. Acá son ${a} saltos.`], [-a - b, 'Sumaste. Acá se repite el mismo salto.']],
            por: `${a} saltos de largo ${b} hacia la izquierda.` + (a * b <= 24 ? saltos(a, -b) : '')
          })
        },
        {
          tipo: 'num', ini: [3, 5], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (a, b) => ({
            q: `¿Qué número falta?${pasos([[`${p(-a)} × [${b} + ${p(-b)}] = 0`, 'Suma de opuestos.'], [`<span class="hueco">?</span> + ${p(-a)} × ${p(-b)} = 0`, `Distribuimos el factor ${n(-a)}.`]])}`, r: -a * b,
            pistas: [`Al distribuir, ${n(-a)} multiplica a cada uno de los dos números del corchete.`, `Falta el producto de ${n(-a)} por ${b}. Dalo vuelta: ${m(`${b} × ${p(-a)}`)}.`],
            err: [[a * b, `${m(`${p(-a)} × ${b}`)} es menos por más.`]],
            por: `${m(`${p(-a)} × ${b} = ${n(-a * b)}`)}. Entonces ${m(`${p(-a)} × ${p(-b)}`)} tiene que ser ${a * b}, el número que compensa ${n(-a * b)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 7], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (a, b) => ({
            q: m(`${p(-a)} × ${p(-b)}`), r: a * b,
            pistas: [`Empezá por uno que ya sepas: ¿cuánto vale ${m(`${p(-a)} × ${b}`)}?`, `Sumado a ${n(-a * b)}, el producto que buscás tiene que dar 0.`],
            err: [[-a * b, `Si diera ${n(-a * b)}, al sumarlo con ${m(`${p(-a)} × ${b} = ${n(-a * b)}`)} no daría 0.`], [-a - b, 'Sumaste los dos números. Acá hay una multiplicación.']],
            por: `${m(`${n(-a * b)} + ${p(-a)} × ${p(-b)} = 0`)}. El número que compensa ${n(-a * b)} es ${a * b}.`
          })
        },
        {
          tipo: 'num', ini: [2, 5, 3], rnd: () => [azar(2, 5), azar(2, 5), azar(2, 5)],
          make: (a, b, c) => ({
            q: m(`${p(-a)} × ${p(-b)} × ${p(-c)}`), r: -a * b * c,
            pistas: ['Multiplicá primero dos factores y después el tercero.', `Los dos primeros dan ${a * b}. Ahora queda ${m(`${a * b} × ${p(-c)}`)}.`],
            err: [[a * b * c, 'Dos factores negativos se compensan. ¿Qué hace el tercero?'], [-a - b - c, 'Sumaste. Acá hay dos multiplicaciones.']],
            por: `${m(`${p(-a)} × ${p(-b)} = ${a * b}`)} y ${m(`${a * b} × ${p(-c)} = ${n(-a * b * c)}`)}. El tercer factor vuelve a cambiar el signo.`
          })
        },
        {
          tipo: 'op', ini: [3], rnd: () => [azar(1, 5)],
          make: k => ({
            q: `Un punto está en ${n(-k)}. Si lo multiplicás por −2, ¿qué le pasa?`, ok: 2,
            ops: ['Queda del mismo lado, al doble de distancia del 0', 'Cruza el 0 y queda a la misma distancia', 'Cruza el 0 y queda al doble de distancia'],
            pistas: ['Multiplicar por −1 lleva cada número a su opuesto.', `Hacelo en dos pasos: primero por 2 y después por −1.`],
            err: [[0, `Eso pasa al multiplicar por 2: ${m(`2 × ${p(-k)} = ${n(-2 * k)}`)}.`], [1, `Eso pasa al multiplicar por −1: ${m(`(−1) × ${p(-k)} = ${k}`)}.`]],
            por: `${m(`(−2) × ${p(-k)} = ${2 * k}`)}: duplica la distancia y refleja.` + recta({ a: -2 * k - 1, b: 2 * k + 1, puntos: [-k, 2 * k], eje: true, escuadra: [-k, 2 * k, '× (−2)'], rot: `El punto ${n(-k)} pasa a ${2 * k}` })
          })
        },
        {
          tipo: 'txt', q: `Alguien de tu curso cree que ${m('(−6) × (−3) = −18')}. Explicale por qué no puede ser, sin decirle "menos por menos da más".`,
          modelo: '(−6) × [3 + (−3)] tiene que dar 0, porque 3 + (−3) = 0. Al distribuir queda (−6) × 3 + (−6) × (−3) = 0, o sea −18 + (−6) × (−3) = 0. Si el producto fuera −18, daría −36 y no 0. Tiene que ser 18, que compensa a −18.',
          mirar: ['Parte de algo que vale 0.', 'Distribuye y aparece −18.', 'Dice por qué 18 funciona y −18 no.', 'No usa la regla como razón: es lo que hay que explicar.']
        }
      ]
    },
    {
      id: 'dividir', t: 'Dividir y combinar', sec: 'Sección 3.6', pag: '70 y 71', antes: ['restar', 'multiplicar'],
      meta: 'Decidir el signo de un cociente, comprobarlo y resolver cuentas combinadas.',
      esencial: [
        ['Dividir es buscar el factor que falta.', `${m('(−21) ÷ 3 = −7')}, porque ${m('3 × (−7) = −21')}.`],
        ['Los signos siguen la regla del producto.', 'Iguales, cociente positivo. Distintos, negativo.'],
        ['No se puede dividir por 0.', `En ${m('5 ÷ 0')} ningún factor sirve; en ${m('0 ÷ 0')} sirven todos. En cambio, ${m('0 ÷ (−3) = 0')}.`],
        ['En una cuenta combinada, primero × y ÷; después + y −.', 'Es la convención del capítulo 2.']
      ],
      signos: '÷',
      ejemplo: {
        t: 'Calcular (−18) ÷ 3 − 2 × (−4)',
        pasos: [
          ['(−18) ÷ 3 = −6', 'Primero la división. Comprobamos: 3 × (−6) = −18.'],
          ['2 × (−4) = −8', 'También el producto va antes que la resta.'],
          ['−6 − (−8)', 'Ahora sí, la resta.'],
          ['= −6 + 8', 'Restar es sumar el opuesto.'],
          ['= 2', 'Sumamos.']
        ]
      },
      cuidado: 'Las cuentas no se hacen siempre de izquierda a derecha. En 1 − 3 × (−2) el producto va primero: da 7, no 4.',
      videos: [['signo-del-cociente', '¿Qué signo tiene el cociente?']],
      ej: [
        {
          tipo: 'num', ini: [7, 4], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (q, d) => ({
            q: m(`${p(-q * d)} ÷ ${d}`), r: -q,
            pistas: ['Anticipá el signo: ¿los dos números tienen el mismo signo?', `¿Qué número por ${d} da ${n(-q * d)}?`],
            err: [[q, `Comprobá: ${m(`${d} × ${q} = ${q * d}`)}, y tenía que dar ${n(-q * d)}.`]],
            por: `${m(`${d} × ${p(-q)} = ${n(-q * d)}`)}. Signos distintos, cociente negativo.`
          })
        },
        {
          tipo: 'num', ini: [8, 6], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (q, d) => ({
            q: m(`${p(-q * d)} ÷ ${p(-d)}`), r: q,
            pistas: ['Anticipá el signo: ¿los dos números tienen el mismo signo?', `¿Qué número por ${n(-d)} da ${n(-q * d)}?`],
            err: [[-q, `Comprobá: ${m(`${p(-d)} × ${p(-q)} = ${q * d}`)}, y tenía que dar ${n(-q * d)}.`]],
            por: `${m(`${p(-d)} × ${q} = ${n(-q * d)}`)}. Signos iguales, cociente positivo.`
          })
        },
        {
          tipo: 'op', ini: [6], rnd: () => [azar(2, 12)],
          make: a => ({
            q: '¿Cuál de estas divisiones no se puede hacer?', ok: 1, ops: [m(`0 ÷ ${p(-a)}`), m(`${p(-a)} ÷ 0`), m(`${p(-a)} ÷ ${a}`)],
            pistas: ['En cada una, preguntate qué factor falta.', '¿Qué número, multiplicado por 0, da algo distinto de 0?'],
            err: [[0, `Se puede: da 0, porque ${m(`${p(-a)} × 0 = 0`)}.`], [2, `Se puede: da −1, porque ${m(`${a} × (−1) = ${n(-a)}`)}.`]],
            por: `Ningún número multiplicado por 0 da ${n(-a)}. En cambio, ${m(`0 ÷ ${p(-a)} = 0`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 2, 4], rnd: () => [azar(1, 9), azar(2, 6), azar(2, 6)],
          make: (a, b, c) => ({
            q: m(`${a} − ${b} × ${p(-c)}`), r: a + b * c,
            pistas: ['¿Qué cuenta va primero, la resta o el producto?', `El producto da ${n(-b * c)}. Queda ${m(`${a} − ${p(-b * c)}`)}.`],
            err: [[(a - b) * -c, 'Resolviste de izquierda a derecha. El producto va antes que la resta.'], [a - b * c, `El producto da ${n(-b * c)}. Restar un negativo equivale a sumar su opuesto.`]],
            por: `${m(`${a} − ${p(-b * c)} = ${a} + ${b * c} = ${a + b * c}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 4, 2, 5], rnd: () => [azar(2, 6), azar(2, 6), azar(2, 5), azar(2, 6)],
          make: (q, d, a, b) => ({
            q: m(`${p(-q * d)} ÷ ${d} + ${a} × ${p(-b)}`), r: -q - a * b,
            pistas: ['Resolvé por separado la división y el producto.', `La división da ${n(-q)}. ¿Cuánto da ${m(`${a} × ${p(-b)}`)}?`],
            err: [[q - a * b, `Revisá el signo de ${m(`${p(-q * d)} ÷ ${d}`)}.`], [-q + a * b, `Revisá el signo de ${m(`${a} × ${p(-b)}`)}.`], [q + a * b, 'Los dos resultados son negativos. En una suma no vale "menos por menos".'], [(-q + a) * -b, 'Primero el producto y la división; la suma va al final.']],
            por: `${m(`${n(-q)} + ${p(-a * b)} = ${n(-q - a * b)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien escribió ${m('(−24) ÷ (−6) = −4')}. ¿Cómo comprobás, sin usar la regla de los signos, que ese resultado no puede ser?`,
          modelo: 'Multiplico el divisor por el cociente. (−6) × (−4) = 24, y tenía que dar −24. Pruebo con 4: (−6) × 4 = −24. Entonces el cociente es 4.',
          mirar: ['Comprueba con un producto, no repite la división.', 'Compara con el dividendo, −24.', 'Llega a 4.']
        }
      ]
    }
  ],

  // Dos preguntas por tema. Cada opción equivocada dice qué puede haber pasado.
  diag: [
    { t: 'ordenar', q: '¿Dónde están ordenados de menor a mayor?', ok: 1, ops: ['−4, −9, 0, 2', '−9, −4, 0, 2', '0, 2, −4, −9'], err: { 0: 'Comparaste los negativos por su distancia al 0. −9 está a la izquierda de −4.', 2: 'Ordenaste sin mirar el signo. Los negativos van antes que el 0.' } },
    { t: 'ordenar', q: '<i>a</i> vale −6. ¿Cuánto vale −<i>a</i>?', ok: 2, ops: ['−6', 'No se puede: <i>a</i> ya es negativo', '6'], err: { 0: '−<i>a</i> es el opuesto de <i>a</i>, y el opuesto de −6 es 6.', 1: 'Todos los enteros tienen opuesto. El de −6 es 6.' } },
    { t: 'sumar', q: `¿Cuánto da ${m('−7 + 3')}?`, ok: 0, ops: ['−4', '−10', '4'], err: { 1: 'Sumaste las distancias, pero los cambios van para lados contrarios.', 2: 'La distancia está bien. Sobran pasos hacia la izquierda: es −4.' } },
    { t: 'sumar', q: `¿Cuánto da ${m('−6 + (−2)')}?`, ok: 2, ops: ['8', '−4', '−8'], err: { 0: 'Usaste en una suma la regla de los signos de la multiplicación.', 1: 'Restaste las distancias, pero los dos cambios van para el mismo lado.' } },
    { t: 'restar', q: 'A la mañana había −3 °C y a la tarde, 8 °C. ¿Qué cuenta da el cambio de temperatura?', ok: 1, ops: [m('8 − 3 = 5'), m('8 − (−3) = 11'), m('−3 − 8 = −11')], err: { 0: 'Perdiste el signo de la partida: había −3 °C, no 3 °C.', 2: 'Restaste al revés. El cambio es llegada menos partida.' } },
    { t: 'restar', q: `¿Cuánto da ${m('4 − (−5)')}?`, ok: 0, ops: ['9', '−1', '−9'], err: { 1: `Calculaste ${m('4 − 5')}. Restar −5 equivale a sumar 5.`, 2: 'El tamaño está bien, pero desde −5 hasta 4 se va hacia la derecha.' } },
    { t: 'multiplicar', q: `¿Cuánto da ${m('(−4) × 5')}?`, ok: 2, ops: ['20', '1', '−20'], err: { 0: 'La distancia está bien. Son cinco saltos de 4 hacia la izquierda.', 1: 'Sumaste en lugar de multiplicar.' } },
    { t: 'multiplicar', q: `Sabemos que ${m('−12 + (−6) × (−2) = 0')}. ¿Cuánto vale ${m('(−6) × (−2)')} y por qué?`, ok: 1, ops: ['−12, porque los dos factores son negativos', '12, porque es el número que compensa −12', '12, porque dos signos menos siempre dan más'], err: { 0: 'Si fuera −12, la suma daría −24 y no 0.', 2: `El número está bien, pero la razón no: en ${m('−6 + (−2)')} también hay dos menos y da −8.` } },
    { t: 'dividir', q: `¿Cuánto da ${m('(−45) ÷ (−9)')}?`, ok: 0, ops: ['5', '−5', 'No se puede: tiene que haber un positivo'], err: { 1: `Comprobá: ${m('(−9) × (−5) = 45')}, y tenía que dar −45.`, 2: `Se puede: buscamos qué número por −9 da −45.` } },
    { t: 'dividir', q: `¿Cuánto da ${m('4 − 2 × (−3)')}?`, ok: 2, ops: ['−6', '−2', '10'], err: { 0: 'Resolviste de izquierda a derecha. El producto va antes que la resta.', 1: `El producto está bien, da −6. Pero ${m('4 − (−6) = 4 + 6')}.` } }
  ],

  examen: [
    {
      temas: ['ordenar'], q: ['Dos equipos terminaron un torneo de preguntas con −7 y −2 puntos.', ['¿Cuál terminó con más puntos? Ubicá los dos números en una recta y explicá cómo se ve ahí.', 'Ordená de menor a mayor los dos puntajes y sus opuestos.']],
      res: ['<b>a)</b> El de −2: está a la derecha de −7.' + recta({ a: -8, b: 8, puntos: [-7, -2], rot: '−7 y −2 en la recta' }), `<b>b)</b> ${m('−7 < −2 < 2 < 7')}.`],
      si: '"−2 está más a la derecha, por eso es mayor."', no: '"−2, porque es más chico el número." La respuesta es correcta, pero no explica cómo se ve en la recta.'
    },
    {
      temas: ['restar', 'sumar'], q: ['Un ascensor estaba en el piso −3 y subió hasta el 6.', ['Escribí una resta que dé el cambio. Calculala y comprobala con una suma.', 'Desde ahí, el cambio fue de −8 pisos. ¿A qué piso llegó?']],
      res: [`<b>a)</b> ${m('6 − (−3) = 6 + 3 = 9')}. Comprobación: ${m('−3 + 9 = 6')}.`, `<b>b)</b> ${m('6 + (−8) = −2')}. Llegó al piso −2.`],
      si: 'La resta está en el orden llegada menos partida y la comprobación es una suma.', no: `Solo escribir "subió 9". También ${m('6 − 3 = 3')}, que pierde el signo de la partida.`
    },
    {
      temas: ['sumar'], q: [`Calculá ${m('−12 + 5 + 12 + (−9)')} eligiendo un orden que te ahorre trabajo. Explicá qué hiciste.`],
      res: [`${m('[−12 + 12] + [5 + (−9)]')} ${m('= 0 + (−4) = −4')}. Cambié el orden y agrupé los opuestos, que suman 0.`],
      si: 'Muestra qué números juntó y por qué. Decir "conmutativa y asociativa" suma, pero lo importante es la razón.', no: 'Escribir solo −4: es correcto, pero no se ve el orden que elegiste.'
    },
    {
      temas: ['multiplicar'], q: [`Partí de ${m('(−6) × [4 + (−4)] = 0')} para decidir cuánto vale ${m('(−6) × (−4)')}. Escribí la razón de cada paso.`],
      res: [pasos([['(−6) × [4 + (−4)] = 0', '4 y −4 suman 0, y multiplicar por 0 da 0.'], ['(−6) × 4 + (−6) × (−4) = 0', 'Distribuimos el factor −6.'], ['−24 + (−6) × (−4) = 0', 'Menos por más da menos.'], ['(−6) × (−4) = 24', 'Es el único número que compensa −24.']])],
      si: 'Cada paso tiene una razón, aunque sea con tus palabras: "reparto el −6 entre los dos números".', no: 'Llegar a 24 "porque menos por menos da más". Eso es lo que había que explicar.'
    },
    {
      temas: ['dividir'], q: ['', [`Sin calcular, decidí el signo de ${m('(−72) ÷ 9')} y el de ${m('(−72) ÷ (−9)')}. Después calculalos y comprobalos con un producto.`, `Calculá ${m('−5 − 2 × (−6)')}. Indicá qué hiciste primero y por qué.`]],
      res: [`<b>a)</b> Negativo y positivo. ${m('(−72) ÷ 9 = −8')}, porque ${m('9 × (−8) = −72')}. ${m('(−72) ÷ (−9) = 8')}, porque ${m('(−9) × 8 = −72')}.`, `<b>b)</b> Primero el producto, por la convención del orden de cálculo: ${m('−5 − (−12)')} ${m('= −5 + 12 = 7')}.`],
      si: 'Comprueba con el producto y dice que la multiplicación va antes que la resta.', no: 'En b, dar 42: es resolver de izquierda a derecha.'
    },
    {
      temas: ['multiplicar'], q: ['¿Es cierto que, si multiplicás cualquier entero por −2, el resultado siempre es menor que ese entero? Justificá tu respuesta.'],
      res: [`No. Por ejemplo, ${m('(−2) × (−3) = 6')}, y 6 es mayor que −3.`],
      si: 'Un solo contraejemplo bien calculado alcanza para mostrar que "siempre" es falso.', no: `Dar un ejemplo que sí cumple, como ${m('(−2) × 5 = −10')}, y decir que es cierto. O contestar "no siempre" sin mostrar ningún caso.`
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[4].resumen = {
  ordenar: [
    ['Cuál es menor', 'El que está más a la izquierda en la recta.', '{−5 < −2}: el −5 está a la izquierda del −2.', '{a < b} cuando {a} está a la izquierda de {b}.', 'Entre los negativos, el que parece más grande es el menor.'],
    ['Opuestos', 'Están a la misma distancia del 0, uno de cada lado. Si los sumás, da 0.', '5 y −5: {5 + (−5) = 0}.', '{a + (−a) = 0}', ''],
    ['Opuesto del opuesto', 'Si das vuelta un número dos veces, volvés al mismo.', 'El opuesto de −5 es 5: {−(−5) = 5}.', '{−(−a) = a}', '']
  ],
  sumar: [
    ['Los dos con el mismo signo', 'Avanzás dos veces para el mismo lado: sumá las distancias y dejá el signo.', '{−3 + (−4) = −7}: 3 a la izquierda y 4 más a la izquierda.', '', ''],
    ['Uno positivo y otro negativo', 'Van para lados contrarios: restá las distancias. Queda el signo del que está más lejos del 0.', '{−3 + 5 = 2}: 3 a la izquierda y 5 a la derecha.', '', 'Si están a la misma distancia del 0, se anulan y da 0.'],
    ['Cambiar el orden y agrupar', 'También vale con negativos. Conviene juntar primero los que se anulan.', '{7 + 4 + (−7) = 4}, porque 7 y −7 se anulan.', '{a + b = b + a}<br>{(a + b) + c = a + (b + c)}', '']
  ],
  restar: [
    ['Restar', 'Es lo mismo que sumar el opuesto.', '{3 − 7 = 3 + (−7) = −4}', '{a − b = a + (−b)}', ''],
    ['Restar un negativo', 'Es sumar: el opuesto de un negativo es positivo.', '{3 − (−4) = 3 + 4 = 7}', '{a − (−b) = a + b}', 'El cambio vale cuando los dos signos menos van pegados. En {−3 − 4 = −7} no hay nada que cambiar.'],
    ['Cuánto cambió', 'Al número de llegada, restale el de partida.', 'La temperatura pasó de −4° a 3°: {3 − (−4) = 7}. Subió 7°.', 'cambio = llegada − partida', 'Si da negativo, bajó.']
  ],
  multiplicar: [
    ['Signos distintos', 'Uno positivo y otro negativo: da negativo.', '{3 × (−2) = −6}: son 3 saltos de 2 hacia la izquierda.', '{a × (−b) = −(a × b)}<br>{(−a) × b = −(a × b)}', ''],
    ['Signos iguales', 'Dos positivos o dos negativos: da positivo.', '{(−3) × (−2) = 6}', '{(−a) × (−b) = a × b}', 'Esta regla es para multiplicar. En la suma no vale: {−3 + (−2) = −5}.'],
    ['Multiplicar por −1', 'Da el opuesto.', '{(−1) × 5 = −5}', '{(−1) × a = −a}', ''],
    ['Lo que ya sabías sigue valiendo', 'Podés cambiar el orden, agrupar y multiplicar por partes, también con negativos.', '{(−2) × (10 + 3) = −20 + (−6) = −26}', '{a × b = b × a}<br>{(a × b) × c = a × (b × c)}<br>{a × (b + c) = a × b + a × c}', '']
  ],
  dividir: [
    ['Dividir', 'Buscá qué número, multiplicado por el divisor, da el dividendo.', '{(−21) ÷ 3 = −7}, porque {3 × (−7) = −21}.', '{a ÷ b = q} cuando {b × q = a}', ''],
    ['El signo', 'Igual que al multiplicar. Signos iguales: positivo. Signos distintos: negativo.', '{(−12) ÷ (−4) = 3} y {(−12) ÷ 4 = −3}', '', ''],
    ['El 0 en la división', '0 dividido por otro número da 0. Por 0 no se puede dividir.', '{0 ÷ (−3) = 0}. En cambio, {(−3) ÷ 0} no tiene resultado.', '', ''],
    ['Varias cuentas juntas', 'Primero los paréntesis, después × y ÷, y al final + y −.', '{−2 + 3 × (−4)}: primero {3 × (−4) = −12} y después {−2 + (−12) = −14}.', '', 'El paréntesis de (−4) solo muestra el signo: no hay ninguna cuenta adentro.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[4].figs = { ordenar: 0, sumar: 1, restar: 2, multiplicar: 0 };
