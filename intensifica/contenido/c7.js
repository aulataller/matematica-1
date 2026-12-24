// Capítulo 7
CAPS[7] = (() => {
const K = '<i>k</i>', Y = '<i>y</i>';
const dec = v => +v.toFixed(6);
return {
  num: 7, titulo: 'Proporcionalidad: directa, inversa y porcentajes', corto: 'proporcionalidad y porcentaje',
  mapa: [['reconocer'], ['calcular', 'inversa'], ['tasas', 'porcentaje']],
  previo: 'Este capítulo usa <a href="#5/multiplicar">multiplicar fracciones</a>, <a href="#5/dividir">dividirlas</a> y <a href="#5/decimales">decimales</a> (capítulo 5).',
  pregunta: '¿cuándo alcanza un solo dato para predecir todos los demás, y cuándo un dato engaña?',

  temas: [
    {
      id: 'reconocer', t: 'Reconocer una proporcionalidad', sec: 'Sección 1', pag: '108 a 110', antes: [],
      meta: 'Decidir si dos cantidades son proporcionales y encontrar la constante.',
      esencial: [
        ['Dos cantidades son proporcionales si una se obtiene multiplicando la otra siempre por el mismo número.', `Ese número es la constante: ${m(`${Y} = ${K}${x}`)}.`],
        ['La constante es lo que corresponde a 1.', 'Si 1 prenda cuesta $4.000, la constante es $4.000 por prenda.'],
        ['Para comprobarlo, dividí en cada fila.', 'Si el cociente es siempre el mismo, es proporcional.'],
        ['El doble de una es el doble de la otra. Y a 0 le corresponde 0.', ''],
        ['Ampliar no es sumar lo mismo a cada medida.', 'Es multiplicarlas por el mismo número. Si no, las piezas no encajan.']
      ],
      fig: () => tabla(['Prendas', 'Importe', 'Importe ÷ prendas'], [[1, '$4.000', '$4.000'], [2, '$8.000', '$4.000'], [3, '$12.000', '$4.000'], [6, '$24.000', '$4.000']], 'llana'),
      ejemplo: {
        t: 'Una bolsa de 1 kg cuesta $1.500 y una de 3 kg, $3.900. ¿El precio es proporcional al peso?',
        pasos: [
          [`${fr(1500, 1)} = 1.500`, 'Precio por kilo en la bolsa chica.'],
          [`${fr(3900, 3)} = 1.300`, 'Precio por kilo en la grande.'],
          ['1.500 y 1.300', 'Los cocientes son distintos.'],
          ['No es proporcional', 'Con el primer dato no se podía predecir el segundo.']
        ]
      },
      cuidado: 'Que las dos cantidades aumenten no alcanza. Un bebé crece con la edad, pero a los 10 años no mide diez veces lo que medía al año.',
      videos: [['rompecabezas', 'El rompecabezas que no encaja']],
      ej: [
        {
          tipo: 'op', ini: [3, 5], rnd: () => [azar(3, 9), azar(2, 7)],
          make: (k, e) => ({
            q: '¿Cuál de estas tablas es de proporcionalidad directa?', ok: 1,
            ops: [`1 → ${k + e}; 2 → ${2 * k + e}; 3 → ${3 * k + e}`, `1 → ${k}; 2 → ${2 * k}; 3 → ${3 * k}`, `1 → ${k}; 2 → ${k + 1}; 3 → ${k + 2}`],
            pistas: ['En cada par, dividí el segundo número por el primero.', 'El cociente tiene que ser siempre el mismo.'],
            err: [[0, `Aumenta siempre ${k}, pero los cocientes cambian: a 1 le corresponde ${k + e} y a 2 no le corresponde el doble.`], [2, 'Se suma 1 cada vez. El doble de 1 no lleva al doble.']],
            por: `El cociente es siempre ${k}: esa es la constante.`
          })
        },
        {
          tipo: 'num', ini: [4, 14000], rnd: () => { const a = azar(2, 8), k = elegir(1.5, 2.5, 3.5, 4.5, 6, 7, 12); return [a, a * k * 1000]; },
          make: (a, b) => ({
            q: `${a} metros de cinta cuestan $${n(b)} y el precio por metro es siempre el mismo. ¿Cuál es la constante, en pesos por metro?`, r: b / a,
            pistas: ['La constante es lo que cuesta 1 metro.', `Repartí ${n(b)} entre ${a}.`],
            err: [[b - a, 'Restaste. La constante es un cociente.'], [a * b, 'Multiplicaste. Buscás cuánto cuesta un solo metro.']],
            por: `${m(`${fr(b, a)} = ${n(b / a)}`)}. Comprobación: ${m(`${a} · ${n(b / a)} = ${n(b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 6, 10], rnd: () => { const k = elegir(1.5, 2, 2.5, 3), a = 2 * azar(1, 4); let b; do b = 2 * azar(2, 7); while (a === b); return [a, a * k, b]; },
          make: (a, c, b) => ({
            q: `En la ampliación de una foto, lo que medía ${a} cm pasó a medir ${c} cm. ¿Cuánto mide en la copia lo que medía ${b} cm?`, r: b * c / a, u: 'cm',
            pistas: ['¿Por cuánto se multiplicó la primera medida?', `La constante es ${m(`${fr(c, a)} = ${n(c / a)}`)}.`],
            err: [[b + c - a, `Sumaste ${c - a}. Si a cada medida se le suma lo mismo, la foto se deforma.`], [b, 'Esa es la medida original.']],
            por: `${m(`${b} · ${n(c / a)} = ${n(b * c / a)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿En cuál de estas situaciones hay proporcionalidad directa?', ok: 2,
            ops: ['La edad y la altura de una persona', 'Los kilómetros de un viaje en taxi y lo que cuesta, si hay bajada de bandera', 'Los litros de nafta y lo que se paga, a precio fijo por litro'],
            pistas: ['¿A 0 le corresponde 0?', '¿Al doble le corresponde siempre el doble?'],
            err: [[0, 'Crecen juntas, pero al doble de edad no le corresponde el doble de altura.'], [1, 'Con 0 kilómetros ya se paga la bajada. El doble de kilómetros no cuesta el doble.']],
            por: 'Cada litro cuesta lo mismo: el doble de litros cuesta el doble, y 0 litros, 0.'
          })
        },
        {
          tipo: 'txt', q: 'Una figura tiene dos piezas de 2 cm y 3 cm que juntas ocupan un borde de 5 cm. Alguien la amplía sumando 1 cm a cada medida. ¿Por qué no encaja?',
          modelo: 'Las piezas pasan a medir 3 y 4 cm: juntas, 7. Pero el borde pasa de 5 a 6 cm. No coinciden, porque a las piezas les sumó 1 dos veces y al borde, una sola. Si multiplica todo por el mismo número, por ejemplo por 1,5, las piezas miden 3 y 4,5 y el borde 7,5: encajan.',
          mirar: ['Compara la suma de las piezas con el borde.', 'Dice que hay que multiplicar por el mismo número.']
        }
      ]
    },
    {
      id: 'calcular', t: 'Cálculo de un valor desconocido', sec: 'Sección 2', pag: '111 y 112', antes: ['reconocer'],
      meta: 'Usar tres caminos y elegir el más corto en cada caso.',
      esencial: [
        ['Por cuántas veces.', '12 m son 4 veces 3 m, así que cuestan 4 veces más.'],
        ['Pasando por la unidad.', 'Calculás cuánto corresponde a 1 y multiplicás.'],
        ['Juntando pares conocidos.', 'Para 10 L: dos lotes de 4 L y medio lote.'],
        ['Los tres dan lo mismo.', 'Todos usan que lo que corresponde a cada unidad no cambia. Uno sirve para comprobar el otro.']
      ],
      ejemplo: {
        t: 'Con 6 vasos de agua van 9 medidas de jugo. ¿Cuántas medidas van con 14 vasos?',
        pasos: [
          [`${fr(9, 6)} = 1,5`, 'Por la unidad: una medida y media por vaso.'],
          ['14 · 1,5 = 21', 'Van 21 medidas.'],
          ['9 + 9 + 3 = 21', 'Comprobamos juntando: 6 + 6 + 2 vasos.']
        ]
      },
      cuidado: 'Antes de usar cualquiera de los tres, preguntate si es proporcional. Si 2 remeras tardan 3 horas en secarse al sol, 4 remeras tardan lo mismo, no 6 horas.',
      videos: [['tres-caminos', 'Tres caminos, un resultado']],
      ej: [
        {
          tipo: 'num', ini: [3, 7000, 5], rnd: () => [azar(2, 6), 500 * azar(5, 30), azar(3, 8)],
          make: (a, b, k) => ({
            q: `${a} kg cuestan $${n(b)}. ¿Cuántos pesos cuestan ${a * k} kg, al mismo precio por kilo?`, r: b * k,
            pistas: [`¿Cuántas veces entran ${a} kg en ${a * k} kg?`, `${a * k} es ${k} veces ${a}.`],
            err: [[b + a * k - a, 'Sumaste la diferencia. Hay que multiplicar.'], [a * k * b, `Multiplicaste por los kilos. $${n(b)} es el precio de ${a} kg, no de 1.`]],
            por: `${m(`${k} · ${n(b)} = ${n(b * k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 10, 7], rnd: () => { const a = azar(2, 6), k = elegir(1.5, 2.5, 3, 3.5, 4, 5); let c; do c = azar(3, 13); while (c % a === 0); return [a, a * k, c]; },
          make: (a, b, c) => ({
            q: `Una bomba saca ${n(b)} litros en ${a} minutos, siempre al mismo ritmo. ¿Cuántos litros saca en ${c} minutos?`, r: c * b / a, u: 'L',
            pistas: ['¿Cuántos litros saca en 1 minuto?', `En un minuto saca ${m(`${fr(b, a)} = ${n(b / a)}`)} L.`],
            err: [[b + c - a, 'Sumaste los minutos de diferencia. En cada minuto salen más o menos litros que 1.'], [b / a, 'Eso es lo que saca en 1 minuto.']],
            por: `${m(`${c} · ${n(b / a)} = ${n(c * b / a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2500, 6], rnd: () => [elegir(1500, 2500, 3500, 4500, 8000, 12000), azar(3, 12)],
          make: (k, a) => ({
            q: `El metro de tela cuesta $${n(k)} y se pagaron $${n(k * a)}. ¿Cuántos metros se compraron?`, r: a, u: 'm',
            pistas: ['Ahora la constante es conocida y falta la cantidad.', `¿Cuántas veces entra ${n(k)} en ${n(k * a)}?`],
            err: [[k * k * a, 'Multiplicaste. Ya tenés el total y buscás los metros.'], [k * a - k, 'Restaste.']],
            por: `${m(`${fr(k * a, k)} = ${a}`)}. Comprobación: ${m(`${a} · ${n(k)} = ${n(k * a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 6], rnd: () => [elegir(4, 6, 8), 2 * azar(3, 9)],
          make: (a, b) => ({
            q: `Una receta para ${a} personas lleva ${b} huevos... de codorniz. ¿Cuántos hacen falta para ${a + a / 2} personas?`.replace('huevos... de codorniz', 'cucharadas de azúcar').replace('¿Cuántos', '¿Cuántas'), r: b + b / 2,
            pistas: [`${a + a / 2} personas son ${a} y la mitad de ${a}.`, `Una receta entera lleva ${b}; media receta, ${b / 2}.`],
            err: [[b + a / 2, `Sumaste las ${a / 2} personas que se agregan. Hay que agregar lo que comen.`], [2 * b, `Eso alcanza para ${2 * a} personas.`]],
            por: `${m(`${b} + ${b / 2} = ${b + b / 2}`)}.`
          })
        },
        {
          tipo: 'txt', q: '"Si 1 albañil hace una pared en 6 días, 2 albañiles la hacen en 12". ¿Está bien usar la proporcionalidad directa? Explicá.',
          modelo: 'No. Con más gente se tarda menos, no más. Si los dos trabajan al mismo ritmo, tardan la mitad: 3 días. Al duplicar una cantidad, la otra no se duplica: se divide por 2.',
          mirar: ['Dice que con el doble de personas no se tarda el doble.', 'Aclara que supone el mismo ritmo.']
        }
      ]
    },
    {
      id: 'inversa', t: 'Proporcionalidad inversa', sec: 'Sección 5', pag: '116 a 118', antes: ['reconocer'],
      meta: 'Reconocer cuándo lo que se conserva es el producto.',
      esencial: [
        ['Dos cantidades son inversamente proporcionales si su producto es siempre el mismo.', `${m(`${x}${Y} = ${K}`)}`],
        ['Si una se multiplica por 2, la otra se divide por 2.', 'Con cualquier factor pasa igual.'],
        ['Preguntate qué total no cambia.', 'Los 24 cuadraditos, los litros de la pileta, los kilómetros del viaje.']
      ],
      fig: () => tabla(null, [['<b>Columnas</b>', 2, 3, 4, 6], ['<b>Por columna</b>', 12, 8, 6, 4], ['<b>Producto</b>', 24, 24, 24, 24]]),
      ejemplo: {
        t: '4 canillas iguales llenan un tanque en 9 horas. ¿Cuánto tardan 6 canillas?',
        pasos: [
          ['4 · 9 = 36', 'El tanque necesita 36 horas de una canilla. Eso no cambia.'],
          [`6${x} = 36`, `Con 6 canillas, ${x} horas.`],
          [`${x} = 6`, 'Tardan 6 horas: menos, porque hay más canillas.']
        ]
      },
      cuidado: 'Que una suba y la otra baje no alcanza. Si un tanque de 20 L pierde 2 L por minuto, al minuto 2 tiene 16 y al minuto 4, 12: los productos son 32 y 48.',
      videos: [['inversa', 'Proporcionalidad inversa']],
      ej: [
        {
          tipo: 'num', ini: [30, 5], rnd: () => { const b = azar(3, 9); return [b * azar(3, 9), b]; },
          make: (a, b) => ({
            q: `Un corral rectangular tiene que ocupar ${a} m². Si la base mide ${b} m, ¿cuánto mide la altura?`, r: a / b, u: 'm',
            pistas: ['¿Qué producto tiene que dar siempre lo mismo?', `¿Qué número por ${b} da ${a}?`],
            err: [[a - b, 'Restaste. Lo que se conserva es el producto.'], [a * b, 'Multiplicaste el área por la base.']],
            por: `${m(`${b} · ${a / b} = ${a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 9, 6], rnd: () => { let a, b, c; do { a = azar(2, 9); b = azar(3, 12); c = azar(2, 12); } while (c === a || c === b || a * b % c); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `${a} bombas iguales vacían una pileta en ${b} horas. ¿Cuántas horas tardan ${c} bombas iguales a esas?`, r: a * b / c, u: 'h',
            pistas: [`Con ${c > a ? 'más' : 'menos'} bombas, ¿se tarda más o menos?`, `La pileta necesita ${m(`${a} · ${b} = ${a * b}`)} horas de una sola bomba.`],
            err: [[dec(b * c / a), `Usaste proporcionalidad directa: con ${c > a ? 'más bombas tardaría más' : 'menos bombas tardaría menos'}.`], [b + a - c, 'Compensaste sumando y restando. Lo que se conserva es el producto.'], [a * b, 'Eso tardaría una sola bomba.']].filter(z => z[0] > 0 && Math.abs(z[0] * 1e4 - Math.round(z[0] * 1e4)) < 1e-6),
            por: `${m(`${a * b} ÷ ${c} = ${a * b / c}`)}. Comprobación: ${m(`${c} · ${a * b / c} = ${a * b}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 2], rnd: () => { const k = elegir(12, 24, 36, 48, 60); return [k, 2]; },
          make: k => ({
            q: '¿Cuál de estas tablas es de proporcionalidad inversa?', ok: 0,
            ops: [`2 → ${k / 2}; 3 → ${k / 3}; 4 → ${k / 4}`, `2 → ${k / 2}; 3 → ${k / 2 - 1}; 4 → ${k / 2 - 2}`, `2 → ${k}; 3 → ${1.5 * k}; 4 → ${2 * k}`],
            pistas: ['En cada par, multiplicá los dos números.', 'El producto tiene que ser siempre el mismo.'],
            err: [[1, 'Baja siempre 1, pero los productos cambian.'], [2, 'Ahí lo que se conserva es el cociente: es directa.']],
            por: `El producto es siempre ${k}.`
          })
        },
        {
          tipo: 'num', ini: [60, 4, 80], rnd: () => elegir([60, 4, 80], [80, 3, 60], [90, 2, 60], [100, 3, 75], [50, 6, 100], [70, 6, 84], [90, 4, 120], [80, 5, 100]),
          make: (v, t, w) => ({
            q: `A ${v} km/h, un viaje dura ${t} horas. ¿Cuántas horas dura el mismo viaje a ${w} km/h?`, r: v * t / w, u: 'h',
            pistas: ['¿Qué es lo que no cambia entre los dos viajes?', `La distancia: ${m(`${v} · ${t} = ${v * t}`)} km.`],
            err: [[dec(w * t / v), 'Usaste proporcionalidad directa: más rápido no puede tardar más.'], [v * t, 'Eso son los kilómetros.']].filter(z => Math.abs(z[0] * 1e4 - Math.round(z[0] * 1e4)) < 1e-6),
            por: `${m(`${v * t} ÷ ${w} = ${n(v * t / w)}`)}.`
          })
        },
        {
          tipo: 'txt', q: '"Si voy más rápido, tardo menos. Entonces velocidad y tiempo siempre son inversamente proporcionales". ¿Qué falta decir para que sea cierto?',
          modelo: 'Que la distancia es la misma. Si el viaje es siempre de 120 km, velocidad por tiempo da siempre 120. Si comparo un viaje corto y lento con uno largo y rápido, el producto cambia y ya no vale.',
          mirar: ['Dice que la distancia tiene que quedar fija.', 'Relaciona la distancia con el producto.']
        }
      ]
    },
    {
      id: 'tasas', t: 'Escalas, tasas y unidades', sec: 'Sección 3', pag: '112 a 114', antes: ['calcular'],
      meta: 'Leer una escala, comparar ritmos y cambiar de unidad sin cambiar la cantidad.',
      esencial: [
        ['Una escala 1 : 200 dice que 1 cm del plano son 200 cm reales.', 'La constante es 200.'],
        ['Una tasa compara cantidades de distinta clase.', `18 km en 3 h son ${m('6 km/h')}: 6 km por cada hora.`],
        ['Para comparar dos ritmos, tienen que estar en la misma unidad.', ''],
        ['Cambiar de unidad es multiplicar por algo que vale 1.', `Como ${m('1 km = 1.000 m')}, el cociente ${m(fr('1.000 m', '1 km'))} vale 1.`]
      ],
      ejemplo: {
        t: 'Pasar 54 km/h a metros por segundo',
        pasos: [
          ['54 km = 54.000 m', 'Lo que recorre en una hora, en metros.'],
          ['1 h = 3.600 s', 'La hora, en segundos.'],
          [`${fr(54000, 3600)} = 15`, 'Metros por cada segundo.'],
          ['15 m/s', 'Es la misma velocidad, escrita con otras unidades.']
        ]
      },
      cuidado: 'Un número más grande no siempre es más rápido. 150 cm/s y 1,5 m/s son la misma velocidad.',
      videos: [['misma-velocidad', 'La misma velocidad']],
      ej: [
        {
          tipo: 'num', ini: [500, 2.5], rnd: () => [elegir(50, 100, 200, 500), elegir(2, 3, 4, 5, 6, 7) + elegir(0, 0.5)],
          make: (e, a) => ({
            q: `En un plano a escala 1 : ${e}, un pasillo mide ${n(a)} cm. ¿Cuántos metros mide en la realidad?`, r: e * a / 100, u: 'm',
            pistas: [`Cada centímetro del plano son ${e} cm reales.`, `Son ${n(e * a)} cm. ¿Cuántos metros son?`],
            err: [[e * a, 'Eso son centímetros. Pedimos metros.'], [e * a / 10, 'Un metro tiene 100 centímetros, no 10.']],
            por: `${m(`${n(a)} · ${e} = ${n(e * a)}`)} cm, que son ${n(e * a / 100)} m.`
          })
        },
        {
          tipo: 'num', ini: [72], rnd: () => [18 * azar(1, 7)],
          make: v => ({
            q: `Un vehículo va a ${v} km/h. ¿Cuántos metros recorre por segundo?`, r: v / 3.6, u: 'm/s',
            pistas: [`¿Cuántos metros son ${v} km? ¿Cuántos segundos tiene una hora?`, `Son ${n(v * 1000)} m en 3.600 s.`],
            err: [[v * 1000, 'Esos son los metros que recorre en una hora.'], [dec(v * 1000 / 60), 'Dividiste por 60: eso son metros por minuto.'], [dec(v / 60), 'Falta pasar los kilómetros a metros y los minutos a segundos.']].filter(z => Math.abs(z[0] * 1e4 - Math.round(z[0] * 1e4)) < 1e-6),
            por: `${m(`${fr(v * 1000, 3600)} = ${n(v / 3.6)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [12, 4, 5], rnd: () => { const b = azar(2, 6), k = azar(2, 6); return [k * b, b, k + 1]; },
          make: (a, b, c) => ({
            q: `La canilla A da ${a} L en ${b} minutos. La canilla B da ${c} L por minuto. ¿Cuál echa agua más rápido?`, ok: 1, ops: ['A', 'B', 'Las dos igual'],
            pistas: ['Escribí las dos en litros por minuto.', `A da ${m(`${fr(a, b)} = ${a / b}`)} L por minuto.`],
            err: [[0, `Da ${a} L, pero en ${b} minutos: son ${a / b} L por minuto.`], [2, `A da ${a / b} L por minuto y B, ${c}.`]],
            por: `A da ${a / b} L por minuto y B, ${c}.`
          })
        },
        {
          tipo: 'num', ini: [60, 25], rnd: () => [elegir(48, 60, 72, 84, 90, 120), elegir(10, 15, 20, 25, 40, 50)],
          make: (v, t) => ({
            q: `Un auto mantiene ${v} km/h durante ${t} minutos. ¿Cuántos kilómetros recorre?`, r: v * t / 60, u: 'km',
            pistas: [`¿Más o menos de ${v} km? ${t} minutos es menos de una hora.`, `En un minuto recorre ${m(`${fr(v, 60)} = ${n(v / 60)}`)} km.`],
            err: [[v * t, 'La velocidad es por hora y el tiempo está en minutos.'], [v, 'Eso recorre en una hora entera.']],
            por: `${m(`${t} · ${n(v / 60)} = ${n(v * t / 60)}`)} km.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice que 300 cm por minuto es más rápido que 4 m por minuto, "porque 300 es más que 4". ¿Qué le contestás?',
          modelo: 'Hay que compararlos en la misma unidad. 4 m son 400 cm, así que el segundo recorre 400 cm por minuto: más que 300. El número depende de la unidad que se usa.',
          mirar: ['Pasa las dos a la misma unidad.', 'Concluye que 4 m por minuto es más rápido.']
        }
      ]
    },
    {
      id: 'porcentaje', t: 'Porcentaje', sec: 'Sección 4', pag: '114 a 116', antes: ['calcular'],
      meta: 'Calcular la parte, la base y los aumentos o descuentos con una sola cuenta.',
      esencial: [
        ['15 % es 15 de cada 100 de una base.', 'La base es lo que vale 100 %. Buscala antes de hacer cuentas.'],
        ['Para calcular la parte, multiplicá la base.', `El 30 % de 80: ${m('0,30 · 80 = 24')}.`],
        ['Aumentar 20 % es multiplicar por 1,2.', 'Queda el 100 % más el 20 %: 120 %.'],
        ['Descontar 20 % es multiplicar por 0,8.', 'Queda el 80 %.'],
        ['Dos cambios seguidos se multiplican.', `Subir 20 % y bajar 20 %: ${m('1,2 · 0,8 = 0,96')}. Queda 4 % más barato.`]
      ],
      fig: () => { let s = ''; for (let i = 0; i <= 5; i++) { const X = 20 + i * 60; s += R(X, 26, i < 5 ? 60 : 0, 22, i < 1 ? 'g' : 'b') + T(X, 18, i * 20 + ' %') + T(X, 66, n(i * 10) + ' L'); } return svg(344, 74, s, 'El 100 % es la base, 50 litros; el 20 % son 10 litros'); },
      ejemplo: {
        t: 'Después de un aumento del 20 %, un producto cuesta $2.400. ¿Cuánto costaba?',
        pasos: [
          [`1,2 · ${x} = 2.400`, 'La base es el precio de antes, no el de ahora.'],
          [`${x} = ${fr(2400, '1,2')} = 2.000`, 'Dividimos los dos miembros por 1,2.'],
          ['0,2 · 2.000 = 400', 'Comprobamos: el 20 % de 2.000 es 400.'],
          ['2.000 + 400 = 2.400', 'Llegamos al precio de ahora.']
        ]
      },
      cuidado: 'Para deshacer un aumento del 20 % no se resta el 20 %. El 20 % de 2.400 es 480, pero se habían agregado 400.',
      videos: [['subir-y-bajar-20', 'Subir 20 % y bajar 20 %']],
      ej: [
        {
          tipo: 'num', ini: [15, 80], rnd: () => [5 * azar(1, 17), 20 * azar(2, 20)],
          make: (a, b) => ({
            q: `¿Cuánto es el ${a} % de ${b}?`, r: a * b / 100,
            pistas: [`${a} % son ${a} centésimos: ${n(a / 100)}.`, `Calculá ${m(`${n(a / 100)} · ${b}`)}.`],
            err: [[b - a, `Restaste. El ${a} % es una parte de ${b}.`], [a * b / 10, 'Revisá la coma: son centésimos.'], [b - a * b / 100, 'Eso es lo que queda si quitás esa parte.']],
            por: `${m(`${n(a / 100)} · ${b} = ${n(a * b / 100)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30, 90000], rnd: () => [elegir(10, 15, 20, 25, 30, 40, 50), 1000 * azar(40, 180)],
          make: (a, b) => ({
            q: `Una campera cuesta $${n(b)} y tiene ${a} % de descuento. ¿Cuánto se paga?`, r: b * (100 - a) / 100,
            pistas: ['¿Qué porcentaje del precio se paga?', `Se paga el ${100 - a} %: ${m(`${n((100 - a) / 100)} · ${n(b)}`)}.`],
            err: [[b * a / 100, 'Eso es lo que se descuenta.'], [b - a, `Restaste ${a} pesos. Es el ${a} % del precio.`], [b * (100 + a) / 100, 'Aumentaste en lugar de descontar.']],
            por: `${m(`${n((100 - a) / 100)} · ${n(b)} = ${n(b * (100 - a) / 100)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30, 240], rnd: () => { const p = elegir(10, 20, 25, 30, 40, 60, 75); return [p, 20 * azar(4, 25)]; },
          make: (a, b) => ({
            q: `De un paquete se usaron ${n(a * b / 100)} hojas, que son el ${a} % del total. ¿Cuántas tenía?`, r: b,
            pistas: ['¿Qué dato falta: la parte o la base?', `${m(`${n(a / 100)} · ${x} = ${n(a * b / 100)}`)}.`],
            err: [[a * a * b / 1e4, `Calculaste el ${a} % de ${n(a * b / 100)}. Ese número es la parte, no la base.`], [b - a * b / 100, 'Esas son las que quedan.']],
            por: `${m(`${x} = ${fr(a * b / 100, a / 100)} = ${b}`)}. Comprobación: ${m(`${n(a / 100)} · ${b} = ${n(a * b / 100)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [25, 8000], rnd: () => [elegir(10, 20, 25, 50), 1000 * azar(4, 30)],
          make: (a, b) => ({
            q: `Después de un aumento del ${a} %, una entrada cuesta $${n(b * (100 + a) / 100)}. ¿Cuánto costaba antes?`, r: b,
            pistas: [`El precio de ahora es el ${100 + a} % del de antes.`, `${m(`${n(1 + a / 100)} · ${x} = ${n(b * (100 + a) / 100)}`)}.`],
            err: [[b * (100 + a) * (100 - a) / 1e4, `Restaste el ${a} % del precio de ahora. El aumento se había calculado sobre el de antes.`], [b * a / 100, 'Eso es lo que aumentó.']],
            por: `${m(`${fr(b * (100 + a) / 100, 1 + a / 100)} = ${n(b)}`)}. Comprobación: ${m(`${n(1 + a / 100)} · ${n(b)} = ${n(b * (100 + a) / 100)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Un precio sube 10 % y después baja 10 %. ¿Vuelve a ser el mismo? Explicalo con un ejemplo y decí por qué pasa.',
          modelo: 'No. Si costaba $1.000, sube a $1.100. El 10 % de 1.100 es 110, así que baja a $990. El descuento se calcula sobre un precio mayor y quita más de lo que se había agregado. Con multiplicadores: 1,1 · 0,9 = 0,99.',
          mirar: ['Hace las dos cuentas con un precio.', 'Dice que la base del segundo porcentaje es otra.']
        }
      ]
    }
  ],

  diag: [
    { t: 'reconocer', q: '¿En cuál la relación es de proporcionalidad directa?', ok: 2, ops: ['1 → 5; 2 → 7; 3 → 9', '1 → 12; 2 → 6; 3 → 4', '1 → 5; 2 → 10; 3 → 15'], err: { 0: 'Aumenta siempre 2, pero al doble no le corresponde el doble.', 1: 'Ahí se conserva el producto: es inversa.' } },
    { t: 'reconocer', q: 'Se amplía un dibujo y lo que medía 4 cm pasa a medir 6 cm. ¿Cuánto pasa a medir lo que medía 10 cm?', ok: 1, ops: ['12 cm', '15 cm', '20 cm'], err: { 0: 'Sumaste 2 cm. En una ampliación todas las medidas se multiplican por el mismo número: 1,5.', 2: 'Multiplicaste por 2. De 4 a 6 se multiplica por 1,5.' } },
    { t: 'calcular', q: '5 kg de papas cuestan $20.000. ¿Cuánto cuestan 8 kg, al mismo precio por kilo?', ok: 0, ops: ['$32.000', '$23.000', '$28.000'], err: { 1: 'Sumaste $3.000 por los 3 kilos de más. Pero cada kilo cuesta $4.000.', 2: 'Cada kilo cuesta $4.000: los 3 kilos de más son $12.000, no $8.000.' } },
    { t: 'calcular', q: '5 cuadernos cuestan $17.500. ¿Cuánto cuesta 1?', ok: 2, ops: ['$12.500', '$87.500', '$3.500'], err: { 0: 'Restaste. Hay que repartir 17.500 entre 5.', 1: 'Multiplicaste. Uno solo tiene que costar menos que cinco.' } },
    { t: 'inversa', q: '6 personas arman un escenario en 4 horas. Al mismo ritmo, ¿cuánto tardan 3 personas?', ok: 0, ops: ['8 horas', '2 horas', '7 horas'], err: { 1: 'Con menos personas se tarda más, no menos.', 2: 'Sumaste las 3 personas que faltan. Lo que se conserva es el producto: 24.' } },
    { t: 'inversa', q: '¿Qué se conserva en una proporcionalidad inversa?', ok: 1, ops: ['El cociente', 'El producto', 'La diferencia'], err: { 0: 'El cociente se conserva en la directa.', 2: 'Bajar siempre lo mismo no es una proporcionalidad inversa.' } },
    { t: 'tasas', q: 'En un mapa, 1 cm representa 5 km. ¿Cuántos kilómetros hay entre dos ciudades que están a 7 cm?', ok: 2, ops: ['12 km', '7 km', '35 km'], err: { 0: 'Sumaste. Cada centímetro son 5 km.', 1: 'Esos son los centímetros del mapa.' } },
    { t: 'tasas', q: '¿Qué velocidad es mayor: 2 m por segundo o 90 m por minuto?', ok: 0, ops: ['2 m por segundo', '90 m por minuto', 'No se pueden comparar'], err: { 1: 'En un minuto hay 60 segundos: 2 m por segundo son 120 m por minuto.', 2: 'Se puede: hay que escribirlas en la misma unidad.' } },
    { t: 'porcentaje', q: '¿Cuánto es el 25 % de 60?', ok: 1, ops: ['35', '15', '25'], err: { 0: 'Restaste 25. Es una parte: la cuarta parte de 60.', 2: 'Sería 25 si la base fuera 100.' } },
    { t: 'porcentaje', q: 'Un precio sube 20 %. ¿Por cuánto se multiplica?', ok: 2, ops: ['0,2', '20', '1,2'], err: { 0: 'Con 0,2 obtenés solo el aumento. Falta el precio que ya tenía.', 1: 'Eso lo haría veinte veces más caro.' } }
  ],

  examen: [
    {
      temas: ['reconocer'], q: ['Una balanza registró: 1 kg, $8.000; 2 kg, $16.000; 3 kg, $25.000; 5 kg, $40.000.', ['¿El precio es proporcional al peso en todo el registro? Justificá con cocientes.', 'Hay un solo importe mal anotado. ¿Cuál es y cuánto debería decir?']],
      res: [`<b>a)</b> No: ${m(`${fr(8000, 1)} = 8.000`)}, ${m(`${fr(16000, 2)} = 8.000`)} y ${m(`${fr(40000, 5)} = 8.000`)}, pero ${m(`${fr(25000, 3)}`)} no es 8.000.`, `<b>b)</b> El de 3 kg: ${m('3 · 8.000 = 24.000')}. Debería decir $24.000.`],
      si: 'Compara los cocientes, no las diferencias.', no: 'Decir que es proporcional "porque los dos aumentan".'
    },
    {
      temas: ['calcular'], q: ['Con 3 kg de semillas se siembran 120 m² de césped.', ['¿Cuánto se siembra con 5 kg?', '¿Cuántos kilos hacen falta para 300 m²?', 'Comprobá una de las respuestas por otro camino.']],
      res: [`<b>a)</b> Con 1 kg, ${m(`${fr(120, 3)} = 40`)} m². Con 5 kg, ${m('5 · 40 = 200')} m².`, `<b>b)</b> ${m(`${fr(300, 40)} = 7,5`)} kg.`, `<b>c)</b> 7,5 kg son 3 + 3 + 1,5: ${m('120 + 120 + 60 = 300')} m².`],
      si: 'Dice qué significa el 40: metros cuadrados por kilo.', no: 'En a, contestar 122 por sumar los 2 kg de más.'
    },
    {
      temas: ['inversa'], q: ['Para un viaje de estudios hay que juntar una suma fija. Si van 30 estudiantes, cada uno pone $8.000.', ['¿Cuánto pone cada uno si van 40?', '¿Qué es lo que no cambia?', '¿Es proporcionalidad directa o inversa?']],
      res: [`<b>a)</b> ${m('30 · 8.000 = 240.000')} y ${m('240.000 ÷ 40 = 6.000')}. Cada uno pone $6.000.`, '<b>b)</b> El total: $240.000.', '<b>c)</b> Inversa: se conserva el producto entre la cantidad de estudiantes y lo que pone cada uno.'],
      si: 'Calcula el total y lo usa para explicar.', no: 'En c, decir "inversa porque uno sube y el otro baja", sin hablar del producto.'
    },
    {
      temas: ['porcentaje'], q: ['Un celular cuesta $200.000.', ['Se paga en cuotas con un recargo del 15 %. ¿Cuánto cuesta en total?', 'Al contado tiene un descuento y se pagan $170.000. ¿Qué porcentaje se descontó?', 'Alguien dice: "si primero lo aumentan 10 % y después le descuentan 10 %, quedo igual". ¿Es cierto?']],
      res: [`<b>a)</b> ${m('1,15 · 200.000 = 230.000')}.`, `<b>b)</b> Se descontaron 30.000, y ${m(`${fr(30000, 200000)} = 0,15`)}: un 15 %.`, `<b>c)</b> No: ${m('1,1 · 0,9 = 0,99')}. Queda en $198.000, porque el descuento se calcula sobre un precio mayor.`],
      si: 'En b divide por el precio inicial, que es la base.', no: 'En b, dividir por 170.000.'
    },
    {
      temas: ['tasas'], q: ['', ['En un plano a escala 1 : 50, una habitación mide 8 cm de largo. ¿Cuántos metros mide?', 'Una ciclista recorre 27 km en 90 minutos. ¿Cuál es su velocidad en km/h?']],
      res: [`<b>a)</b> ${m('8 · 50 = 400')} cm, que son 4 m.`, `<b>b)</b> 90 minutos son 1,5 h: ${m(`${fr(27, '1,5')} = 18`)} km/h.`],
      si: 'Escribe las unidades en cada paso.', no: `En b, dividir ${m(fr(27, 90))} y contestar 0,3 km/h: eso son kilómetros por minuto.`
    },
    {
      temas: ['reconocer', 'inversa'], q: ['Decidí si cada situación es de proporcionalidad directa, inversa o ninguna. Justificá.', ['Los metros de cable y su precio, a un valor fijo por metro.', 'Los litros que quedan en un tanque que pierde 2 L por minuto y el tiempo.', 'La cantidad de cajas iguales y los libros en cada una, para guardar 60 libros.']],
      res: ['<b>a)</b> Directa: precio dividido metros da siempre lo mismo.', '<b>b)</b> Ninguna. Baja, pero no se conserva ni el cociente ni el producto.', '<b>c)</b> Inversa: cajas por libros en cada caja da siempre 60.'],
      si: 'Nombra qué se conserva en cada caso.', no: 'En b, decir que es inversa porque cuando una sube la otra baja.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[7].resumen = {
  reconocer: [
    ['Cuándo hay proporcionalidad directa', 'Si una cantidad se duplica, la otra también. Si una se triplica, la otra también.', 'El doble de prendas iguales cuesta el doble. Y 0 prendas cuestan $0.', 'Si {x} se multiplica por {c}, {y} también se multiplica por {c}.', 'Que las dos aumenten no alcanza: tienen que aumentar la misma cantidad de veces.'],
    ['La constante', 'Es lo que corresponde a 1. Se calcula dividiendo, y da lo mismo en todos los pares.', '{8.000 ÷ 2 = 4.000} y {12.000 ÷ 3 = 4.000}: cada prenda cuesta $4.000.', '{k = [y/x]}', ''],
    ['La fórmula', 'Multiplicá la constante por la cantidad.', 'Si cada prenda cuesta $4.000, {x} prendas cuestan {y = 4.000x}.', '{y = kx}', '']
  ],
  calcular: [
    ['Averiguar cuánto le toca a 1', 'Dividí para saber cuánto corresponde a 1. Después multiplicá.', '3 m cuestan $6.000. Entonces 1 m cuesta $2.000 y 5 m, $10.000.', 'Si a {a} le corresponde {b}, a {x} le corresponde {[b/a] · x}.', ''],
    ['Ver cuántas veces entra', 'Si buscás el doble, el triple o la mitad, hacé lo mismo con la otra cantidad.', '3 m cuestan $6.000. 12 m son 4 veces más: {4 · 6.000 = 24.000}, o sea $24.000.', 'Si a {a} le corresponde {b}, a {c · a} le corresponde {c · b}.', ''],
    ['Sumar lo que ya sabés', 'Podés juntar dos cantidades conocidas y sumar sus precios.', '3 m cuestan $6.000 y 5 m, $10.000. Entonces 8 m cuestan $16.000.', 'Si a {a} le corresponde {b} y a {c} le corresponde {d}, a {a + c} le corresponde {b + d}.', '']
  ],
  inversa: [
    ['Cuándo hay proporcionalidad inversa', 'Si una cantidad se duplica, la otra queda en la mitad. Si las multiplicás, siempre da lo mismo.', '24 sillas en columnas: 2 de 12, 3 de 8 o 4 de 6. {2 · 12 = 3 · 8 = 4 · 6 = 24}', '{x · y = k}', 'Que una suba y la otra baje no alcanza: el producto tiene que ser siempre el mismo.']
  ],
  tasas: [
    ['Escala', 'Dice cuántas veces más grande es la realidad que el plano.', 'En 1 : 200, cada cm del plano son 200 cm reales. Entonces 3 cm son {3 · 200 = 600} cm, o sea 6 m.', 'medida real = {k} · medida del plano, si la escala es {1 : k}', 'Las dos medidas van en la misma unidad.'],
    ['Tasa', 'Compara dos cosas distintas dividiéndolas: kilómetros por hora, pesos por kilo.', '18 km en 3 horas: {18 ÷ 3 = 6}. Son 6 km por hora.', '', 'Escribí siempre las dos unidades.'],
    ['Cambiar de unidad', 'Fijate cuántas unidades chicas entran en una grande y multiplicá.', '1 km son 1.000 m. Entonces 2 km son {2 · 1.000 = 2.000} m.', '', 'Para comparar, las dos tienen que estar en la misma unidad.']
  ],
  porcentaje: [
    ['Calcular un porcentaje', 'Pasalo a decimal y multiplicá por el total.', '20 % de 50 L: {0,20 · 50 = 10}, o sea 10 L.', 'parte = {[p/100]} · total', 'El total es lo que vale 100 %.'],
    ['Aumentar', 'Tenías 100 % y se suma algo más: multiplicá por 1 y pico.', '20 % más es quedarse con 120 %: se multiplica por {1 + 0,20 = 1,2}.', 'Se multiplica por {1 + [p/100]}.', ''],
    ['Descontar', 'Tenías 100 % y se saca algo: multiplicá por lo que queda.', '20 % menos es quedarse con 80 %: se multiplica por {1 − 0,20 = 0,8}.', 'Se multiplica por {1 − [p/100]}.', ''],
    ['Un cambio después de otro', 'El segundo se calcula sobre el precio nuevo, no sobre el original.', 'Sube 20 % y después baja 20 %: $1.000 pasa a $1.200 y después a $960. No vuelve a $1.000.', 'Se multiplican los números de cada cambio: {1,2 · 0,8 = 0,96}.', 'Los porcentajes no se suman ni se restan.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[7].figs = { reconocer: 1, inversa: 0, porcentaje: 0 };
