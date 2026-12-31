// Capítulo 1
CAPS[1] = (() => {
const cif = k => String(k).split('').map(Number);
const ord = ['unidades', 'decenas', 'centenas', 'unidades de mil', 'decenas de mil'];
const desc = k => cif(k).map((c, i, l) => c * 10 ** (l.length - 1 - i)).filter(Boolean).map(n).join(' + ');
return {
  num: 1, titulo: 'Números naturales: representación y operaciones', corto: 'números naturales',
  mapa: [['valor'], ['sumar'], ['restar', 'multiplicar'], ['dividir']],
  fuera: 'Cantidad y orden (sección 1, páginas 7 y 8) y las cuentas con horas y minutos (sección 2.4, páginas 10 y 11) no están en esta ruta: si entran, estudialas del libro.',
  pregunta: '¿por qué podemos confiar en las cuentas que aprendimos en la primaria?',

  temas: [
    {
      id: 'valor', t: 'Leer y comparar números', sec: 'Secciones 2 a 2.3', pag: '8 a 10', antes: [],
      meta: 'Decir cuánto vale cada cifra según su lugar y ordenar números.',
      esencial: [
        ['El valor de una cifra depende de su lugar.', 'Cada lugar vale diez veces el de su derecha.'],
        ['El cero guarda el lugar.', `En ${m('4.058')} indica que no hay centenas sueltas. Sin él queda 458, que es otro número.`],
        ['Un número se puede desarmar en los valores de sus cifras.', m('70.304 = 70.000 + 300 + 4')],
        ['Para comparar: primero, la cantidad de cifras.', `Es mayor el que tiene más: ${m('1.000 > 999')}. Si tienen las mismas, decide la primera cifra distinta desde la izquierda: ${m('3.570 > 3.507')}.`]
      ],
      fig: () => tabla(['Mil', 'C', 'D', 'U'], [[4, 0, 5, 8], ['4.000', '0', '50', '8']], 'llana'),
      ejemplo: {
        t: 'Ordenar 5.208, 5.280, 958 y 5.028 de menor a mayor',
        pasos: [
          ['958', 'Es el único de tres cifras: es el menor.'],
          ['5.028', 'Los otros tienen 5 en los miles. En las centenas, 0 es menor que 2.'],
          ['5.208 < 5.280', 'Empatan en miles y centenas. Deciden las decenas: 0 es menor que 8.'],
          ['958 < 5.028 < 5.208 < 5.280', 'Quedan ordenados.']
        ]
      },
      cuidado: 'La cifra más grande no decide sola. 8.104 es mayor que 8.041: la primera diferencia está en las centenas, y ahí 1 es mayor que 0.',
      videos: [['primera-cifra-distinta', '¿Cuál es mayor?']],
      ej: [
        {
          tipo: 'num', ini: [4, 7, 3], rnd: () => [azar(1, 9), azar(1, 9), azar(1, 9)],
          make: (a, b, c) => ({
            q: `Escribí el número que se arma con ${m(`${a} × 10.000 + ${b} × 100 + ${c}`)}.`, r: a * 10000 + b * 100 + c,
            pistas: ['¿Qué lugares no aparecen en la cuenta? Ahí va un cero.', 'Hacé una tabla con cinco lugares: decenas de mil, unidades de mil, centenas, decenas y unidades.'],
            err: [[a * 100 + b * 10 + c, 'Escribiste las cifras juntas. Faltan los ceros que guardan los lugares vacíos.'], [a * 1000 + b * 100 + c, `Así el ${a} vale ${n(a * 1000)}. Tiene que valer ${n(a * 10000)}.`], [a * 10000 + b * 1000 + c, `Así el ${b} vale ${n(b * 1000)}. Tiene que valer ${n(b * 100)}.`]],
            por: `${m(`${n(a * 10000)} + ${n(b * 100)} + ${c} = ${n(a * 10000 + b * 100 + c)}`)}. Hay ceros en las unidades de mil y en las decenas.`
          })
        },
        {
          tipo: 'num', ini: [6, 52], rnd: () => [azar(2, 9), azar(11, 99)],
          make: (a, b) => ({
            q: `¿Cuánto vale la cifra ${a} en ${m(n(a * 1000 + b))}? Escribí el valor, no el nombre del lugar.`, r: a * 1000,
            pistas: ['Contá los lugares desde la derecha: unidades, decenas, centenas...', 'La cifra está en el cuarto lugar: son unidades de mil.'],
            err: [[a, `${a} es la cifra. Preguntamos cuánto aporta por el lugar que ocupa.`], [a * 100, 'Contá otra vez los lugares: después de las centenas vienen las unidades de mil.']],
            por: `${m(`${n(a * 1000 + b)} = ${n(a * 1000)} + ${b}`)}. El 0 indica que no hay centenas sueltas.`
          })
        },
        {
          tipo: 'op', ini: [3, 7, 2], rnd: () => { const [a, b, c] = mezclar([1, 2, 3, 4, 5, 6, 7, 8, 9]); return [a, Math.max(b, c), Math.min(b, c)]; },
          make: (a, b, c) => {
            const u = a * 1000 + b * 10 + c, v = a * 1000 + c * 100 + b, w = a * 1000 + c * 10 + b;
            return {
              q: '¿Cuál es el mayor?', ops: [n(u), n(v), n(w)], ok: 1,
              pistas: ['Los tres tienen cuatro cifras y los mismos miles. ¿Qué lugar mirás después?', 'Compará las centenas.'],
              err: [[0, `Tiene ${b} decenas, pero ninguna centena suelta. ${n(v)} tiene ${c}.`], [2, `No tiene centenas sueltas. ${n(v)} tiene ${c}.`]],
              por: `En las centenas, ${c} es mayor que 0. Esa primera diferencia decide: una centena supera todo lo que puede haber a su derecha.`
            };
          }
        },
        {
          tipo: 'num', ini: [3, 12, 7], rnd: () => [azar(2, 7), azar(11, 19), azar(1, 9)],
          make: (a, b, c) => ({
            q: `Un depósito tiene ${a} cajas de mil fichas, ${b} paquetes de cien y ${c} fichas sueltas. ¿Cuántas fichas hay?`, r: a * 1000 + b * 100 + c,
            pistas: [`¿Cuántas fichas hay en ${b} paquetes de cien?`, 'Diez paquetes de cien se pueden canjear por una caja de mil.'],
            err: [[Number('' + a + b + c), `En el lugar de las centenas entra una sola cifra. Canjeá diez paquetes de cien por una caja de mil.`], [a * 1000 + b * 10 + c, `Los ${b} paquetes son de cien, no de diez.`]],
            por: `${m(`${n(a * 1000)} + ${n(b * 100)} + ${c} = ${n(a * 1000 + b * 100 + c)}`)}. Diez de los paquetes de cien forman otra caja de mil.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien escribió 8.040 = 8.000 + 400. Explicá qué confundió y corregilo.',
          modelo: 'El 4 está en el lugar de las decenas, así que vale 40 y no 400. La descomposición es 8.000 + 40. El número 8.000 + 400 es 8.400.',
          mirar: ['Dice en qué lugar está el 4 y cuánto vale ahí.', 'Escribe 8.000 + 40.']
        }
      ]
    },
    {
      id: 'sumar', t: 'Sumar', sec: 'Sección 3.1', pag: '12 y 13', antes: ['valor'],
      meta: 'Sumar por lugares y explicar qué es lo que "me llevo".',
      esencial: [
        ['Sumamos unidades con unidades, decenas con decenas, centenas con centenas.', 'Por eso las cifras se escriben alineadas.'],
        ['Diez de un lugar forman uno del siguiente.', '15 unidades son 1 decena y 5 unidades.'],
        ['El "1 que me llevo" es un grupo de diez.', 'Va al lugar siguiente porque ahí se cuentan esos grupos.']
      ],
      ejemplo: {
        t: 'Calcular 468 + 257',
        pasos: [
          ['8 + 7 = 15', 'Unidades: 1 decena y 5 unidades.'],
          ['6 + 5 + 1 = 12', 'Decenas, con la que se formó: 1 centena y 2 decenas.'],
          ['4 + 2 + 1 = 7', 'Centenas, con la que se formó.'],
          ['468 + 257 = 725', '7 centenas, 2 decenas y 5 unidades.']
        ]
      },
      cuidado: 'Si te olvidás el grupo que se formó, el resultado queda corto. En 459 + 186, dar 545 es haber perdido una centena: da 645.',
      videos: [['canjes-suma', 'Sumar con canjes de 10']],
      ej: [
        {
          tipo: 'num', ini: [376, 258], rnd: () => { const u = azar(4, 9), v = azar(10 - u, 9), d = azar(4, 9), e = azar(10 - d, 9); return [azar(1, 4) * 100 + d * 10 + u, azar(1, 4) * 100 + e * 10 + v]; },
          make: (a, b) => ({
            q: m(`${a} + ${b}`), r: a + b,
            pistas: ['Empezá por las unidades. ¿Se forma una decena?', `Las unidades dan ${a % 10 + b % 10}: queda ${(a + b) % 10} y se forma 1 decena. Seguí con las decenas.`],
            err: [[a + b - 100, 'Falta una centena: la que se formó al sumar las decenas.'], [a + b - 10, 'Falta una decena: la que se formó al sumar las unidades.'], [a + b - 110, 'Faltan los dos grupos que se formaron: una decena y una centena.']],
            por: pasos([[`${a % 10} + ${b % 10} = ${a % 10 + b % 10}`, 'Unidades.'], [`${cif(a)[1]} + ${cif(b)[1]} + 1 = ${cif(a)[1] + cif(b)[1] + 1}`, 'Decenas, con la que se formó.'], [`${cif(a)[0]} + ${cif(b)[0]} + 1 = ${cif(a)[0] + cif(b)[0] + 1}`, 'Centenas, con la que se formó.'], [`${a} + ${b} = ${n(a + b)}`, 'Resultado.']])
          })
        },
        {
          tipo: 'op', ini: [286, 479], rnd: () => { const u = azar(3, 9), v = azar(11 - u, 9); return [azar(1, 4) * 100 + azar(1, 4) * 10 + u, azar(1, 4) * 100 + azar(1, 4) * 10 + v]; },
          make: (a, b) => ({
            q: `Al sumar ${m(`${a} + ${b}`)}, las unidades dan ${a % 10 + b % 10}. ¿Qué es el 1 de ese ${a % 10 + b % 10}?`, ok: 1,
            ops: ['Una unidad', 'Una decena: diez unidades juntas', 'Una centena'],
            pistas: [`¿Cuántas fichas sueltas hay si juntás ${a % 10} y ${b % 10}?`, `${a % 10 + b % 10} fichas son un grupo de diez y ${(a % 10 + b % 10) - 10} sueltas.`],
            err: [[0, `Si fuera una unidad, ${a % 10 + b % 10} valdría ${1 + (a % 10 + b % 10) - 10}.`], [2, 'Una centena son cien unidades. Acá juntamos menos de veinte.']],
            por: `${m(`${a % 10 + b % 10} = 10 + ${(a % 10 + b % 10) - 10}`)}. Por eso se suma con las decenas.`
          })
        },
        {
          tipo: 'num', ini: [2705, 1398], rnd: () => [azar(12, 49) * 100 + azar(3, 9), azar(11, 39) * 100 + azar(91, 99)],
          make: (a, b) => ({
            q: `Una biblioteca tenía ${n(a)} fichas y recibió ${n(b)} más. ¿Cuántas tiene ahora?`, r: a + b,
            pistas: ['Escribí un número debajo del otro, alineando las unidades.', 'Fijate en qué lugares la suma llega a 10 o más.'],
            err: [[a + b - 100, 'Falta una centena que se formó con las decenas.'], [a + b - 1000, 'Falta una unidad de mil que se formó con las centenas.'], [a + b - 10, 'Falta la decena que se formó con las unidades.']],
            por: `${m(`${n(a)} + ${n(b)} = ${n(a + b)}`)}. Lo podés comprobar con una resta: ${m(`${n(a + b)} − ${n(b)} = ${n(a)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'En 586 + 347, las decenas del resultado son 3, aunque los números tienen 8 y 4 decenas. ¿Cómo puede quedar una cifra menor?',
          modelo: 'Las unidades suman 13: se forma una decena. Las decenas son 8 + 4 + 1 = 13, o sea 1 centena y 3 decenas. En el lugar de las decenas quedan 3 y las otras diez pasaron a las centenas como 1. El resultado es 933.',
          mirar: ['Cuenta la decena que se formó con las unidades.', 'Dice que diez decenas se canjearon por una centena.', 'No dice solo "me llevo uno": explica qué es ese uno.']
        }
      ]
    },
    {
      id: 'restar', t: 'Restar', sec: 'Sección 3.2', pag: '13 y 14', antes: ['sumar'],
      meta: 'Desarmar grupos cuando no alcanza y comprobar con una suma.',
      esencial: [
        ['Si en un lugar no alcanza, desarmamos un grupo del lugar de la izquierda.', 'Una decena se cambia por 10 unidades; una centena, por 10 decenas.'],
        ['Al desarmar, la cantidad no cambia.', 'Solo cambia cómo está agrupada.'],
        ['Restar también es buscar el sumando que falta.', `${m('402 − 178 = 224')} porque ${m('178 + 224 = 402')}. Así se comprueba.`]
      ],
      fig: () => tabla(['402 es', 'C', 'D', 'U'], [['Al empezar', 4, 0, 2], ['Desarmo 1 C', 3, 10, 2], ['Desarmo 1 D', 3, 9, 12]]),
      ejemplo: {
        t: 'Calcular 402 − 178',
        pasos: [
          ['402 = 300 + 90 + 12', 'De 2 no podemos quitar 8. Desarmamos una centena y después una decena.'],
          ['12 − 8 = 4', 'Unidades.'],
          ['9 − 7 = 2', 'Decenas.'],
          ['3 − 1 = 2', 'Centenas.'],
          ['178 + 224 = 402', 'Comprobamos con una suma.']
        ],
        fin: 'El resultado es 224.'
      },
      cuidado: 'No se puede "dar vuelta" una columna. En 402 − 178, hacer 8 − 2 = 6 es restar al revés: lo que hay son 2 unidades y lo que quitás son 8.',
      videos: [['canjes-resta', 'Restar con canjes de 10']],
      ej: [
        {
          tipo: 'num', ini: [534, 278], rnd: () => { const u = azar(1, 5), d = azar(1, 5), c = azar(4, 9); return [c * 100 + d * 10 + u, azar(1, c - 2) * 100 + azar(d + 1, 9) * 10 + azar(u + 1, 9)]; },
          make: (a, b) => {
            const vuelta = Number(cif(a).map((c, i) => Math.abs(c - cif(b)[i])).join(''));
            return {
              q: m(`${a} − ${b}`), r: a - b,
              pistas: ['¿Alcanzan las unidades que hay? Si no, desarmá una decena.', `Quedan ${cif(a)[2] + 10} unidades y ${cif(a)[1] - 1} decenas. Ahora las decenas tampoco alcanzan: desarmá una centena.`],
              err: [[vuelta, 'Diste vuelta alguna columna. Siempre se quita el segundo número del primero.'], [a - b + 100, 'Desarmaste una centena, pero no la descontaste.'], [a - b + 10, 'Desarmaste una decena, pero no la descontaste.'], [a - b + 110, 'Desarmaste una centena y una decena, pero no las descontaste.']],
              por: pasos([[`${cif(a)[2] + 10} − ${cif(b)[2]} = ${cif(a)[2] + 10 - cif(b)[2]}`, 'Unidades, con una decena desarmada.'], [`${cif(a)[1] + 9} − ${cif(b)[1]} = ${cif(a)[1] + 9 - cif(b)[1]}`, 'Decenas, con una centena desarmada.'], [`${cif(a)[0] - 1} − ${cif(b)[0]} = ${cif(a)[0] - 1 - cif(b)[0]}`, 'Centenas.'], [`${b} + ${a - b} = ${a}`, 'Comprobamos.']])
            };
          }
        },
        {
          tipo: 'num', ini: [500, 276], rnd: () => [azar(4, 9) * 100, azar(1, 2) * 100 + azar(1, 8) * 10 + azar(1, 9)],
          make: (a, b) => ({
            q: m(`${a} − ${b}`), r: a - b,
            pistas: ['No hay decenas ni unidades sueltas. ¿Qué podés desarmar?', `${m(`${a} = ${a - 100} + 90 + 10`)}. Ahora sí alcanza en todos los lugares.`],
            err: [[a - b + 100, 'Desarmaste una centena, pero no la descontaste.'], [a - b + 10, 'Una de las diez decenas se convirtió en unidades: quedan 9.'], [a - b + 110, 'Descontá la centena y la decena que desarmaste.']],
            por: `${m(`${a} = ${a - 100} + 90 + 10`)}. Queda ${a - b}, y ${m(`${b} + ${a - b} = ${a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [400, 238], rnd: () => [azar(4, 9) * 100, azar(120, 380)],
          make: (a, b) => ({
            q: `Una sala tiene ${a} lugares y ya se ocuparon ${b}. ¿Cuántos quedan?`, r: a - b,
            pistas: ['¿Cuánto hay que sumarle a los ocupados para llegar al total?', `Podés ir por partes: de ${b} a ${Math.ceil(b / 10) * 10}, después hasta la centena y después hasta ${a}.`],
            err: [[a + b, 'Sumaste. Los lugares ocupados son parte del total.'], [a - b + 100, 'Te pasaste por una centena.'], [a - b + 10, 'Te pasaste por una decena.']],
            por: `${m(`${a} − ${b} = ${a - b}`)}, porque ${m(`${b} + ${a - b} = ${a}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 3], rnd: () => [azar(3, 9), azar(1, 8)],
          make: (c, u) => ({
            q: `¿Cuál de estas escrituras no representa ${c}0${u}?`, ok: 2,
            ops: [`${c - 1} centenas, 10 decenas y ${u} unidades`, `${c - 1} centenas, 9 decenas y ${10 + u} unidades`, `${c} centenas, 9 decenas y ${10 + u} unidades`],
            pistas: ['Calculá cuánto vale cada una.', `Por ejemplo: ${m(`${(c - 1) * 100} + 100 + ${u}`)}.`],
            err: [[0, `Vale ${m(`${(c - 1) * 100} + 100 + ${u} = ${c * 100 + u}`)}. Se desarmó una centena.`], [1, `Vale ${m(`${(c - 1) * 100} + 90 + ${10 + u} = ${c * 100 + u}`)}. Se desarmaron una centena y una decena.`]],
            por: `Vale ${m(`${c * 100} + 90 + ${10 + u} = ${c * 100 + 100 + u}`)}. Si desarmás una centena, hay que descontarla.`
          })
        },
        {
          tipo: 'txt', q: `Alguien calculó ${m('503 − 267 = 364')}. Sin rehacer la resta, mostrá que no puede ser. Después explicá qué hizo.`,
          modelo: 'Compruebo con una suma: 267 + 364 = 631, y tenía que dar 503. Dio vuelta las columnas en las que no alcanzaba: hizo 7 − 3 = 4 y 6 − 0 = 6. El resultado es 236, porque 267 + 236 = 503.',
          mirar: ['Usa una suma o una estimación para descartarlo.', 'Encuentra las columnas que se restaron al revés.', 'Llega a 236.']
        }
      ]
    },
    {
      id: 'multiplicar', t: 'Multiplicar', sec: 'Secciones 3.3 y 3.4', pag: '14 a 16', antes: ['sumar'],
      meta: 'Multiplicar por partes y usar un producto conocido para dividir.',
      esencial: [
        ['Multiplicar es reunir grupos iguales.', `${m('24 × 36')}: 24 grupos de 36, o 36 grupos de 24. Da lo mismo.`],
        ['Un producto se puede hacer por partes.', `34 veces 126 son 30 veces 126 más 4 veces 126.`],
        ['Cada cifra multiplica por lo que vale.', `En ${m('126 × 34')}, el 3 multiplica por 30.`],
        ['Cada producto trae dos divisiones.', `Si ${m('7 × 35 = 245')}, entonces ${m('245 ÷ 7 = 35')} y ${m('245 ÷ 35 = 7')}.`]
      ],
      ejemplo: {
        t: 'Calcular 126 × 34',
        pasos: [
          ['126 × 4 = 504', 'Cuatro veces 126.'],
          ['126 × 30 = 3.780', 'Treinta veces 126: por 3 y después por 10.'],
          ['504 + 3.780 = 4.284', 'Sumamos las dos partes.']
        ],
        fin: 'En la cuenta vertical aparecen los mismos números: 504 y 3.780.'
      },
      cuidado: 'Si multiplicás por 3 en lugar de por 30, te faltan muchos grupos. Por eso el segundo producto se escribe corrido un lugar.',
      videos: [['multiplicar-por-partes', 'Multiplicar por partes']],
      ej: [
        {
          tipo: 'num', ini: [58, 30], rnd: () => [azar(23, 89), azar(2, 9) * 10],
          make: (a, b) => ({
            q: m(`${a} × ${b}`), r: a * b,
            pistas: [`${b} es ${b / 10} × 10.`, `Calculá ${m(`${a} × ${b / 10}`)} y después multiplicá por 10.`],
            err: [[a * b / 10, `Multiplicaste por ${b / 10}. Falta multiplicar por 10.`], [a * b * 10, 'Agregaste un cero de más.']],
            por: `${m(`${a} × ${b / 10} = ${n(a * b / 10)}`)} y ${m(`${n(a * b / 10)} × 10 = ${n(a * b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [218, 47], rnd: () => [azar(112, 389), azar(2, 5) * 10 + azar(2, 9)],
          make: (a, b) => {
            const u = b % 10, d = b - u;
            return {
              q: m(`${a} × ${b}`), r: a * b,
              pistas: [`Separá ${b} en ${d} y ${u}.`, `Una parte es ${m(`${a} × ${u} = ${n(a * u)}`)}. La otra es ${m(`${a} × ${d}`)}.`],
              err: [[a * u + a * d / 10, `Tomaste el ${d / 10} como si valiera ${d / 10}. Vale ${d}.`], [a * d, `Falta sumar ${m(`${a} × ${u}`)}.`], [a * u, `Falta sumar ${m(`${a} × ${d}`)}.`]],
              por: pasos([[`${a} × ${u} = ${n(a * u)}`, `${u} veces ${a}.`], [`${a} × ${d} = ${n(a * d)}`, `${d} veces ${a}.`], [`${n(a * u)} + ${n(a * d)} = ${n(a * b)}`, 'Juntamos las dos partes.']])
            };
          }
        },
        {
          tipo: 'num', ini: [14, 135], rnd: () => [azar(12, 19), azar(11, 19) * 10 + 5],
          make: (a, b) => ({
            q: `Sabemos que ${a} cuadernillos de ${b} páginas tienen ${n(a * b)} páginas en total. ¿Cuántas tienen ${a + 10} cuadernillos iguales?`, r: (a + 10) * b,
            pistas: [`¿Cuántos cuadernillos hay que agregar a los ${a} que ya están contados?`, `Diez cuadernillos más son ${m(`10 × ${b}`)} páginas.`],
            err: [[a * b + 10, 'Agregaste 10 páginas. Se agregan 10 cuadernillos.'], [10 * b, `Son las páginas de los 10 que se agregan. Faltan los ${a} que ya estaban.`], [a * b * 10, `Eso es diez veces los ${a} cuadernillos.`]],
            por: `${m(`${n(a * b)} + 10 × ${b} = ${n(a * b)} + ${n(10 * b)} = ${n((a + 10) * b)}`)}. No hizo falta repetir la cuenta.`
          })
        },
        {
          tipo: 'num', ini: [9, 14], rnd: () => [azar(6, 9), azar(12, 29)],
          make: (a, b) => ({
            q: `Usá ${m(`${a} × ${b} = ${a * b}`)} para calcular ${m(`${a * b} ÷ ${b}`)} sin hacer la división.`, r: a,
            pistas: [`Preguntate: ¿qué número por ${b} da ${a * b}?`, 'Está en el producto que ya conocés.'],
            err: [[b, `${b} es el divisor. Buscamos el otro factor.`], [a * b * b, 'Multiplicaste. La división busca el factor que falta.']],
            por: `${m(`${a} × ${b} = ${a * b}`)}: en ${a * b} hay ${a} grupos de ${b}.`
          })
        },
        {
          tipo: 'txt', q: `Al calcular ${m('312 × 54')}, a alguien le dio 2.808. Explicá qué hizo y cómo sabés que tiene que dar mucho más.`,
          modelo: 'Sumó 312 × 4 = 1.248 y 312 × 5 = 1.560. El 5 vale 50, así que la segunda parte es 312 × 50 = 15.600. El resultado es 1.248 + 15.600 = 16.848. Se puede anticipar: 300 × 50 ya da 15.000.',
          mirar: ['Descubre que se multiplicó por 5 en lugar de por 50.', 'Llega a 16.848.', 'Usa una estimación para mostrar que 2.808 es muy poco.']
        }
      ]
    },
    {
      id: 'dividir', t: 'Dividir', sec: 'Secciones 3.5 y 3.6', pag: '16 a 19', antes: ['restar', 'multiplicar'],
      meta: 'Encontrar cociente y resto, comprobarlos y decidir qué hacer con lo que sobra.',
      esencial: [
        ['Dividir es buscar cuántos grupos se forman, o cuánto le toca a cada uno.', ''],
        ['Dividendo = divisor × cociente + resto.', `${m('14 = 4 × 3 + 2')}. Con esa cuenta se comprueba.`],
        ['El resto siempre es menor que el divisor.', 'Si sobrara más, se podría formar otro grupo.'],
        ['No se puede dividir por 0.', `Ningún número multiplicado por 0 da 12. En cambio, ${m('0 ÷ 3 = 0')}.`]
      ],
      fig: () => { let s = ''; for (let g = 0; g < 3; g++) { s += R(6 + g * 86, 6, 76, 30, 'cl'); for (let i = 0; i < 4; i++) s += C(18 + g * 86 + i * 17, 21, 5.5, 'n'); s += T(44 + g * 86, 53, '4'); } s += C(282, 21, 5.5, 'n') + C(300, 21, 5.5, 'n') + T(291, 53, 'resto: 2', 'f'); return svg(340, 60, s, '14 fichas: 3 grupos de 4 y sobran 2'); },
      ejemplo: {
        t: 'Dividir 157 entre 12',
        pasos: [
          ['12 × 10 = 120', 'En 157 entran 10 grupos de 12. Quedan 37.'],
          ['12 × 3 = 36', 'En 37 entran 3 grupos más. Queda 1.'],
          ['10 + 3 = 13, resto 1', 'Son 13 grupos y sobra 1.'],
          ['12 × 13 + 1 = 157', 'Comprobamos.']
        ],
        fin: 'En la cuenta escrita es lo mismo: el 1 del cociente vale 10 y "bajar el 7" es juntar las 30 que quedaron con 7.'
      },
      cuidado: 'En un problema, el cociente no siempre es la respuesta. Si 40 personas viajan en autos de 4, son 10 autos; si son 42, hacen falta 11, porque las 2 que sobran también viajan.',
      videos: [['dividir-por-cero', '¿Por qué no se puede dividir por cero?'], ['dividir-por-partes', 'Repartir 852 entre 4']],
      ej: [
        {
          tipo: 'num', ini: [12, 14, 5], rnd: () => { const d = azar(6, 15); return [d, azar(11, 29), azar(1, d - 1)]; },
          make: (d, q, r) => ({
            q: `Dividí ${m(`${n(d * q + r)} ÷ ${d}`)}.`, r: [q, r], rot: ['Cociente', 'Resto'],
            pistas: [`¿Cuánto es ${m(`${d} × 10`)}? Quitalo y mirá cuánto queda.`, `Quedan ${d * q + r - 10 * d}. ¿Cuántos grupos más de ${d} entran ahí?`],
            err: [[[q - 1, r + d], `El resto tiene que ser menor que ${d}: todavía entra otro grupo.`], [[q, 0], 'El cociente está bien. ¿Cuánto falta para llegar al dividendo?'], [[r, q], 'Están cambiados: el cociente dice cuántos grupos hay.']],
            por: `${m(`${d} × ${q} + ${r} = ${n(d * q + r)}`)}, y ${r} es menor que ${d}.`
          })
        },
        {
          tipo: 'num', ini: [8, 21, 5], rnd: () => { const d = azar(5, 12); return [d, azar(11, 25), azar(1, d - 1)]; },
          make: (d, q, r) => ({
            q: `Un taller guarda piezas en paquetes de ${d}. Hizo ${q} paquetes completos y sobraron ${r}. ¿Cuántas piezas había?`, r: d * q + r,
            pistas: ['¿Cuántas piezas hay en los paquetes completos?', 'Usá dividendo = divisor × cociente + resto.'],
            err: [[d * q, 'Faltan las piezas que sobraron.'], [d * (q + r), 'Lo que sobró son piezas sueltas, no paquetes.'], [d + q + r, 'Son paquetes iguales: hay que multiplicar.']],
            por: `${m(`${d} × ${q} + ${r} = ${n(d * q + r)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [18, 23, 11], rnd: () => { const d = azar(12, 24); return [d, azar(11, 19), azar(2, d - 2)]; },
          make: (d, q, r) => ({
            q: `Viajan ${n(d * q + r)} personas en combis de ${d} asientos. ¿Cuántas combis hacen falta para que viajen todas?`, r: q + 1,
            pistas: ['Dividí y mirá el resto. ¿Qué significa en este problema?', `Con ${q} combis llenas viajan ${n(d * q)} personas. ¿Y las demás?`],
            err: [[q, `Con ${q} combis quedan ${r} personas sin viajar.`], [r, `${r} es la cantidad de personas que no entran en las combis llenas.`]],
            por: `${m(`${n(d * q + r)} = ${d} × ${q} + ${r}`)}. Se llenan ${q} combis y hace falta una más para las ${r} que sobran.`
          })
        },
        {
          tipo: 'num', ini: [6, 308], rnd: () => { const d = azar(4, 8); return [d, azar(2, 6) * 100 + azar(3, 9)]; },
          make: (d, q) => ({
            q: `Se reparten ${n(d * q)} fichas en partes iguales entre ${d} grupos. ¿Cuántas recibe cada uno?`, r: q,
            pistas: ['Repartí primero las centenas. ¿Cuántas le tocan a cada grupo?', 'Las decenas que quedan no alcanzan para todos: en ese lugar va un 0.'],
            err: [[Math.floor(q / 100) * 10 + q % 10, 'Falta el 0 de las decenas: guarda el lugar.']],
            por: `Comprobamos: ${m(`${d} × ${q} = ${n(d * q)}`)}. El 0 indica que en las decenas no alcanzó para darle una a cada grupo.`
          })
        },
        {
          tipo: 'txt', q: `Alguien escribió ${m('173 = 12 × 13 + 17')} y dijo que el cociente es 13 y el resto, 17. La igualdad es verdadera. ¿Está terminada la división?`,
          modelo: 'No. El resto tiene que ser menor que 12. En 17 entra otro grupo de 12 y quedan 5. El cociente es 14 y el resto, 5: 12 × 14 + 5 = 173.',
          mirar: ['Compara el resto con el divisor.', 'Forma el grupo que falta.', 'Llega a cociente 14 y resto 5.']
        }
      ]
    }
  ],

  diag: [
    { t: 'valor', q: `¿Cómo se escribe ${m('3 × 10.000 + 5 × 100 + 2')}?`, ok: 2, ops: ['352', '3.502', '30.502'], err: { 0: 'Juntaste las cifras sin guardar los lugares vacíos con ceros.', 1: 'Ahí el 3 vale 3.000. Tiene que valer 30.000.' } },
    { t: 'valor', q: '¿Cuáles están ordenados de menor a mayor?', ok: 0, ops: ['987 < 7.053 < 7.305', '7.053 < 7.305 < 987', '7.305 < 7.053 < 987'], err: { 1: '987 tiene tres cifras: es menor que cualquier número de cuatro.', 2: '987 tiene tres cifras y es el menor. Además, 7.053 no tiene centenas sueltas y 7.305 tiene 3.' } },
    { t: 'sumar', q: `¿Cuánto da ${m('387 + 456')}?`, ok: 1, ops: ['743', '843', '733'], err: { 0: 'Te faltó la centena que se forma con las decenas: 8 + 5 + 1 son 14 decenas.', 2: 'Te faltaron los dos grupos que se forman: una decena y una centena.' } },
    { t: 'sumar', q: `En ${m('268 + 157')}, sumás 8 + 7 = 15 y "te llevás 1". ¿Qué es ese 1?`, ok: 0, ops: ['Diez unidades juntas: una decena', 'Una unidad que sobra', 'Una marca para no olvidarse, sin valor'], err: { 1: 'Vale diez: 15 es una decena y 5 unidades.', 2: 'Tiene valor: es una decena, y por eso se suma con las decenas.' } },
    { t: 'restar', q: `¿Cuánto da ${m('603 − 247')}?`, ok: 1, ops: ['444', '356', '466'], err: { 0: 'Restaste al revés en las columnas donde no alcanzaba: 7 − 3 y 4 − 0.', 2: 'Desarmaste una centena y una decena, pero no las descontaste.' } },
    { t: 'restar', q: `¿Con qué cuenta comprobás que ${m('500 − 168 = 332')}?`, ok: 2, ops: [m('500 + 168'), m('332 − 168'), m('168 + 332')], err: { 0: 'Esa suma da 668. Hay que sumar lo que quitaste y lo que quedó.', 1: 'Lo que quitaste y lo que quedó tienen que sumar 500.' } },
    { t: 'multiplicar', q: `Para calcular ${m('126 × 34')} por partes, ¿qué dos productos hay que sumar?`, ok: 2, ops: [m('126 × 3 y 126 × 4'), m('100 × 30 y 26 × 4'), m('126 × 30 y 126 × 4')], err: { 0: 'El 3 de 34 vale 30.', 1: 'Faltan partes: cada parte de 34 tiene que multiplicar a todo el 126.' } },
    { t: 'multiplicar', q: `Si ${m('8 × 45 = 360')}, ¿cuánto da ${m('360 ÷ 45')}?`, ok: 0, ops: ['8', '45', 'Hay que hacer la división para saberlo'], err: { 1: '45 es el divisor. El factor que falta es 8.', 2: 'El producto ya lo dice: 8 grupos de 45 son 360.' } },
    { t: 'dividir', q: `¿Cuáles son el cociente y el resto de ${m('130 ÷ 12')}?`, ok: 1, ops: ['Cociente 9 y resto 22', 'Cociente 10 y resto 10', 'Cociente 11 y resto 2'], err: { 0: 'En 22 entra otro grupo de 12. El resto tiene que ser menor que 12.', 2: `${m('12 × 11 = 132')}, y se pasa de 130.` } },
    { t: 'dividir', q: 'Para un acto hay que sentar a 100 personas en bancos de 6. ¿Cuántos bancos hacen falta?', ok: 2, ops: ['16', '4', '17'], err: { 0: 'En 16 bancos entran 96 personas. Quedan 4 paradas.', 1: '4 es el resto: las personas que quedan después de llenar 16 bancos.' } }
  ],

  examen: [
    {
      temas: ['valor'], q: ['', ['Escribí 50.608 como suma de los valores de sus cifras. ¿Qué indican los dos ceros?', 'Ordená de menor a mayor 40.806, 4.968, 40.860 y 40.086. Explicá qué lugar decide entre los dos mayores.']],
      res: [`<b>a)</b> ${m('50.608 = 50.000 + 600 + 8')}. Los ceros indican que no hay unidades de mil ni decenas sueltas, y guardan esos lugares.`, `<b>b)</b> ${m('4.968 < 40.086 < 40.806 < 40.860')}. Entre 40.806 y 40.860 deciden las decenas: 0 es menor que 6.`],
      si: 'Nombra el lugar que decide y dice qué indica cada cero.', no: 'Ordenar bien, pero escribir 50.000 + 6.000 + 8 en a: ahí el 6 cambió de lugar.'
    },
    {
      temas: ['restar'], q: [`Calculá ${m('703 − 268')} mostrando qué grupos desarmás. Comprobá el resultado con una suma.`],
      res: [pasos([['703 = 600 + 90 + 13', 'Desarmamos una centena y después una decena.'], ['13 − 8 = 5', 'Unidades.'], ['9 − 6 = 3', 'Decenas.'], ['6 − 2 = 4', 'Centenas.'], ['268 + 435 = 703', 'Comprobamos.']])],
      si: 'Se ve de dónde salen las 13 unidades y las 9 decenas, y la comprobación es una suma.', no: 'Llegar a 565: es dar vuelta las columnas en las que no alcanza.'
    },
    {
      temas: ['multiplicar', 'sumar'], q: ['Una librería recibe 124 paquetes de 36 lápices cada uno.', ['Calculá el total por partes e indicá qué cuenta cada una.', 'Después llegan 1.250 lápices sueltos. ¿Cuántos hay ahora?']],
      res: [`<b>a)</b> ${pasos([['124 × 6 = 744', '6 lápices de cada paquete.'], ['124 × 30 = 3.720', 'Los otros 30 de cada paquete.'], ['744 + 3.720 = 4.464', 'Todos los lápices.']])}`, `<b>b)</b> ${m('4.464 + 1.250 = 5.714')} lápices.`],
      si: 'Dice qué cuenta cada parte: vale separar 36 en 30 y 6, o 124 en 100, 20 y 4.', no: `Sumar ${m('744 + 372')}: el 3 de 36 vale 30.`
    },
    {
      temas: ['dividir'], q: ['Una escuela reparte 1.126 cuadernos en partes iguales entre 24 cursos.', ['Sin dividir, decidí si a cada curso le tocan más o menos de 100 cuadernos.', 'Hallá el cociente y el resto. Comprobalos.', '¿Cuántos cuadernos más harían falta para que cada curso reciba uno más?']],
      res: [`<b>a)</b> Menos: ${m('24 × 100 = 2.400')}, y hay 1.126.`, `<b>b)</b> Cociente 46 y resto 22: ${m('24 × 46 + 22 = 1.126')}, y 22 es menor que 24.`, `<b>c)</b> Faltan 2, porque ya sobran 22 y hacen falta 24.`],
      si: 'La comprobación usa divisor × cociente + resto, y mira que el resto sea menor que 24.', no: 'En c, contestar 24 sin tener en cuenta los 22 que ya sobran.'
    },
    {
      temas: ['dividir'], q: [`Alguien dice: "${m('12 ÷ 0 = 0')}, porque si no reparto nada, no queda nada". Explicá por qué no es así.`],
      res: [`Dividir es buscar un factor. Si ${m('12 ÷ 0')} diera 0, tendría que cumplirse ${m('0 × 0 = 12')}, y no se cumple. Tampoco sirve otro número, porque cualquiera multiplicado por 0 da 0. No hay cociente.`],
      si: 'Usa la multiplicación para mostrar que ningún número sirve.', no: 'Decir solo "no se puede dividir por cero, es la regla".'
    },
    {
      temas: ['sumar', 'multiplicar'], q: [`Sin hacer las cuentas completas, decidí cuál es mayor: ${m('32 × 16')} o ${m('33 × 15')}. ¿Por cuánto? Compará los dos con ${m('32 × 15')}.`],
      res: [`${m('32 × 16')} tiene 32 más que ${m('32 × 15')}. ${m('33 × 15')} tiene 15 más. Entonces ${m('32 × 16')} es mayor, por 17.`],
      si: 'Explica cuánto se agrega en cada caso.', no: 'Decir que dan lo mismo "porque tienen las mismas cifras".'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[1].resumen = {
  valor: [
    ['Cuánto vale cada cifra', 'Depende del lugar que ocupa. Cada lugar vale 10 veces el de su derecha.', 'En 4.058, el 4 vale 4.000, el 5 vale 50 y el 8 vale 8.', '', 'El 0 no suma nada, pero guarda el lugar: 458 es otro número.'],
    ['Cuál es mayor', 'El que tiene más cifras. Si tienen la misma cantidad, compará cifra por cifra desde la izquierda.', '{3.570 > 3.507}: las dos primeras cifras coinciden. En la tercera, 7 es más que 0.', '', '']
  ],
  sumar: [
    ['Juntar de a 10', 'Cuando juntás 10 de un lugar, los cambiás por 1 del lugar de la izquierda.', '{8 + 7 = 15}: son 1 decena y 5 unidades.', '', '']
  ],
  restar: [
    ['Cambiar 1 por 10', 'Si en un lugar no alcanza para restar, cambiás 1 del lugar de la izquierda por 10.', 'En {402 − 178}, a 2 unidades no les podés sacar 8. Por eso hay que desarmar el 402.', '', 'Cambia la forma de escribirlo, no la cantidad.'],
    ['Comprobar con una suma', 'Lo que sacaste más lo que quedó tiene que dar lo que había.', '{402 − 178 = 224} está bien, porque {178 + 224 = 402}.', '{a − b = c} cuando {b + c = a}', '']
  ],
  multiplicar: [
    ['Multiplicar por partes', 'Podés separar un número en partes, multiplicar cada una y sumar.', '{126 × 34 = 126 × 30 + 126 × 4}', '{a × (b + c) = a × b + a × c}', 'Hay que multiplicar todas las partes.'],
    ['De una multiplicación salen dos divisiones', 'Si dividís el resultado por uno de los números, te da el otro.', 'Como {7 × 35 = 245}, también {245 ÷ 7 = 35} y {245 ÷ 35 = 7}.', 'Si {a × b = c}, entonces {c ÷ a = b} y {c ÷ b = a}.', 'Vale si ninguno de los dos es 0.']
  ],
  dividir: [
    ['Repartir y ver cuánto sobra', 'Lo que había es lo que repartiste más lo que sobró.', '14 fichas en grupos de 4 son 3 grupos y sobran 2: {14 = 4 × 3 + 2}.', 'dividendo = divisor × cociente + resto', ''],
    ['Cuánto puede sobrar', 'Siempre menos que el divisor. Si sobra más, todavía podés armar otro grupo.', 'Al dividir por 4, puede sobrar 0, 1, 2 o 3.', 'resto < divisor', ''],
    ['El 0 en la división', 'Repartir 0 da 0. En cambio, no se puede dividir por 0.', '{0 ÷ 3 = 0}. Pero {3 ÷ 0} no tiene resultado: ningún número por 0 da 3.', '', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[1].figs = { valor: 0, restar: 0, dividir: 0 };
