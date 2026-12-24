// Capítulo 3
CAPS[3] = (() => {
// Tira de k cuadrados armada con varillas
const tira = (k, rot = `Tira de ${k} cuadrados`) => { const l = Math.min(44, 300 / k), x0 = 170 - k * l / 2; let s = ''; for (let i = 0; i <= k; i++) s += L(x0 + i * l, 8, x0 + i * l, 8 + l, 'gr'); for (let i = 0; i < k; i++) s += L(x0 + i * l, 8, x0 + (i + 1) * l, 8, 'gr') + L(x0 + i * l, 8 + l, x0 + (i + 1) * l, 8 + l, 'gr'); for (let i = 0; i <= k; i++) s += C(x0 + i * l, 8, 3, 'n') + C(x0 + i * l, 8 + l, 3, 'n'); return svg(340, l + 16, s, rot); };
const mult = (a, k) => Array.from({ length: k }, (_, i) => a * (i + 1));
const por = (a, s = N) => `${a} × ${s}`;
return {
  num: 3, titulo: 'Regularidades y generalización: múltiplos y fórmulas', corto: 'regularidades y fórmulas',
  mapa: [['general', 'formulas'], ['multiplos', 'equivalencia'], ['comunes']],
  previo: 'Este capítulo usa los <a href="#2/divisores">múltiplos y divisores</a> y la <a href="#2/propiedades">propiedad distributiva</a>, los dos del capítulo 2.',
  pregunta: '¿alcanza con probar muchos casos para estar seguro de que algo vale siempre?',

  temas: [
    {
      id: 'general', t: 'Ejemplos y argumentos', sec: 'Secciones 1 y 2', pag: '43 y 44', antes: [],
      meta: 'Refutar con un contraejemplo y justificar con un argumento que valga para todos los casos.',
      esencial: [
        ['Una afirmación general tiene una condición y una conclusión.', '"Si es múltiplo de 2 (condición), es múltiplo de 4 (conclusión)".'],
        ['Un contraejemplo cumple la condición y no la conclusión.', 'El 6 es múltiplo de 2 y no de 4. Con uno solo alcanza para mostrar que la afirmación es falsa.'],
        ['Los ejemplos a favor no prueban.', 'Sirven para sospechar una regla: eso es una conjetura.'],
        ['Para probar hace falta un argumento.', 'Tiene que explicar por qué pasa siempre, sin depender del número elegido.']
      ],
      fig: () => { let s = ''; [7, 8, 9].forEach((k, f) => { for (let i = 0; i < k; i++) s += C(60 + i * 24, 14 + f * 24, 7, i === 8 ? '' : 'n'); s += T(24, 19 + f * 24, k, 'f'); }); s += C(60 + 7 * 24, 14, 7, 'eje') + `<path class="g" style="fill:none" d="M${60 + 8 * 24 + 10} 56Q290 30 ${60 + 7 * 24 + 12} 16" ${PUNTA}/>`; return svg(340, 80, s, 'Tres filas de 7, 8 y 9 fichas: una ficha pasa de la tercera a la primera'); },
      ejemplo: {
        t: '¿La suma de tres números seguidos es siempre el triple del que está en el medio?',
        pasos: [
          ['7 + 8 + 9 = 24 = 3 × 8', 'Se cumple en este caso. Todavía no prueba nada.'],
          ['El menor tiene 1 menos', 'Al menor le falta 1 para ser igual al del medio.'],
          ['El mayor tiene 1 más', 'Pasamos esa unidad del mayor al menor. El total no cambia.'],
          ['Quedan tres iguales', 'La suma es el triple del medio. No importa qué números eran.']
        ],
        fin: 'El traslado sirve con cualquier terna: por eso es un argumento.'
      },
      cuidado: 'Un contraejemplo tiene que cumplir la condición. Para refutar "todo múltiplo de 3 es múltiplo de 6" no sirve el 7, porque no es múltiplo de 3. Sirve el 9.',
      videos: [['tres-consecutivos', 'Tres números consecutivos']],
      ej: [
        {
          tipo: 'op', ini: [3, 6], rnd: () => { const a = azar(2, 5); return [a, 2 * a]; },
          make: (a, b) => ({
            q: `"Si un número es múltiplo de ${a}, también es múltiplo de ${b}". ¿Cuál es un contraejemplo?`, ok: 2, ops: ['' + 2 * b, '' + (3 * a + 1), '' + 3 * a],
            pistas: [`Tiene que cumplir la condición: ser múltiplo de ${a}.`, `Y no tiene que cumplir la conclusión: ser múltiplo de ${b}.`],
            err: [[0, `Es múltiplo de ${a} y también de ${b}: cumple la afirmación, no la refuta.`], [1, `No es múltiplo de ${a}. La afirmación no habla de ese número.`]],
            por: `${m(`${3 * a} = ${a} × 3`)} cumple la condición, pero no es múltiplo de ${b}. La afirmación es falsa.`
          })
        },
        {
          tipo: 'num', ini: [20], rnd: () => [azar(11, 60)],
          make: a => ({
            q: `Tres números seguidos suman ${3 * a}. ¿Cuál es el del medio?`, r: a,
            pistas: ['La suma es el triple del número del medio.', `¿Qué número por 3 da ${3 * a}?`],
            err: [[a - 1, 'Ese es el menor de los tres.'], [a + 1, 'Ese es el mayor de los tres.']],
            por: `${m(`${3 * a} ÷ 3 = ${a}`)}. Comprobación: ${m(`${a - 1} + ${a} + ${a + 1} = ${3 * a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30], rnd: () => [azar(10, 50)],
          make: a => ({
            q: `Calculá pasando unidades de un número a otro, sin sumar en orden: ${m(`${a - 2} + ${a - 1} + ${a} + ${a + 1} + ${a + 2}`)}.`, r: 5 * a,
            pistas: ['¿Se puede hacer el mismo traslado que con tres números?', `Pasá 2 de ${a + 2} a ${a - 2}, y 1 de ${a + 1} a ${a - 1}.`],
            err: [[3 * a, 'Son cinco números, no tres.'], [4 * a, 'Quedan cinco números iguales.']],
            por: `Quedan cinco veces ${a}: ${m(`5 × ${a} = ${5 * a}`)}.`
          })
        },
        {
          tipo: 'op', ini: [1], rnd: null,
          make: () => ({
            q: 'Alguien probó 10 casos y en todos la suma de dos impares le dio par. ¿Qué puede decir?', ok: 1,
            ops: ['Que está probado: 10 casos alcanzan', 'Que tiene una conjetura; le falta explicar por qué pasa siempre', 'Que es falso, porque no probó todos'],
            pistas: ['¿Podría probar todos los impares?', 'Los ejemplos ayudan a sospechar. ¿Qué hace falta para estar seguro?'],
            err: [[0, 'Ninguna cantidad de ejemplos alcanza, porque hay infinitos impares.'], [2, 'No encontró ningún caso que falle. Eso no la hace falsa.']],
            por: 'El argumento: cada impar se arma con parejas y sobra una ficha. Al juntar dos impares, las dos fichas sueltas forman otra pareja. Por eso la suma siempre es par.'
          })
        },
        {
          tipo: 'txt', q: '"Todos los números terminados en 2 son divisibles por 3, porque 12 y 42 lo son". ¿Qué le contestás?',
          modelo: 'Es falso. El 22 termina en 2 y no es divisible por 3, porque sus cifras suman 4. Un solo contraejemplo alcanza. Que 12 y 42 lo cumplan muestra que pasa en algunos casos, no en todos.',
          mirar: ['Da un número terminado en 2 que no es múltiplo de 3.', 'Dice que alcanza con uno.']
        }
      ]
    },
    {
      id: 'multiplos', t: 'Operar con múltiplos', sec: 'Secciones 3 a 5', pag: '44 a 47', antes: ['general'],
      meta: 'Explicar por qué al sumar, restar o repetir múltiplos se obtienen múltiplos.',
      esencial: [
        ['La suma de dos múltiplos de 6 es múltiplo de 6.', `Juntamos bandejas de 6 sin desarmarlas: ${m('4 × 6 + 2 × 6 = (4 + 2) × 6')}.`],
        ['Escribir el 6 una sola vez es sacar factor común.', 'Es la distributiva leída al revés.'],
        ['Con la resta pasa lo mismo.', 'Quitamos bandejas completas.'],
        ['Repetir un múltiplo de 6 da otro múltiplo de 6.', `${m('5 × 12 = 5 × 2 × 6 = 10 × 6')}`],
        ['La divisibilidad se encadena.', 'Si 4 divide a 12 y 12 divide a 60, entonces 4 divide a 60.']
      ],
      fig: () => cuadricula(6, 6, { gris: i => i < 4, izq: '4 + 2', abajo: '6', lado: 20, rot: '4 filas de 6 y 2 filas de 6: son 6 filas de 6' }),
      ejemplo: {
        t: '¿84 + 35 es múltiplo de 7? Decidilo sin hacer la suma',
        pasos: [
          ['84 = 12 × 7', 'Son 12 grupos de 7.'],
          ['35 = 5 × 7', 'Son 5 grupos de 7.'],
          ['12 × 7 + 5 × 7 = (12 + 5) × 7', 'Sacamos factor común: quedan 17 grupos completos.'],
          ['17 × 7', 'Sí, es múltiplo de 7.']
        ]
      },
      cuidado: 'Al revés no siempre vale. 5 + 3 es múltiplo de 4, aunque ni 5 ni 3 lo son. Y 2 × 9 es múltiplo de 6, aunque 9 no lo es.',
      videos: [['sumar-multiplos', 'Sumar múltiplos']],
      ej: [
        {
          tipo: 'num', ini: [9, 7, 4], rnd: () => [azar(6, 13), azar(4, 12), azar(3, 9)],
          make: (d, a, b) => ({
            q: `Completá el factor que falta: ${m(`${a} × ${d} + ${b} × ${d} = <span class="hueco">?</span> × ${d}`)}`, r: a + b,
            pistas: [`¿Cuántos grupos de ${d} hay en cada parte?`, `Hay ${a} grupos y después ${b} más.`],
            err: [[a * b, 'Multiplicaste. Los grupos se juntan: se suman.'], [(a + b) * d, 'Ese es el total. Falta solo la cantidad de grupos.']],
            por: `${m(`${a} + ${b} = ${a + b}`)} grupos de ${d}.`
          })
        },
        {
          tipo: 'op', ini: [8, 5], rnd: () => { const d = azar(6, 12); return [d, azar(2, d - 1)]; },
          make: (d, r) => ({
            q: `¿Cuál es múltiplo de ${d}? Decidilo sin calcular.`, ok: 0, ops: [m(`${11 * d} + ${3 * d}`), m(`${11 * d} + ${r}`), m(`${10 * d} + ${2 * d + 1}`)],
            pistas: [`¿Cuáles de esos números son múltiplos de ${d}?`, `Si a grupos completos de ${d} les agregás algo que no completa un grupo, ¿qué pasa?`],
            err: [[1, `${11 * d} son grupos completos, pero sobran ${r}.`], [2, `${m(`${2 * d + 1} = 2 × ${d} + 1`)}: sobra 1.`]],
            por: `Son 11 grupos de ${d} y 3 más: ${m(`14 × ${d}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 4], rnd: () => { const d = elegir(4, 6, 8, 9, 10); return [d, elegir(3, 5, 7)]; },
          make: (d, k) => ({
            q: `${A} es múltiplo de ${d}, pero no sabemos cuál. ¿Qué podés asegurar de ${m(por(k, A))}?`, ok: 1,
            ops: ['Nada, porque no sabemos cuánto vale <i>a</i>', `Que es múltiplo de ${d}`, `Que no es múltiplo de ${d}, porque ${k} no lo es`],
            pistas: [`Imaginá ${A} como bolsas de ${d}.`, `Si hay ${k} veces esas bolsas, ¿se rompe alguna?`],
            err: [[0, `No hace falta: ${A} está formado por grupos completos de ${d}, sean los que sean.`], [2, `Alcanza con que uno de los factores sea múltiplo de ${d}.`]],
            por: `Repetimos ${k} veces una cantidad de grupos completos de ${d}: siguen siendo completos.`
          })
        },
        {
          tipo: 'num', ini: [60, 12, 4], rnd: () => { const d = azar(2, 6), a = azar(2, 5); return [d * a * azar(3, 7), d * a, d]; },
          make: (c, b, d) => ({
            q: `Hay ${c} fichas en cajas de ${b}. Cada caja se separa en bolsitas de ${d}. ¿Cuántas bolsitas hay en total?`, r: c / d,
            pistas: ['¿Cuántas cajas hay? ¿Cuántas bolsitas salen de cada una?', `Son ${c / b} cajas, con ${b / d} bolsitas cada una.`],
            err: [[c / b, 'Esas son las cajas.'], [b / d, 'Esas son las bolsitas de una sola caja.'], [c / b + b / d, 'Cada caja tiene la misma cantidad de bolsitas: hay que multiplicar.']],
            por: `${m(`${c / b} × ${b / d} = ${c / d}`)}. Es lo mismo que ${m(`${c} ÷ ${d}`)}: la divisibilidad se encadena.`
          })
        },
        {
          tipo: 'txt', q: 'Explicá por qué la suma de dos múltiplos de 4 siempre es múltiplo de 4. Los ejemplos no alcanzan.',
          modelo: 'Un múltiplo de 4 son grupos completos de 4. Si junto los grupos de los dos números, no se desarma ninguno: me quedan más grupos de 4, y no sobra nada. Con letras: m × 4 + n × 4 = (m + n) × 4.',
          mirar: ['Habla de grupos de 4 o saca factor común.', 'No depende de qué múltiplos son.', 'Si pusiste ejemplos, además está la razón.']
        }
      ]
    },
    {
      id: 'comunes', t: 'Mínimo común múltiplo y máximo común divisor', sec: 'Sección 6', pag: '48 a 50', antes: ['multiplos'],
      meta: 'Encontrar el mcm y el mcd, y decidir cuál sirve en cada problema.',
      esencial: [
        ['El mcm es el menor múltiplo positivo que comparten.', 'Sirve para saber cuándo vuelven a coincidir dos cosas que se repiten.'],
        ['Los demás múltiplos comunes son los múltiplos del mcm.', 'Si coinciden a los 24, vuelven a coincidir a los 48, a los 72...'],
        ['El mcd es el mayor divisor que comparten.', 'Sirve para cortar o repartir en partes iguales lo más grandes posible.']
      ],
      fig: () => tabla(null, [['<b>Cada 6</b>', 6, 12, 18, '<b>24</b>'], ['<b>Cada 8</b>', 8, 16, '<b>24</b>', 32]]),
      ejemplo: {
        t: 'Calcular mcm (12; 18) y mcd (12; 18)',
        pasos: [
          ['18, 36, 54...', 'Múltiplos del mayor.'],
          ['36 = 12 × 3', '18 no es múltiplo de 12; 36 sí. El mcm es 36.'],
          ['1, 2, 3, 4, 6, 12', 'Divisores del menor.'],
          ['18 = 6 × 3', '12 no divide a 18; el siguiente, 6, sí. El mcd es 6.']
        ]
      },
      cuidado: 'Multiplicar los dos números da un múltiplo común, pero no siempre el menor. Con 6 y 8 da 48, y el mcm es 24.',
      videos: [['dos-luces', 'Dos luces que coinciden'], ['baldosa-mas-grande', 'La baldosa más grande']],
      ej: [
        {
          tipo: 'num', ini: [6, 10], rnd: () => { let a, b; do { a = azar(4, 12); b = azar(a + 1, 15); } while (mcd(a, b) === 1 || b % a === 0); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuál es el mínimo común múltiplo de ${a} y ${b}?`, r: mcm(a, b),
            pistas: [`Escribí los múltiplos de ${b}: ${mult(b, 3).join(', ')}...`, `¿Cuál es el primero que también es múltiplo de ${a}?`],
            err: [[a * b, 'Es un múltiplo común, pero hay uno menor.'], [mcd(a, b), 'Ese es el máximo común divisor.'], [2 * mcm(a, b), 'Es un múltiplo común, pero hay uno menor.']],
            por: `${m(`${mcm(a, b)} = ${a} × ${mcm(a, b) / a}`)} y ${m(`${mcm(a, b)} = ${b} × ${mcm(a, b) / b}`)}. Antes no hay otro común.`
          })
        },
        {
          tipo: 'num', ini: [30, 42], rnd: () => { let g, a, b; do { g = azar(4, 12); a = azar(2, 5); b = azar(a + 1, 7); } while (mcd(a, b) !== 1); return [g * a, g * b]; },
          make: (a, b) => { const g = mcd(a, b); return {
            q: `¿Cuál es el máximo común divisor de ${a} y ${b}?`, r: g,
            pistas: [`Escribí todos los divisores de ${a}.`, `Son ${divisores(a).join(', ')}. ¿Cuál es el mayor que también divide a ${b}?`],
            err: [[mcm(a, b), 'Ese es el mínimo común múltiplo.'], ...divisores(g).slice(1, -1).map(d => [d, 'Es un divisor común, pero hay uno mayor.']), [1, 'Es un divisor común, pero hay uno mayor.']],
            por: `${m(`${a} = ${g} × ${a / g}`)} y ${m(`${b} = ${g} × ${b / g}`)}. Ningún número mayor divide a los dos.`
          }; }
        },
        {
          tipo: 'num', ini: [12, 15], rnd: () => { let a, b; do { a = azar(6, 15); b = azar(a + 1, 20); } while (mcd(a, b) === 1 || b % a === 0 || mcm(a, b) > 90); return [a, b]; },
          make: (a, b) => ({
            q: `Dos colectivos salen juntos de la terminal. Uno sale cada ${a} minutos y el otro, cada ${b}. ¿Cuántos minutos después vuelven a salir juntos por primera vez?`, r: mcm(a, b), u: 'min',
            pistas: [`¿En qué minutos sale el primero? ${mult(a, 3).join(', ')}...`, 'Buscás el primer minuto que está en las dos listas.'],
            err: [[a * b, 'Ahí coinciden, pero ya habían coincidido antes.'], [a + b, 'Sumaste los tiempos. Buscá un minuto en el que salgan los dos.'], [mcd(a, b), `A los ${mcd(a, b)} minutos no salió ninguno de los dos.`]],
            por: `${mcm(a, b)} es el primer múltiplo de ${a} y de ${b}.`
          })
        },
        {
          tipo: 'num', ini: [84, 60], rnd: () => { let g, a, b; do { g = azar(6, 15); a = azar(2, 6); b = azar(2, 7); } while (mcd(a, b) !== 1 || a <= b); return [g * a, g * b]; },
          make: (a, b) => { const g = mcd(a, b); return {
            q: `Una cinta de ${a} cm y otra de ${b} cm se cortan en trozos iguales, lo más largos posible, sin que sobre nada. ¿Cuánto mide cada trozo?`, r: g, u: 'cm',
            pistas: ['El largo tiene que entrar justo en las dos cintas.', '¿Buscás un múltiplo común o un divisor común?'],
            err: [[a - b, `Fijate si ${a - b} entra justo en las dos.`], [mcm(a, b), 'Ese largo es mayor que las cintas.'], [a / g + b / g, 'Esa es la cantidad de trozos.'], ...divisores(g).slice(0, -1).map(d => [d, 'Con ese largo no sobra nada, pero se pueden cortar más largos.'])].filter(z => z[0] !== g),
            por: `El mayor divisor común de ${a} y ${b} es ${g}. Salen ${a / g} trozos de una y ${b / g} de la otra.`
          }; }
        },
        {
          tipo: 'txt', q: 'Dos luces se encienden juntas. Una titila cada 6 segundos y la otra, cada 8. Se sabe que a los 24 segundos coinciden por primera vez. ¿Por qué después coinciden cada 24?',
          modelo: 'A los 24 segundos las dos se encienden juntas, igual que al empezar. Desde ahí todo se repite: cada una sigue con su ritmo y vuelven a coincidir 24 segundos después, no antes. Por eso coinciden a los 24, 48, 72...',
          mirar: ['Dice que a los 24 están en la misma situación que al comienzo.', 'Concluye que la historia se repite cada 24.']
        }
      ]
    },
    {
      id: 'formulas', t: 'Fórmulas para contar', sec: 'Secciones 7 y 8', pag: '50 a 53', antes: [],
      meta: 'Escribir una fórmula, usarla y decir qué valores puede tomar la letra.',
      esencial: [
        ['Una fórmula cuenta sin dibujar.', `Una tira de ${N} cuadrados usa ${m(`3 × ${N} + 1`)} varillas.`],
        ['Para encontrarla, mirá qué se repite y qué queda fijo.', 'Cada cuadrado agrega 3 varillas; la primera vertical está una sola vez.'],
        ['La letra representa una cantidad que puede cambiar: es una variable.', ''],
        ['El dominio son los valores que puede tomar.', 'Depende de lo que cuenta: cuadrados de la tira, 1, 2, 3...; paquetes que se agregan a una bolsa, 0, 1, 2...']
      ],
      fig: () => tira(4),
      ejemplo: {
        t: 'Una bolsa tiene 4 fichas y recibe paquetes de 5. ¿Cuántas fichas hay con <i>n</i> paquetes?',
        pasos: [
          ['4', 'Lo que está fijo: las fichas del comienzo.'],
          [`5 × ${N}`, 'Lo que se repite: 5 fichas por cada paquete.'],
          [`4 + 5 × ${N}`, 'La fórmula.'],
          ['4 + 5 × 3 = 19', 'La probamos con 3 paquetes: 4 + 5 + 5 + 5.'],
          ['0, 1, 2, 3...', 'Dominio: se pueden agregar 0 paquetes, pero no medio.']
        ]
      },
      cuidado: `En ${m(`4 + 5 × ${N}`)} no se suma primero. Con 3 paquetes no son 9 × 3 = 27: el 4 se cuenta una sola vez.`,
      videos: [['tira-varillas', 'Una tira, dos maneras de contar']],
      ej: [
        {
          tipo: 'num', ini: [10], rnd: () => [azar(7, 40)],
          make: k => ({
            q: `¿Cuántas varillas tiene una tira de ${k} cuadrados? Pensalo sin dibujarla.${tira(3, 'Tira de 3 cuadrados')}`, r: 3 * k + 1,
            pistas: ['¿Cuántas varillas agrega cada cuadrado nuevo?', `Cada cuadrado aporta 3. ¿Qué varilla queda sin contar?`],
            err: [[4 * k, 'Contaste dos veces las varillas que comparten dos cuadrados.'], [3 * k, 'Falta una vertical: la del extremo.']],
            por: `${m(`3 × ${k} + 1 = ${3 * k + 1}`)}: ${k} arriba, ${k} abajo y ${k + 1} verticales.`
          })
        },
        {
          tipo: 'op', ini: [80, 6], rnd: () => [elegir(70, 75, 80, 85, 90), azar(4, 9)],
          make: (a, b) => ({
            q: `Una silla mide ${a} cm de alto. Cada silla que se apila encima agrega ${b} cm. ¿Qué fórmula da la altura de una pila de ${N} sillas?`, ok: 2,
            ops: [m(`${a} × ${N}`), m(`${a} + ${b} × ${N}`), m(`${a} + ${b} × (${N} − 1)`)],
            pistas: ['Calculá la altura con 1 silla y con 2 sillas.', `Con 1 silla tiene que dar ${a}. Con 2, ${a + b}.`],
            err: [[0, `Con 2 sillas daría ${2 * a}, y son ${a + b} cm.`], [1, `Con 1 silla daría ${a + b}, y es ${a} cm: la primera no agrega nada.`]],
            por: `La primera mide ${a} cm y las otras ${m(`${N} − 1`)} agregan ${b} cm cada una.`
          })
        },
        {
          tipo: 'num', ini: [5, 3, 12], rnd: () => [azar(3, 9), azar(2, 7), azar(6, 20)],
          make: (a, b, k) => ({
            q: `Un taller cobra ${a} por preparar la máquina y ${b} por cada pieza. ¿Cuánto cuesta un pedido de ${k} piezas?`, r: a + b * k,
            pistas: ['¿Qué se paga una sola vez y qué se paga por cada pieza?', m(`${a} + ${b} × ${k}`)],
            err: [[(a + b) * k, 'La preparación se paga una sola vez.'], [b * k, `Falta lo que cobra por preparar la máquina.`]],
            por: `${m(`${a} + ${b} × ${k} = ${a} + ${b * k} = ${a + b * k}`)}.`
          })
        },
        {
          tipo: 'num', ini: [25], rnd: () => [3 * azar(6, 30) + 1],
          make: v => ({
            q: `Una tira de cuadrados usa ${v} varillas. ¿Cuántos cuadrados tiene?`, r: (v - 1) / 3,
            pistas: ['Quitá la varilla que está una sola vez.', `Quedan ${v - 1} varillas, 3 por cada cuadrado.`],
            err: [[3 * v + 1, `Calculaste las varillas de ${v} cuadrados. ${v} es la cantidad de varillas.`], [v - 1, 'Falta repartir de a 3.']],
            por: `${m(`(${v} − 1) ÷ 3 = ${(v - 1) / 3}`)}. Comprobación: ${m(`3 × ${(v - 1) / 3} + 1 = ${v}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Un cine cobra ${m(`200 × ${N}`)} pesos por ${N} entradas. ¿Qué valores puede tomar ${N}? ¿Puede costar $500 una compra?`,
          modelo: 'n cuenta entradas, así que puede ser 0, 1, 2, 3... No puede ser 2 y medio. Una compra de $500 no es posible: con 2 entradas son $400 y con 3, $600. Haría falta media entrada.',
          mirar: ['Dice que n es un número natural porque cuenta entradas.', 'Muestra que 500 queda entre dos valores posibles.']
        }
      ]
    },
    {
      id: 'equivalencia', t: 'Expresiones equivalentes y ecuaciones', sec: 'Secciones 9 y 10', pag: '53 a 56', antes: ['formulas'],
      meta: 'Transformar una expresión sin cambiar su valor y buscar qué número cumple una igualdad.',
      esencial: [
        ['Dos expresiones son equivalentes si dan lo mismo para todos los valores.', `${m(`2 × (${N} + 3)`)} y ${m(`2 × ${N} + 6`)}: la razón es la distributiva.`],
        ['Para mostrar que no lo son, alcanza con un valor.', 'Como siempre, un contraejemplo.'],
        ['Sacar factor común es el camino inverso.', m(`5 × ${N} + 15 = 5 × (${N} + 3)`)],
        ['Una ecuación no tiene que valer siempre.', `Buscamos los valores que la cumplen: ${m(`4 + 5 × ${N} = 39`)} se cumple solo si ${m(`${N} = 7`)}.`]
      ],
      ejemplo: {
        t: 'El truco del Conejo: pensá un número, sumale 3, multiplicá por 2, restale 6 y dividí por 2',
        pasos: [
          [N, 'El número pensado.'],
          [`${N} + 3`, 'Sumamos 3.'],
          [`2 × (${N} + 3) = 2 × ${N} + 6`, 'Multiplicamos por 2 y distribuimos.'],
          [`2 × ${N}`, 'Restamos 6.'],
          [N, 'Dividimos por 2: vuelve el número pensado, sea cual sea.']
        ]
      },
      cuidado: 'Que dos expresiones coincidan en un valor no las hace equivalentes. 3 × <i>n</i> y <i>n</i> + 4 dan lo mismo con <i>n</i> = 2, pero con <i>n</i> = 1 dan 3 y 5.',
      videos: [['siempre-o-a-veces', '¿Siempre o a veces?']],
      ej: [
        {
          tipo: 'op', ini: [4, 3], rnd: () => { const a = azar(3, 9); let b; do b = azar(2, 9); while (b === a); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuál es equivalente a ${m(`${a} × (${N} + ${b})`)}?`, ok: 1, ops: [m(`${a} × ${N} + ${b}`), m(`${a} × ${N} + ${a * b}`), m(`${a * b} × ${N}`)],
            pistas: [`El ${a} multiplica a las dos partes.`, `Probá con ${m(`${N} = 1`)}: tiene que dar ${a * (1 + b)}.`],
            err: [[0, `El ${a} también multiplica al ${b}.`], [2, `Con ${m(`${N} = 0`)} da 0, y tenía que dar ${a * b}.`]],
            por: `${m(`${a} × ${N} + ${a} × ${b}`)}, y ${m(`${a} × ${b} = ${a * b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 2], rnd: () => [azar(3, 9), azar(2, 9)],
          make: (a, b) => ({
            q: `¿Qué número falta? ${m(`${a} × ${N} + ${a * b} = ${a} × (${N} + <span class="hueco">?</span>)`)}`, r: b,
            pistas: [`Escribí ${a * b} como ${a} por algo.`, `Hay ${a} grupos de ${N}. ¿Cómo repartís ${a * b} en ${a} grupos?`],
            err: [[a * b, `Así, al distribuir, daría ${m(`${a} × ${a * b}`)}.`], [a * b - a, `Restaste ${a}. Hay que repartir ${a * b} entre los ${a} grupos.`]],
            por: `${m(`${a * b} = ${a} × ${b}`)}. Comprobá distribuyendo.`
          })
        },
        {
          tipo: 'num', ini: [4, 5, 7], rnd: () => [azar(2, 12), azar(3, 8), azar(4, 12)],
          make: (a, b, k) => ({
            q: `¿Qué valor de ${N} cumple ${m(`${a} + ${b} × ${N} = ${a + b * k}`)}?`, r: k,
            pistas: [`Imaginá una bolsa con ${a} fichas sueltas y paquetes de ${b}.`, `Sin las ${a} sueltas quedan ${b * k} fichas en paquetes de ${b}.`],
            err: [[b * k, `Falta repartir ${b * k} en paquetes de ${b}.`], [a + b * k - a - b, `Restaste ${a} y ${b}. El ${b} multiplica a ${N}.`]],
            por: `${m(`${b} × ${k} = ${b * k}`)} y ${m(`${a} + ${b * k} = ${a + b * k}`)}. Con un valor menor no llega y con uno mayor se pasa.`
          })
        },
        {
          tipo: 'op', ini: [4, 5, 40], rnd: () => { const b = azar(3, 8), a = azar(1, b - 1), k = azar(4, 9); return [a, b, a + b * k + azar(1, b - 1)]; },
          make: (a, b, c) => { const k = Math.floor((c - a) / b); return {
            q: `¿Algún natural cumple ${m(`${a} + ${b} × ${N} = ${c}`)}?`, ok: 2, ops: [`Sí: ${k}`, `Sí: ${k + 1}`, 'No, ninguno'],
            pistas: [`Probá con ${k} y con ${k + 1}.`, `¿${c - a} es múltiplo de ${b}?`],
            err: [[0, `${m(`${a} + ${b} × ${k} = ${a + b * k}`)}: no llega.`], [1, `${m(`${a} + ${b} × ${k + 1} = ${a + b * (k + 1)}`)}: se pasa.`]],
            por: `Con ${k} da ${a + b * k} y con ${k + 1} da ${a + b * (k + 1)}. Entre ${k} y ${k + 1} no hay naturales: no tiene solución natural.`
          }; }
        },
        {
          tipo: 'txt', q: `Alguien escribió ${m(`6 × (${N} + 2) = 6 × ${N} + 2`)}. Mostrale con un número que no son equivalentes y corregilo.`,
          modelo: 'Con n = 1: 6 × (1 + 2) = 18, pero 6 × 1 + 2 = 8. No dan lo mismo, así que no son equivalentes. El 6 también multiplica al 2: 6 × (n + 2) = 6 × n + 12.',
          mirar: ['Calcula los dos lados con el mismo número.', 'Llega a 6 × n + 12.']
        }
      ]
    }
  ],

  diag: [
    { t: 'general', q: '"Todos los múltiplos de 5 terminan en 5". ¿Cuál es un contraejemplo?', ok: 0, ops: ['20', '25', '12'], err: { 1: '25 cumple la afirmación. Hace falta uno que la rompa.', 2: '12 no es múltiplo de 5: la afirmación no habla de él.' } },
    { t: 'general', q: 'Probaste una regla con 20 números y siempre funcionó. ¿Qué sabés?', ok: 2, ops: ['Que vale para todos los números', 'Que es falsa', 'Que puede ser cierta, pero falta un argumento'], err: { 0: 'Los ejemplos no alcanzan: puede fallar en uno que no probaste.', 1: 'Para que sea falsa tiene que haber un caso en que falle.' } },
    { t: 'multiplos', q: `Sin calcular: ¿${m('70 + 21')} es múltiplo de 7?`, ok: 1, ops: ['No se puede saber sin sumar', 'Sí, porque 70 y 21 son grupos completos de 7', 'No, porque son dos números distintos'], err: { 0: 'Se puede: 10 grupos de 7 y 3 grupos de 7 son 13 grupos de 7.', 2: 'Los dos son múltiplos de 7. Al juntarlos no se rompe ningún grupo.' } },
    { t: 'multiplos', q: 'Si 12 divide a un número, ¿qué otro número lo divide seguro?', ok: 0, ops: ['4', '24', '5'], err: { 1: '12 divide a 36, pero 24 no.', 2: '12 divide a 24, pero 5 no.' } },
    { t: 'comunes', q: '¿Cuál es el mínimo común múltiplo de 4 y 6?', ok: 2, ops: ['24', '2', '12'], err: { 0: 'Es un múltiplo común, pero hay uno menor.', 1: 'Ese es el máximo común divisor.' } },
    { t: 'comunes', q: 'Querés cortar una cinta de 18 cm y otra de 24 cm en trozos iguales, lo más largos posible, sin que sobre. ¿Qué buscás?', ok: 1, ops: ['El mínimo común múltiplo: 72', 'El máximo común divisor: 6', 'La diferencia: 6'], err: { 0: 'Un trozo de 72 cm no entra en ninguna de las dos.', 2: 'Dio 6 por casualidad. Con 18 y 26 la diferencia es 8, que no entra justo en 18.' } },
    { t: 'formulas', q: `Una tira de ${N} triángulos usa ${m(`2 × ${N} + 1`)} fósforos. ¿Cuántos hacen falta para 10 triángulos?`, ok: 0, ops: ['21', '30', '22'], err: { 1: 'Contaste 3 por triángulo, pero comparten fósforos. La fórmula dice 2 por cada uno, más 1.', 2: `Sumaste antes de multiplicar. Es ${m('2 × 10 + 1')}.` } },
    { t: 'formulas', q: 'Un club cobra $500 de inscripción y $200 por clase. ¿Qué fórmula da el costo de <i>n</i> clases?', ok: 2, ops: [m(`700 × ${N}`), m(`500 × ${N} + 200`), m(`500 + 200 × ${N}`)], err: { 0: 'La inscripción se paga una sola vez.', 1: 'Lo que se repite por cada clase son los $200.' } },
    { t: 'equivalencia', q: `¿Cuál es equivalente a ${m(`3 × (${N} + 4)`)}?`, ok: 1, ops: [m(`3 × ${N} + 4`), m(`3 × ${N} + 12`), m(`12 × ${N}`)], err: { 0: 'El 3 también multiplica al 4.', 2: `Con ${m(`${N} = 0`)} da 0, y tenía que dar 12.` } },
    { t: 'equivalencia', q: `¿Qué valor cumple ${m(`3 + 2 × ${N} = 17`)}?`, ok: 0, ops: ['7', '14', '12'], err: { 1: `14 es ${m(`2 × ${N}`)}. Falta dividir por 2.`, 2: `Con 12 da ${m('3 + 2 × 12 = 27')}.` } }
  ],

  examen: [
    {
      temas: ['general'], q: ['Decidí si cada afirmación es verdadera o falsa. Si es falsa, da un contraejemplo. Si es verdadera, explicá por qué vale siempre.', ['Si un número es múltiplo de 3, entonces es impar.', 'La suma de dos números pares siempre es par.']],
      res: ['<b>a)</b> Falsa. 6 es múltiplo de 3 y es par.', '<b>b)</b> Verdadera. Un número par se arma con parejas y no sobra nada. Si junto dos pares, siguen siendo todas parejas.'],
      si: 'En b hay una razón que sirve para cualquier par.', no: `En b, escribir solo ${m('4 + 6 = 10')} y ${m('2 + 8 = 10')}. O en a, dar el 4, que no es múltiplo de 3.`
    },
    {
      temas: ['multiplos'], q: ['', [`Sin calcular la suma, explicá por qué ${m('63 + 45')} es múltiplo de 9.`, '¿Es cierto que si una suma es múltiplo de 9, cada sumando también lo es?']],
      res: [`<b>a)</b> ${m('63 = 7 × 9')} y ${m('45 = 5 × 9')}. Juntos son ${m('(7 + 5) × 9 = 12 × 9')}: 12 grupos completos de 9.`, `<b>b)</b> No. ${m('4 + 5 = 9')}, y ni 4 ni 5 son múltiplos de 9.`],
      si: 'En a cuenta los grupos de 9 sin hacer 108 ÷ 9.', no: 'En a, sumar y dividir: la consigna pide no calcular la suma.'
    },
    {
      temas: ['comunes'], q: ['', ['Dos carteles se encienden juntos a las 20:00. Uno titila cada 8 segundos y el otro, cada 12. ¿Cada cuántos segundos coinciden?', 'Un piso de 90 cm por 120 cm se cubre con baldosas cuadradas iguales, sin cortar ninguna. ¿Cuál es la baldosa más grande que sirve?']],
      res: ['<b>a)</b> Múltiplos de 12: 12, 24... El 24 es también múltiplo de 8. Coinciden cada 24 segundos.', `<b>b)</b> El lado tiene que dividir a 90 y a 120. El mayor divisor común es 30: ${m('90 = 30 × 3')} y ${m('120 = 30 × 4')}. Baldosas de 30 cm de lado.`],
      si: 'Se ve por qué en a hace falta un múltiplo común y en b, un divisor común.', no: `En a, contestar 96 por hacer ${m('8 × 12')}: coinciden ahí, pero no por primera vez.`
    },
    {
      temas: ['formulas'], q: ['Se ponen mesas cuadradas en fila, pegadas. Hay una silla en cada lado libre: con 1 mesa entran 4 sillas; con 2, 6; con 3, 8.', ['Escribí una fórmula para <i>n</i> mesas. Explicá de dónde sale cada parte.', '¿Cuántas sillas entran con 15 mesas?', '¿Cuántas mesas hacen falta para 50 personas?']],
      res: [`<b>a)</b> ${m(`2 × ${N} + 2`)}: cada mesa tiene una silla arriba y otra abajo; las dos de las puntas están una sola vez.`, `<b>b)</b> ${m('2 × 15 + 2 = 32')} sillas.`, `<b>c)</b> Sin las dos de las puntas quedan 48, y ${m('48 ÷ 2 = 24')} mesas.`],
      si: 'Relaciona cada parte de la fórmula con el dibujo.', no: `Escribir ${m(`4 × ${N}`)}: cuenta sillas donde las mesas están pegadas.`
    },
    {
      temas: ['equivalencia'], q: ['Pensá un número, sumale 5, multiplicá por 3, restale 15 y dividí por 3.', [`Escribí la expresión que queda en cada paso si el número es ${N}.`, '¿Qué pasa siempre? ¿Por qué?']],
      res: [`<b>a)</b> ${pasos([[`${N} + 5`, 'Sumamos 5.'], [`3 × (${N} + 5) = 3 × ${N} + 15`, 'Multiplicamos y distribuimos.'], [`3 × ${N}`, 'Restamos 15.'], [N, 'Dividimos por 3.']])}`, `<b>b)</b> Siempre vuelve el número pensado. El argumento no usa ningún valor particular de ${N}.`],
      si: 'Usa la distributiva y dice que vale para cualquier número.', no: 'Probar con 4 y con 10 y decir que siempre funciona.'
    },
    {
      temas: ['equivalencia', 'formulas'], q: [`Un taller cobra ${m(`6 + 4 × ${N}`)} por ${N} piezas.`, ['¿Qué representan el 6 y el 4?', '¿Cuántas piezas tiene un pedido que costó 46?', '¿Puede haber un pedido de 40?']],
      res: ['<b>a)</b> 6 se paga una sola vez, por ejemplo, por preparar la máquina. 4 es lo que cuesta cada pieza.', `<b>b)</b> ${m('46 − 6 = 40')} y ${m('40 ÷ 4 = 10')}. Son 10 piezas: ${m('6 + 4 × 10 = 46')}.`, `<b>c)</b> No. Quedarían ${m('40 − 6 = 34')}, que no es múltiplo de 4.`],
      si: 'En c explica por qué ningún número de piezas da 40.', no: `En b, hacer ${m('46 ÷ 10')} por sumar 6 + 4: el 6 no se paga por cada pieza.`
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[3].resumen = {
  general: [
    ['Afirmar que algo pasa siempre', 'Una afirmación general habla de todos los casos, sin excepción.', '"Si un número es múltiplo de 4, entonces es par."', '', ''],
    ['Mostrar que es falsa', 'Alcanza con un solo caso en que no se cumpla. Se llama contraejemplo.', '"Todos los pares son múltiplos de 4" es falsa: el 6 es par y no es múltiplo de 4.', '', ''],
    ['Mostrar que es verdadera', 'Hay que explicar por qué pasa con cualquier número. Probar con varios no alcanza.', '7, 8 y 9 suman 3 veces el del medio: el 9 le pasa uno al 7 y quedan tres 8. Con otros tres seguidos se hace lo mismo.', '{(n − 1) + n + (n + 1) = 3 × n}', 'Los ejemplos ayudan a sospechar. La explicación convence.']
  ],
  multiplos: [
    ['Sumar múltiplos', 'Si sumás dos múltiplos de un número, te da otro múltiplo de ese número.', '4 filas de 6 más 2 filas de 6 son 6 filas de 6: {4 × 6 + 2 × 6 = 6 × 6}.', '{m × d + n × d = (m + n) × d}', ''],
    ['Restar múltiplos', 'Con la resta pasa lo mismo.', 'A 4 filas de 6 le sacás 2 filas de 6 y quedan 2: {4 × 6 − 2 × 6 = 2 × 6}.', '{m × d − n × d = (m − n) × d}', 'Con naturales, {m} tiene que ser mayor o igual que {n}.'],
    ['Repetir un múltiplo', 'Si repetís varias veces un múltiplo de un número, sigue siendo múltiplo de ese número.', '12 es múltiplo de 6. Entonces {5 × 12 = 60} también lo es.', '{k × (m × d) = (k × m) × d}', ''],
    ['Divisores en cadena', 'Si un número divide a otro, y ese otro divide a un tercero, el primero también divide al tercero.', '4 divide a 12 y 12 divide a 60. Entonces 4 divide a 60.', 'Si {d} divide a {b} y {b} divide a {c}, entonces {d} divide a {c}.', '']
  ],
  comunes: [
    ['Mínimo común múltiplo (mcm)', 'Es el primer número que aparece en las dos tablas, sin contar el 0.', 'Una luz prende cada 6 segundos y otra, cada 8. Coinciden a los 24: el mcm de 6 y 8 es 24.', '', 'Después vuelven a coincidir en los múltiplos de 24: 48, 72...'],
    ['Máximo común divisor (mcd)', 'Es el número más grande que divide a los dos sin que sobre nada.', 'A 12 y a 18 los dividen 1, 2, 3 y 6. El mcd es 6.', '', 'El mcm sirve para saber cuándo coinciden. El mcd, para repartir en partes iguales lo más grandes posible.']
  ],
  formulas: [
    ['Armar una fórmula', 'Mirá qué se agrega en cada paso y qué hay una sola vez.', 'En la tira, cada cuadrado agrega 3 varillas, y la primera varilla va aparte. Con {n} cuadrados: {3 × n + 1} varillas.', 'total = lo que se agrega × cantidad de pasos + lo que está una sola vez', 'Sirve si en cada paso se agrega siempre lo mismo.'],
    ['Qué números puede valer la letra', 'La letra es una variable: representa una cantidad que puede cambiar. El dominio son los valores que tiene sentido ponerle.', 'Si {n} cuenta cuadrados, puede ser 1, 2, 3... No puede ser 2,5.', '', '']
  ],
  equivalencia: [
    ['Expresiones equivalentes', 'Están escritas distinto, pero dan siempre lo mismo.', '{2 × (n + 3)} y {2 × n + 6}. Con {n = 4}, las dos dan 14. Con cualquier otro número también coinciden.', '', 'Si fallan con un solo número, no son equivalentes.'],
    ['Sacar y poner paréntesis', 'Es la misma igualdad, leída para un lado o para el otro.', 'Sacar el paréntesis: {5 × (n + 3) = 5 × n + 15}.<br>Volver a ponerlo: {5 × n + 15 = 5 × (n + 3)}.', '{a × (b + c) = a × b + a × c}', 'Lo primero se llama distribuir. Lo segundo, sacar factor común.'],
    ['Ecuación', 'Es una igualdad con un número que no conocés, la incógnita. Resolverla es encontrar ese número.', '{4 + 5 × n = 39}. Con {n = 7} se cumple, porque {4 + 5 × 7 = 39}.', '', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[3].figs = { general: 2, multiplos: 0, comunes: 0, formulas: 0 };
