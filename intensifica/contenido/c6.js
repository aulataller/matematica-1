// Capítulo 6. Desde acá, 3x sin signo y · entre números; las divisiones, como fracción.
CAPS[6] = (() => {
// Cajas y fichas a los dos lados del igual
const cajas = (a, b, c, d) => {
  const lado = (x0, k, f) => { let s = '', X = x0; for (let i = 0; i < k; i++) { s += R(X, 8, 24, 24, 'g') + `<text x="${X + 12}" y="25" class="f" font-style="italic">x</text>`; X += 28; } for (let i = 0; i < f; i++) s += C(X + 7 + Math.floor(i / 2) * 14, i % 2 ? 27 : 13, 5, 'n'); return s; };
  return svg(340, 40, lado(6, a, b) + T(170, 26, '=', 'f') + lado(188, c, d), `${a} cajas y ${b} fichas valen lo mismo que ${c} cajas y ${d} fichas`);
};
const cx = k => k === 1 ? x : `${k}${x}`;
const ec = (a, b, c, d) => `${cx(a)}${b ? ' + ' + b : ''} = ${c ? cx(c) + (d ? ' + ' : '') : ''}${d || !c ? d : ''}`;
return {
  num: 6, titulo: 'Ecuaciones con una incógnita', corto: 'ecuaciones',
  mapa: [['igual'], ['una'], ['segundo', 'dos'], ['cuantas']],
  previo: 'Este capítulo usa la idea de <a href="#3/equivalencia">ecuación</a> (capítulo 3) y las cuentas con <a href="#4/restar">enteros</a> (capítulo 4).',
  pregunta: 'cuando hay latas en los dos platos de la balanza, ¿cómo averiguás cuánto pesa una sin probar números?',

  temas: [
    {
      id: 'igual', t: 'Qué dice el signo igual', sec: 'Sección 1', pag: '101', antes: [],
      meta: 'Leer el igual como "valen lo mismo" y no como "el resultado es".',
      esencial: [
        ['El igual dice que los dos lados nombran el mismo número.', m('5 + 3 = 6 + 2')],
        ['Se puede leer en los dos sentidos.', `${m('8 = 5 + 3')} es tan correcto como ${m('5 + 3 = 8')}.`],
        ['Cada lado se llama miembro.', 'El de la izquierda es el primer miembro; el de la derecha, el segundo.'],
        ['Si en una suma un número gana lo que el otro pierde, el total no cambia.', m('49 + 26 = 50 + 25')]
      ],
      fig: () => svg(340, 84, R(20, 6, 90, 28, 'g') + R(110, 6, 210, 28, 'b') + T(65, 25, 3, 'f') + T(215, 25, 7, 'f') + R(20, 46, 180, 28, 'g') + R(200, 46, 120, 28, 'b') + T(110, 65, 6, 'f') + T(260, 65, 4, 'f'), 'Una barra de 3 y 7 mide lo mismo que una de 6 y 4'),
      ejemplo: {
        t: '¿Qué número falta en 56 + 38 = 60 + <span class="hueco">?</span>?',
        pasos: [
          ['56 → 60', 'El primer número ganó 4.'],
          ['38 → 34', 'El segundo tiene que perder 4 para que el total no cambie.'],
          ['56 + 38 = 60 + 34', 'Los dos miembros valen 94.']
        ]
      },
      cuidado: 'No encadenes cuentas con el igual. En 3 + 5 = 8 + 2 = 10, la primera parte dice que 8 vale lo mismo que 10. Se escribe 3 + 5 = 8 y, aparte, 8 + 2 = 10.',
      videos: [['signo-igual', '¿Qué dice el signo igual?']],
      ej: [
        {
          tipo: 'num', ini: [48, 27, 2], rnd: () => { const k = azar(1, 3); return [azar(2, 7) * 10 - k, azar(15, 48), k]; },
          make: (a, b, k) => ({
            q: `¿Qué número falta? ${m(`${a} + ${b} = ${a + k} + <span class="hueco">?</span>`)}`, r: b - k,
            pistas: [`¿Cuánto ganó el primer número al pasar de ${a} a ${a + k}?`, 'Lo que uno gana, el otro lo pierde.'],
            err: [[a + b, 'Ese es el total. El igual no pide un resultado: pide que los dos lados valgan lo mismo.'], [b + k, 'Si los dos números crecen, el total cambia.'], [b, `Con ${b} el segundo miembro vale ${k} más.`]],
            por: `Los dos miembros valen ${a + b}: ${m(`${a + k} + ${b - k} = ${a + b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [83, 28, 2], rnd: () => { const k = azar(1, 3); return [azar(52, 96), azar(2, 4) * 10 - k, k]; },
          make: (a, b, k) => ({
            q: `¿Qué número falta? ${m(`${a} − ${b} = <span class="hueco">?</span> − ${b + k}`)}`, r: a + k,
            pistas: [`Ahora se quita ${k} más. ¿Qué tiene que pasar para que quede lo mismo?`, 'Pensá en la distancia entre los dos números: no tiene que cambiar.'],
            err: [[a - k, 'Quitás más y tenés menos: queda menos que antes.'], [a - b, 'Ese es el valor de cada miembro. Falta el número de la resta.'], [a, `Si no cambia, queda ${k} menos.`]],
            por: `${m(`${a} − ${b} = ${a - b}`)} y ${m(`${a + k} − ${b + k} = ${a - b}`)}. En una resta, sumar lo mismo a los dos números no cambia el resultado.`
          })
        },
        {
          tipo: 'op', ini: [9, 4, 6], rnd: () => { const a = azar(5, 12), b = azar(3, 9), c = azar(2, 6); return [a, b, c]; },
          make: (a, b, c) => ({
            q: '¿Cuál de estas escrituras es correcta?', ok: 2, ops: [m(`${a} + ${b} = ${a + b} + ${c} = ${a + b + c}`), m(`${a} + ${b} = ${a + b + 1}`), m(`${a + b} = ${a} + ${b}`)],
            pistas: ['En cada igual, calculá lo que hay de cada lado.', 'Los dos lados tienen que valer lo mismo en todos los iguales.'],
            err: [[0, `El primer igual dice que ${a + b} vale lo mismo que ${a + b + c}.`], [1, `${m(`${a} + ${b}`)} vale ${a + b}.`]],
            por: `Los dos miembros valen ${a + b}. No importa de qué lado está la cuenta.`
          })
        },
        {
          tipo: 'txt', q: `Sin calcular los totales, explicá por qué ${m('87 + 45 = 90 + 42')}.`,
          modelo: 'De 87 a 90 el primer número gana 3. De 45 a 42 el segundo pierde 3. Es como pasar 3 unidades de un sumando al otro: el total no cambia.',
          mirar: ['Dice cuánto gana uno y cuánto pierde el otro.', 'No hace las dos sumas para comparar.']
        }
      ]
    },
    {
      id: 'una', t: 'Ecuaciones con una operación', sec: 'Secciones 2 y 3', pag: '101 a 105', antes: ['igual'],
      meta: 'Dejar sola la incógnita haciendo lo mismo en los dos miembros.',
      esencial: [
        [`La incógnita ${x} es un número que todavía no conocemos.`, 'Podés imaginarlo como una caja cerrada.'],
        ['Si hacés la misma operación en los dos miembros, la igualdad se mantiene.', 'Es la única regla que hace falta.'],
        ['Elegimos la operación que deshace la que tiene la incógnita.', 'Sumar y restar se deshacen entre sí. Multiplicar y dividir, también.'],
        ['Los números no "pasan" de un lado al otro.', 'Desaparecen de un miembro porque ahí se anulan, y en el otro se hizo la misma operación.']
      ],
      fig: () => tabla(['A la incógnita…', 'En los dos miembros…', 'Ejemplo'], [['le suman 2', 'restamos 2', m(`${x} + 2 = 6`)], ['le restan 4', 'sumamos 4', m(`${x} − 4 = 5`)], ['la multiplican por 3', 'dividimos por 3', m(`3${x} = 12`)], ['la dividen por 3', 'multiplicamos por 3', m(`${fr(x, 3)} = 6`)]]),
      ejemplo: {
        t: `Resolver ${fr(x, 4)} = 7`,
        pasos: [
          [`${fr(x, 4)} = 7`, 'La cuarta parte de la incógnita vale 7.'],
          [`4 · ${fr(x, 4)} = 4 · 7`, 'Multiplicamos los dos miembros por 4: juntamos las cuatro partes.'],
          [`${x} = 28`, 'La incógnita queda sola.'],
          [`${fr(28, 4)} = 7`, 'Comprobamos en la ecuación original.']
        ]
      },
      cuidado: `En ${m(`5${x} = 35`)} no se resta 5. El 5 multiplica a ${x}, así que se deshace dividiendo: ${m(`${x} = 7`)}.`,
      videos: [['balanza', '¿Cuánto pesa cada caja?']],
      ej: [
        {
          tipo: 'num', ini: [7, 15], rnd: () => { const a = azar(3, 19); return [a, a + azar(2, 25)]; },
          make: (a, b) => ({
            q: `Resolvé ${m(`${x} + ${a} = ${b}`)}.`, r: b - a,
            pistas: ['¿Qué operación tiene la incógnita? ¿Cuál la deshace?', `Restá ${a} en los dos miembros.`],
            err: [[a + b, `Sumaste ${a} en lugar de restarlo.`]],
            por: `${m(`${x} + ${a} − ${a} = ${b} − ${a}`)}, así que ${m(`${x} = ${b - a}`)}. Comprobación: ${m(`${b - a} + ${a} = ${b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12, 30], rnd: () => [azar(4, 25), azar(3, 40)],
          make: (a, b) => ({
            q: `Resolvé ${m(`${x} − ${a} = ${b}`)}.`, r: a + b,
            pistas: ['Le quitaron una cantidad y quedó lo del otro lado. ¿Cuánto había?', `Sumá ${a} en los dos miembros.`],
            err: [[b - a, `Restaste ${a} otra vez. Hay que devolver lo que se quitó.`], [a - b, `Restaste. Hay que devolver lo que se quitó.`]].filter(z => z[0] >= 0),
            por: `${m(`${x} − ${a} + ${a} = ${b} + ${a}`)}, así que ${m(`${x} = ${a + b}`)}. Comprobación: ${m(`${a + b} − ${a} = ${b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 9], rnd: () => [azar(2, 9), azar(3, 12)],
          make: (a, b) => ({
            q: `Resolvé ${m(`${a}${x} = ${a * b}`)}.`, r: b,
            pistas: [`${a}${x} quiere decir ${a} veces ${x}.`, `Dividí los dos miembros por ${a}.`],
            err: [[a * b - a, `Restaste ${a}. Ese número multiplica a la incógnita: se deshace dividiendo.`], [a * a * b, 'Multiplicaste. Hay que dividir.']],
            por: `${m(`${fr(a + x, a)} = ${fr(a * b, a)}`)}, así que ${m(`${x} = ${b}`)}. Comprobación: ${m(`${a} · ${b} = ${a * b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 8], rnd: () => [azar(2, 9), azar(2, 12)],
          make: (a, b) => ({
            q: `Resolvé ${m(`${fr(x, a)} = ${b}`)}.`, r: a * b,
            pistas: [`Una de las ${a} partes iguales de ${x} vale ${b}. ¿Cuánto valen todas juntas?`, `Multiplicá los dos miembros por ${a}.`],
            err: [[b / a, 'Dividiste otra vez. Hay que juntar las partes.'], [a + b, `La incógnita está dividida por ${a}: se deshace multiplicando.`], [b - a, `La incógnita está dividida por ${a}: se deshace multiplicando.`]].filter(z => Number.isInteger(z[0]) && z[0] > 0),
            por: `${m(`${x} = ${a} · ${b} = ${a * b}`)}. Comprobación: ${m(`${fr(a * b, a)} = ${b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 11], rnd: () => { let a, b; do { a = azar(2, 7); b = azar(5, 30); } while (mcd(a, b) !== 1 || b < a); return [a, b]; },
          make: (a, b) => ({
            q: `Resolvé ${m(`${a}${x} = ${b}`)}. La solución no es entera: escribila como fracción.`, r: F(b, a),
            pistas: ['Se resuelve igual que las otras.', `Dividí los dos miembros por ${a} y dejá la división escrita como fracción.`],
            err: [[F(a, b), `Diste vuelta la división: es ${b} dividido ${a}.`], [F(b - a, 1), `El ${a} multiplica a la incógnita: se deshace dividiendo.`]],
            por: `${m(`${x} = ${fr(b, a)}`)}. Comprobación: ${m(`${a} · ${fr(b, a)} = ${b}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Un compañero dice: "En ${m(`${x} + 7 = 18`)}, el 7 pasa restando". ¿Qué pasa en realidad?`,
          modelo: 'Nada pasa de un lado al otro. Los dos miembros valen lo mismo. Si resto 7 en los dos, siguen valiendo lo mismo: en el primero, + 7 − 7 se anulan y queda x; en el segundo queda 18 − 7 = 11.',
          mirar: ['Dice que se resta 7 en los dos miembros.', 'Explica por qué el 7 deja de verse en el primero.']
        }
      ]
    },
    {
      id: 'segundo', t: 'La incógnita como segundo término', sec: 'Sección 4', pag: '105 a 107', antes: ['una'],
      meta: 'Resolver cuando se resta la incógnita o se divide por ella, y comprobar siempre.',
      esencial: [
        [`En ${m(`10 − ${x} = 3`)}, ${x} es lo que se quita.`, `Sumamos ${x} en los dos miembros: ${m(`10 = 3 + ${x}`)}.`],
        [`En ${m(`${fr(12, x)} = 4`)}, ${x} es el divisor.`, `Multiplicamos los dos miembros por ${x}: ${m(`12 = 4${x}`)}. ${x} no puede ser 0.`],
        ['Así llegamos a una ecuación conocida.', ''],
        ['Comprobar es reemplazar en la ecuación original.', 'Si los dos miembros dan lo mismo, es solución. Si no, hay que revisar.']
      ],
      ejemplo: {
        t: `Resolver 20 − ${x} = 8`,
        pasos: [
          [`20 − ${x} + ${x} = 8 + ${x}`, `Sumamos ${x} en los dos miembros.`],
          [`20 = 8 + ${x}`, `Restar y sumar ${x} se anulan.`],
          [`20 − 8 = 8 + ${x} − 8`, 'Restamos 8 en los dos miembros.'],
          [`12 = ${x}`, 'La incógnita queda sola.'],
          ['20 − 12 = 8', 'Comprobamos.']
        ]
      },
      cuidado: `En ${m(`10 − ${x} = 3`)}, sumar 10 da ${m(`20 − ${x} = 13`)}: la igualdad sigue valiendo, pero no te acerca. Mirá qué signo tiene ${x}.`,
      videos: [['restar-la-incognita', 'Cuando se resta la incógnita']],
      ej: [
        {
          tipo: 'num', ini: [15, 6], rnd: () => { const a = azar(9, 40); return [a, azar(2, a - 2)]; },
          make: (a, b) => ({
            q: `Resolvé ${m(`${a} − ${x} = ${b}`)}.`, r: a - b,
            pistas: [`¿Cuánto hay que quitarle a ${a} para que queden ${b}?`, `Sumá ${x} en los dos miembros: ${m(`${a} = ${b} + ${x}`)}.`],
            err: [[a + b, `Comprobalo: a ${a} no le podés quitar ${a + b} y que queden ${b}.`], [b, `Con ${b} queda ${m(`${a} − ${b} = ${a - b}`)}.`]],
            por: `${m(`${a} = ${b} + ${x}`)}, así que ${m(`${x} = ${a - b}`)}. Comprobación: ${m(`${a} − ${a - b} = ${b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 6], rnd: () => { const a = azar(2, 9); let b; do b = azar(2, 9); while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `Resolvé ${m(`${fr(a * b, x)} = ${a}`)}.`, r: b,
            pistas: [`¿Entre cuántos hay que repartir ${a * b} para que a cada uno le toquen ${a}?`, `Multiplicá los dos miembros por ${x}: ${m(`${a * b} = ${a}${x}`)}.`],
            err: [[a * a * b, `Multiplicaste ${a * b} por ${a}. Comprobalo reemplazando.`], [a, `Con ${a} queda ${m(`${fr(a * b, a)} = ${b}`)}.`]],
            por: `${m(`${a * b} = ${a}${x}`)}, así que ${m(`${x} = ${b}`)}. Comprobación: ${m(`${fr(a * b, b)} = ${a}`)}.`
          })
        },
        {
          tipo: 'op', ini: [18, 5], rnd: () => { const a = azar(10, 30); return [a, azar(2, 8)]; },
          make: (a, b) => ({
            q: `¿Cuál es solución de ${m(`${a} − ${x} = ${b}`)}? Decidilo comprobando.`, ok: 1, ops: ['' + (a + b), '' + (a - b), '' + (a - b + 1)],
            pistas: [`Reemplazá ${x} por cada número.`, `El primer miembro tiene que dar ${b}.`],
            err: [[0, `${m(`${a} − ${a + b}`)} da un número negativo, no ${b}.`], [2, `${m(`${a} − ${a - b + 1} = ${b - 1}`)}, y tenía que dar ${b}.`]],
            por: `${m(`${a} − ${a - b} = ${b}`)}: los dos miembros valen lo mismo.`
          })
        },
        {
          tipo: 'num', ini: [50, 14], rnd: () => [elegir(50, 60, 80, 100), azar(11, 45)],
          make: (a, b) => ({
            q: `De un rollo de ${a} m de cable se usó una parte y quedaron ${b} m. Escribí en tu hoja una ecuación con ${x} para lo que se usó. ¿Cuántos metros se usaron?`, r: a - b, u: 'm',
            pistas: [`${x} es lo que se quita de ${a}.`, m(`${a} − ${x} = ${b}`)],
            err: [[a + b, 'Lo que se usó no puede ser más que el rollo.'], [b, 'Eso es lo que quedó.']],
            por: `${m(`${a} − ${x} = ${b}`)}, así que ${m(`${x} = ${a - b}`)}. Comprobación: ${m(`${a} − ${a - b} = ${b}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien resolvió ${m(`30 − ${x} = 12`)} y obtuvo 42. ¿Cómo te das cuenta de que está mal? ¿Qué hizo?`,
          modelo: 'Reemplazo: 30 − 42 no da 12, da −12. Sumó 12 y 30, como si la ecuación fuera x − 30 = 12. Lo correcto es sumar x en los dos miembros: 30 = 12 + x, entonces x = 18. Comprobación: 30 − 18 = 12.',
          mirar: ['Reemplaza en la ecuación original.', 'Descubre que confundió qué número se resta.', 'Llega a 18.']
        }
      ]
    },
    {
      id: 'dos', t: 'Incógnita en los dos miembros', sec: 'Sección 5', pag: '107 y 108', antes: ['una'],
      meta: 'Quitar incógnitas de los dos lados hasta llegar a una ecuación conocida.',
      esencial: [
        [`${x} es un número, así que se puede restar en los dos miembros.`, 'Es como quitar una caja igual de cada plato.'],
        ['Primero juntamos las incógnitas en un solo miembro.', `Conviene quitar la menor cantidad: de ${m(`3${x} + 2 = ${x} + 8`)} pasamos a ${m(`2${x} + 2 = 8`)}.`],
        ['Después, el número suelto. Al final, dividimos.', `${m(`2${x} = 6`)}, ${m(`${x} = 3`)}.`]
      ],
      fig: () => cajas(3, 2, 1, 8),
      ejemplo: {
        t: `Resolver 5${x} + 1 = 2${x} + 13`,
        pasos: [
          [`5${x} + 1 − 2${x} = 2${x} + 13 − 2${x}`, `Restamos 2${x} en los dos miembros.`],
          [`3${x} + 1 = 13`, 'La incógnita quedó en un solo miembro.'],
          [`3${x} = 12`, 'Restamos 1 en los dos miembros.'],
          [`${x} = 4`, 'Dividimos los dos miembros por 3.'],
          ['5 · 4 + 1 = 21', `Comprobamos. El otro miembro: ${m('2 · 4 + 13 = 21')}.`]
        ]
      },
      cuidado: `${m(`5${x} + 1`)} no es ${m(`6${x}`)}. No se juntan cajas con fichas sueltas.`,
      videos: [['cajas-de-los-dos-lados', 'Cajas de los dos lados']],
      ej: [
        {
          tipo: 'num', ini: [2, 5, 6], rnd: () => [azar(2, 6), azar(1, 12), azar(2, 9)],
          make: (a, b, s) => ({
            q: `Resolvé ${m(`${a}${x} + ${b} = ${a * s + b}`)}.`, r: s,
            pistas: ['Quitá primero las fichas sueltas.', `Restá ${b} en los dos miembros: ${m(`${a}${x} = ${a * s}`)}.`],
            err: [[a * s, `Eso es ${a}${x}. Falta dividir por ${a}.`], [s + b, `Restá ${b} en los dos miembros antes de dividir.`]],
            por: `${m(`${a}${x} = ${a * s}`)} y ${m(`${x} = ${s}`)}. Comprobación: ${m(`${a} · ${s} + ${b} = ${a * s + b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 2, 2, 5], rnd: () => { const c = azar(1, 4), a = c + azar(2, 5); return [a, c, azar(1, 9), azar(2, 9)]; },
          make: (a, c, b, s) => { const d = (a - c) * s + b; return {
            q: `Resolvé ${m(ec(a, b, c, d))}.`, r: s,
            pistas: [`Quitá ${cx(c)} en los dos miembros.`, `Queda ${m(`${cx(a - c)} + ${b} = ${d}`)}.`],
            err: [[(a - c) * s, `Eso es ${m(cx(a - c))}. Falta dividir por ${a - c}.`]],
            por: pasos([[ec(a - c, b, 0, d), `Restamos ${cx(c)}.`], [`${cx(a - c)} = ${d - b}`, `Restamos ${b}.`], [`${x} = ${s}`, `Dividimos por ${a - c}.`], [`${a} · ${s} + ${b} = ${a * s + b}`, `Comprobamos. El otro miembro: ${m(`${c === 1 ? '' : c + ' · '}${s} + ${d} = ${c * s + d}`)}.`]])
          }; }
        },
        {
          tipo: 'num', ini: [5, 2, 3, 6], rnd: () => { const c = azar(2, 4), a = c + azar(1, 4); return [a, c, azar(1, 9), azar(3, 9)]; },
          make: (a, c, b, s) => { const d = (a - c) * s + b; return {
            q: `Ana tiene ${a} sobres de figuritas y ${b} ${b === 1 ? 'suelta' : 'sueltas'}. Beto tiene ${c} sobres y ${d} sueltas. Todos los sobres traen lo mismo y los dos tienen la misma cantidad de figuritas. ¿Cuántas trae cada sobre?`, r: s,
            pistas: [`Llamá ${x} a las figuritas de un sobre. ¿Cuántas tiene Ana?`, m(ec(a, b, c, d))],
            err: [[(a - c) * s, `Eso es lo que hay en ${a - c} sobres.`]],
            por: `${m(ec(a, b, c, d))}. Quitamos ${c} sobres a cada uno: ${m(ec(a - c, b, 0, d))}. Entonces ${m(`${x} = ${s}`)}.`
          }; }
        },
        {
          tipo: 'op', ini: [4, 1, 10], rnd: () => [azar(3, 8), azar(1, 9), azar(10, 30)],
          make: (a, b, d) => ({
            q: `¿Qué queda si restás ${x} en los dos miembros de ${m(`${a}${x} + ${b} = ${x} + ${d}`)}?`, ok: 0, ops: [m(`${cx(a - 1)} + ${b} = ${d}`), m(`${a} + ${b} = ${d}`), m(`${a}${x} + ${b} = ${d}`)],
            pistas: [`Hay ${a} cajas de un lado y 1 del otro. Quitá una de cada lado.`, `¿Cuántas quedan en el primer miembro?`],
            err: [[1, `${a}${x} son ${a} veces ${x}. Si quitás una, quedan ${a - 1} veces ${x}.`], [2, `Restaste ${x} en un solo miembro.`]],
            por: `${m(`${a}${x} − ${x} = ${cx(a - 1)}`)} y ${m(`${x} − ${x} = 0`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien pasó de ${m(`6${x} + 2 = ${x} + 17`)} a ${m(`6${x} = ${x} + 15`)} y después escribió ${m('6 = 15')}. ¿Qué paso está mal?`,
          modelo: 'El segundo. Quiso sacar x de los dos miembros, pero 6x − x es 5x, no 6. Queda 5x = 15, así que x = 3. Comprobación: 6 · 3 + 2 = 20 y 3 + 17 = 20.',
          mirar: ['Señala el segundo paso; el primero está bien.', 'Escribe 5x = 15.', 'Llega a 3 y lo comprueba.']
        }
      ]
    },
    {
      id: 'cuantas', t: '¿Cuántas soluciones tiene?', sec: 'Subsección 5.1', pag: '108 y 109', antes: ['dos'],
      meta: 'Reconocer ecuaciones que no tienen solución y otras que se cumplen siempre.',
      esencial: [
        ['A veces, al operar en los dos miembros, la incógnita desaparece.', ''],
        ['Si queda una igualdad falsa, no hay solución.', `${m(`3${x} + 1 = 3${x} + 7`)} lleva a ${m('1 = 7')}.`],
        ['Si queda una igualdad verdadera, todos los números son solución.', `${m(`2${x} + 3 = 3 + 2${x}`)} lleva a ${m('3 = 3')}.`]
      ],
      ejemplo: {
        t: `¿Cuántas soluciones tiene 4${x} + 6 = 4${x} + 2?`,
        pasos: [
          [`4${x} + 6 − 4${x} = 4${x} + 2 − 4${x}`, `Restamos 4${x} en los dos miembros.`],
          ['6 = 2', `Es falsa, valga lo que valga ${x}.`],
          ['No tiene solución', 'A la misma cantidad de cajas, 6 fichas nunca son lo mismo que 2.']
        ]
      },
      cuidado: `Que la solución sea 0 no es lo mismo que no tener solución. ${m(`5${x} = 2${x}`)} se cumple con ${m(`${x} = 0`)}.`,
      videos: [['ecuacion-sin-solucion', 'La balanza que nunca se equilibra']],
      ej: [
        {
          tipo: 'op', ini: [5, 2, 9], rnd: () => { const b = azar(1, 9); return [azar(2, 9), b, b + azar(1, 9)]; },
          make: (a, b, c) => ({
            q: `¿Cuántas soluciones tiene ${m(`${a}${x} + ${b} = ${a}${x} + ${c}`)}?`, ok: 0, ops: ['Ninguna', 'Una: el 0', 'Infinitas'],
            pistas: [`Restá ${a}${x} en los dos miembros.`, `Queda ${b} de un lado y ${c} del otro.`],
            err: [[1, `Con ${m(`${x} = 0`)} quedaría ${b} de un lado y ${c} del otro.`], [2, 'Para eso los dos miembros tendrían que valer siempre lo mismo.']],
            por: `Queda una igualdad falsa: ${b} no es ${c}. Ningún número la cumple.`
          })
        },
        {
          tipo: 'op', ini: [3, 7], rnd: () => [azar(2, 9), azar(1, 12)],
          make: (a, b) => ({
            q: `¿Cuántas soluciones tiene ${m(`${b} + ${a}${x} = ${a}${x} + ${b}`)}?`, ok: 2, ops: ['Ninguna', `Una: el ${b}`, 'Infinitas: todos los números'],
            pistas: ['Compará los dos miembros. ¿Qué cambió?', 'Solo cambió el orden de los sumandos.'],
            err: [[0, `Probá con ${m(`${x} = 1`)}: los dos miembros valen ${a + b}.`], [1, `Con ${b} se cumple, pero probá con cualquier otro número.`]],
            por: `Al restar ${a}${x} queda ${m(`${b} = ${b}`)}, que es verdadera. Cualquier número la cumple.`
          })
        },
        {
          tipo: 'op', ini: [6, 3, 4], rnd: () => { const c = azar(2, 4); return [c + azar(1, 4), c, azar(1, 9)]; },
          make: (a, c, b) => ({
            q: `¿Cuántas soluciones tiene ${m(`${a}${x} + ${b} = ${c}${x} + ${b}`)}?`, ok: 1, ops: ['Ninguna', 'Una: el 0', 'Infinitas'],
            pistas: [`Restá ${c}${x} y después ${b} en los dos miembros.`, `Queda ${m(`${cx(a - c)} = 0`)}.`],
            err: [[0, `Probá con ${m(`${x} = 0`)}.`], [2, `Probá con ${m(`${x} = 1`)}: los miembros valen ${a + b} y ${c + b}.`]],
            por: `${m(`${cx(a - c)} = 0`)} se cumple solo con ${m(`${x} = 0`)}. Tener solución 0 es tener una solución.`
          })
        },
        {
          tipo: 'txt', q: `Sin resolver, explicá con cajas y fichas por qué ${m(`2${x} + 5 = 2${x} + 1`)} no tiene solución.`,
          modelo: 'De los dos lados hay 2 cajas iguales. Si las quito, de un lado quedan 5 fichas y del otro 1. No importa cuántas fichas tenga cada caja: siempre hay 4 más de un lado. Nunca pueden valer lo mismo.',
          mirar: ['Quita las mismas cajas de los dos lados.', 'Dice que no importa cuánto vale x.']
        }
      ]
    }
  ],

  diag: [
    { t: 'igual', q: `¿Qué número va en <span class="hueco">?</span>? ${m('8 + 4 = <span class="hueco">?</span> + 5')}`, ok: 0, ops: ['7', '12', '17'], err: { 1: 'Pusiste el resultado de 8 + 4. El igual pide que los dos lados valgan lo mismo.', 2: 'Sumaste todos los números.' } },
    { t: 'igual', q: '¿Cuál está bien escrita?', ok: 1, ops: [m('6 + 3 = 9 + 1 = 10'), m('9 = 6 + 3'), m('6 + 3 = 10')], err: { 0: 'El primer igual dice que 9 vale lo mismo que 10.', 2: `${m('6 + 3')} vale 9.` } },
    { t: 'una', q: `¿Cuál es la solución de ${m(`6${x} = 42`)}?`, ok: 2, ops: ['36', '252', '7'], err: { 0: 'Restaste 6. El 6 multiplica a la incógnita: se deshace dividiendo.', 1: 'Multiplicaste. Hay que dividir los dos miembros por 6.' } },
    { t: 'una', q: `¿Qué conviene hacer en los dos miembros de ${m(`${fr(x, 5)} = 3`)}?`, ok: 1, ops: ['Dividir por 5', 'Multiplicar por 5', 'Restar 5'], err: { 0: 'Ya está dividida por 5. Hay que deshacer esa división.', 2: 'La incógnita está dividida por 5, no sumada a 5.' } },
    { t: 'segundo', q: `¿Cuál es la solución de ${m(`14 − ${x} = 5`)}?`, ok: 0, ops: ['9', '19', '−9'], err: { 1: 'Con 19 da −5, no 5. Lo que se quita no puede ser más que 14.', 2: `${m('14 − (−9) = 23')}. A 14 hay que quitarle 9.` } },
    { t: 'segundo', q: `Resolviste ${m(`20 − ${x} = 12`)} y te dio 8. ¿Cómo comprobás?`, ok: 2, ops: ['Resuelvo otra vez y miro si da lo mismo', `Calculo ${m('8 + 20')}`, `Reemplazo: ${m('20 − 8 = 12')}`], err: { 0: 'Podrías repetir el mismo error. Reemplazar es más seguro.', 1: `Eso da 28. Hay que poner 8 en el lugar de ${x}.` } },
    { t: 'dos', q: `¿Cuál es la solución de ${m(`4${x} + 3 = ${x} + 15`)}?`, ok: 1, ops: ['3', '4', '12'], err: { 0: 'Con 3 los miembros valen 15 y 18.', 2: `12 es 3${x}. Falta dividir por 3.` } },
    { t: 'dos', q: `¿Cuánto es ${m(`5${x} − ${x}`)}?`, ok: 2, ops: ['5', m(`6${x}`), m(`4${x}`)], err: { 0: `Cinco cajas menos una caja son cuatro cajas: 4${x}.`, 1: 'Sumaste.' } },
    { t: 'cuantas', q: `¿Cuántas soluciones tiene ${m(`2${x} + 3 = 2${x} + 8`)}?`, ok: 0, ops: ['Ninguna', 'Una', 'Infinitas'], err: { 1: `Al restar 2${x} queda ${m('3 = 8')}, que es falsa.`, 2: `Al restar 2${x} queda ${m('3 = 8')}, que es falsa.` } },
    { t: 'cuantas', q: `Al resolver una ecuación quedó ${m('5 = 5')}. ¿Qué quiere decir?`, ok: 2, ops: ['Que la solución es 5', 'Que no tiene solución', 'Que todos los números son solución'], err: { 0: 'La incógnita desapareció: ese 5 no es su valor.', 1: 'Eso pasa cuando queda una igualdad falsa.' } }
  ],

  examen: [
    {
      temas: ['igual'], q: ['', [`Completá sin calcular los totales: ${m('67 + 25 = 70 + <span class="hueco">?</span>')}. Explicá cómo lo pensaste.`, `Para calcular 7 + 5 y sumarle 4, alguien escribió ${m('7 + 5 = 12 + 4 = 16')}. ¿Qué parte es falsa? Escribilo bien.`]],
      res: ['<b>a)</b> 22. El primer número ganó 3, así que el otro tiene que perder 3.', `<b>b)</b> ${m('7 + 5')} vale 12, pero ${m('12 + 4')} vale 16: el primer igual es falso. Se escribe ${m('7 + 5 = 12')} y, aparte, ${m('12 + 4 = 16')}.`],
      si: 'En b señala qué igual es falso.', no: 'En b, decir que "el resultado está bien, así que no hay error".'
    },
    {
      temas: ['una', 'segundo'], q: ['Resolvé cada ecuación. Anotá qué hiciste en los dos miembros y comprobá.', [m(`${x} − 9 = 16`), m(`${fr(x, 6)} = 4`), m(`25 − ${x} = 11`)]],
      res: [`<b>a)</b> Sumamos 9: ${m(`${x} = 25`)}. Comprobación: ${m('25 − 9 = 16')}.`, `<b>b)</b> Multiplicamos por 6: ${m(`${x} = 24`)}. Comprobación: ${m(`${fr(24, 6)} = 4`)}.`, `<b>c)</b> Sumamos ${x}: ${m(`25 = 11 + ${x}`)}. Restamos 11: ${m(`14 = ${x}`)}. Comprobación: ${m('25 − 14 = 11')}.`],
      si: 'Cada paso dice qué se hizo en los dos miembros y hay una comprobación.', no: 'En c, contestar 36 sin comprobar.'
    },
    {
      temas: ['dos'], q: ['En un plato de la balanza hay 6 latas iguales y una pesa de 2 kg. En el otro, 2 latas iguales a esas y una pesa de 14 kg. Está equilibrada.', ['Escribí la ecuación. Decí qué representa la letra.', 'Resolvela y comprobala.']],
      res: [`<b>a)</b> ${m(`6${x} + 2 = 2${x} + 14`)}. ${x} es el peso de una lata, en kilos.`, `<b>b)</b> ${pasos([[`4${x} + 2 = 14`, 'Quitamos 2 latas de cada plato.'], [`4${x} = 12`, 'Quitamos 2 kg de cada plato.'], [`${x} = 3`, 'Repartimos en 4.'], ['6 · 3 + 2 = 20', `Comprobamos. El otro plato: ${m('2 · 3 + 14 = 20')}.`]])}`],
      si: 'Dice qué representa la letra, con su unidad, y comprueba en los dos platos.', no: `Escribir ${m(`8${x} = 16${x}`)}: junta latas con kilos.`
    },
    {
      temas: ['cuantas'], q: ['Decidí cuántas soluciones tiene cada ecuación y explicá por qué.', [m(`3${x} + 4 = 3${x} + 9`), m(`5${x} + 2 = 2 + 5${x}`), m(`7${x} = 3${x}`)]],
      res: [`<b>a)</b> Ninguna: al restar 3${x} queda ${m('4 = 9')}, que es falsa.`, `<b>b)</b> Infinitas: los dos miembros son la misma suma en otro orden. Queda ${m('2 = 2')}.`, `<b>c)</b> Una: ${m(`4${x} = 0`)}, así que ${m(`${x} = 0`)}.`],
      si: 'Opera en los dos miembros y lee la igualdad que queda.', no: 'En c, decir que no tiene solución porque da 0.'
    },
    {
      temas: ['una'], q: [`Una estudiante resolvió ${m(`8${x} = 40`)} así: "${m(`${x} = 40 − 8`)}, entonces ${m(`${x} = 32`)}". Mostrale que no puede ser y corregilo.`],
      res: [`Reemplazo: ${m('8 · 32 = 256')}, y tenía que dar 40. El 8 multiplica a la incógnita, así que se deshace dividiendo los dos miembros por 8: ${m(`${x} = 5`)}. Comprobación: ${m('8 · 5 = 40')}.`],
      si: 'Muestra el error reemplazando y explica qué operación lo deshace.', no: 'Escribir solo la solución correcta.'
    },
    {
      temas: ['dos', 'una'], q: ['Pensé un número. Su triple más 4 es igual a ese número más 18. ¿Qué número pensé? Escribí la ecuación, resolvela y comprobala con las palabras del enunciado.'],
      res: [`${m(`3${x} + 4 = ${x} + 18`)}. Restamos ${x}: ${m(`2${x} + 4 = 18`)}. Restamos 4: ${m(`2${x} = 14`)}. Dividimos por 2: ${m(`${x} = 7`)}.`, 'El triple de 7 es 21, más 4 son 25. Y 7 más 18 son 25.'],
      si: 'Vuelve al enunciado para comprobar.', no: 'Encontrar 7 probando números y no escribir la ecuación.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[6].resumen = {
  igual: [
    ['Qué dice el signo =', 'Que de los dos lados hay el mismo número. Cada lado se llama miembro.', '{8 = 5 + 3}. También podés escribirlo al revés: {5 + 3 = 8}.', '', 'El = no quiere decir "ahora va el resultado".'],
    ['Compensar', 'Si a un número le sumás algo y al otro le restás lo mismo, la suma no cambia.', '{3 + 7 = 6 + 4}: uno ganó 3 y el otro perdió 3.', '{a + b = (a + c) + (b − c)}', '']
  ],
  una: [
    ['Lo mismo de los dos lados', 'Una igualdad es como una balanza: si hacés lo mismo en los dos lados, sigue en equilibrio.', 'Si {x + 7 = 12}, restás 7 de los dos lados y queda {x = 5}.', 'Si {a = b}, entonces:<br>{a + c = b + c}<br>{a − c = b − c}<br>{a · c = b · c}<br>{[a/c] = [b/c]}', 'Al multiplicar o dividir, que no sea por 0.'],
    ['Dejar sola a la x', 'Mirá qué le hacen a la {x} y hacé lo contrario en los dos lados.', '{3x = 12}: la {x} está multiplicada por 3. Dividís por 3 y queda {x = 4}.', '', '']
  ],
  segundo: [
    ['Cuando la x está restando', 'Sumá {x} de los dos lados. Así deja de estar restando.', '{10 − x = 3}<br>{10 = 3 + x}<br>{x = 7}', 'Si {a − x = b}, entonces {a = b + x}.', ''],
    ['Cuando la x está dividiendo', 'Multiplicá por {x} los dos lados. Así deja de estar abajo.', '{[12/x] = 4}<br>{12 = 4x}<br>{x = 3}', 'Si {[a/x] = b}, entonces {a = bx}.', '{x} no puede ser 0.'],
    ['Comprobar', 'Poné el número en lugar de la {x}. Si los dos lados dan lo mismo, es la solución.', 'En {10 − x = 3}, con 7: {10 − 7 = 3}. Está bien.', '', 'Probá siempre en la ecuación del principio.']
  ],
  dos: [
    ['Cuando hay x de los dos lados', 'Primero sacá la misma cantidad de {x} de los dos lados. Después sacá los números sueltos.', '{3x + 2 = x + 8}<br>Saco una {x}: {2x + 2 = 8}<br>Saco 2: {2x = 6}<br>Divido por 2: {x = 3}', 'Si {ax + b = cx + d}, entonces {(a − c)x = d − b}.', '']
  ],
  cuantas: [
    ['Una sola solución', 'Pasa cuando la cantidad de {x} es distinta en cada lado.', '{3x + 2 = x + 8} se cumple solo con {x = 3}.', '', ''],
    ['Ninguna solución', 'Las {x} se van y queda algo falso. Ningún número sirve.', '{3x + 1 = 3x + 7}<br>Saco {3x}: queda 1 = 7, que es falso.', '{ax + b = ax + c}, con {b} distinto de {c}', ''],
    ['Sirven todos los números', 'Las {x} se van y queda algo verdadero.', '{2x + 3 = 3 + 2x}<br>Saco {2x}: queda {3 = 3}.', '{ax + b = ax + b}', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[6].figs = { igual: 1, una: 1, dos: 0 };
