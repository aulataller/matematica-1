// Capítulo 12
CAPS[12] = (() => {
const c_ = '<i>c</i>', q = a => pot(a, 2);
const TE = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
const terna = () => { const [a, b, c] = elegir(...TE), k = c > 20 ? 1 : azar(1, c > 13 ? 2 : 4); return Math.random() < .5 ? [a * k, b * k, c * k] : [b * k, a * k, c * k]; };
// Triángulo rectángulo con rótulos: cateto horizontal, vertical e hipotenusa
const tr = (a, b, t) => { const k = Math.min(190 / a, 110 / b), W = a * k, H = b * k, x0 = 170 - W / 2, y0 = H + 12; return svg(340, y0 + 26, P([[x0, y0], [x0 + W, y0], [x0 + W, 12]], 'cl') + recto(x0 + W, y0, 10, -1) + T(170, y0 + 19, t[0]) + T(x0 + W + 8, y0 - H / 2 + 4, t[1], 'izq') + T(x0 + W / 2 - 8, y0 - H / 2 - 6, t[2], 'der'), 'Triángulo rectángulo'); };
const irr = [[1, 2], [2, 2], [1, 3], [2, 3], [1, 4], [2, 4], [3, 3], [2, 5], [3, 5], [1, 5]];
return {
  num: 12, titulo: 'Pitágoras: una longitud que ninguna fracción mide', corto: 'teorema de Pitágoras',
  mapa: [['teorema'], ['hipotenusa', 'vuelta'], ['cateto', 'raiz']],
  previo: 'Este capítulo usa <a href="#2/potencias">cuadrados y raíces</a> (capítulo 2), el <a href="#11/rectangulo">área del cuadrado</a> (capítulo 11) y la <a href="#10/suma">suma de los ángulos</a> de un triángulo (capítulo 10).',
  pregunta: 'una baldosa cuadrada de lado 1 tiene una canaleta de esquina a esquina. ¿Se puede medir exactamente con una regla?',

  temas: [
    {
      id: 'teorema', t: 'Qué dice el teorema', sec: 'Sección 1', pag: '169 a 171', antes: [],
      meta: 'Reconocer catetos e hipotenusa y entender qué áreas se comparan.',
      esencial: [
        ['Un triángulo rectángulo tiene un ángulo de 90°.', ''],
        ['Los catetos forman el ángulo recto.', 'La hipotenusa está enfrente y es el lado más largo.'],
        ['El cuadrado de la hipotenusa cubre lo mismo que los cuadrados de los dos catetos juntos.', m(`${q(c_)} = ${q(A)} + ${q(B)}`)],
        ['Habla de áreas, no de longitudes.', `${m(`${c_} = ${A} + ${B}`)} es falso: el camino recto es más corto que ir por los catetos.`],
        ['Solo vale si hay un ángulo recto.', '']
      ],
      fig: () => { const k = 15, x0 = 140, y0 = 118; const a = 4 * k, b = 3 * k; return svg(340, 188, P([[x0, y0], [x0 + a, y0], [x0 + a, y0 - b]], 'b') + R(x0, y0, a, a, 'cl') + R(x0 + a, y0 - b, b, b, 'cl') + P([[x0, y0], [x0 + a, y0 - b], [x0 + a - b, y0 - b - a], [x0 - b, y0 - a]], 'g') + recto(x0 + a, y0, 8, -1) + T(x0 + a / 2, y0 + a / 2 + 5, 16, 'f') + T(x0 + a + b / 2, y0 - b / 2 + 5, 9, 'f') + T(x0 + a / 2 - b / 2, y0 - a / 2 - b / 2 + 5, 25, 'f'), 'Los cuadrados de lado 3 y 4 cubren 9 y 16; el de lado 5 cubre 25'); },
      ejemplo: {
        t: 'Los catetos miden 3 y 4. ¿Qué área tiene el cuadrado de la hipotenusa?',
        pasos: [
          [`${q(3)} = 9`, 'Cuadrado de un cateto.'],
          [`${q(4)} = 16`, 'Cuadrado del otro.'],
          ['9 + 16 = 25', 'El cuadrado de la hipotenusa cubre 25.'],
          [`5 · 5 = 25`, 'Entonces su lado, la hipotenusa, mide 5. No 7.']
        ]
      },
      cuidado: 'La hipotenusa no es "el lado inclinado". En un triángulo apoyado de otra manera puede estar horizontal. Buscá el ángulo recto: está enfrente.',
      videos: [['pitagoras', 'El teorema de Pitágoras']],
      ej: [
        {
          tipo: 'op', ini: [6, 8, 10], rnd: terna,
          make: (a, b, c) => ({
            q: `Un triángulo rectángulo tiene lados de ${a}, ${b} y ${c} cm. ¿Cuál es la hipotenusa?`, ok: 2, ops: [`${a} cm`, `${b} cm`, `${c} cm`],
            pistas: ['Está enfrente del ángulo recto.', 'Es el lado más largo.'],
            err: [[0, 'Es un cateto: hay un lado más largo.'], [1, 'Es un cateto: hay un lado más largo.']],
            por: `${c} es el mayor.`
          })
        },
        {
          tipo: 'num', ini: [36, 64], rnd: () => { const [a, b] = terna(); return [a * a, b * b]; },
          make: (a, b) => ({
            q: `Los cuadrados construidos sobre los catetos tienen ${n(a)} cm² y ${n(b)} cm² de área. ¿Qué área tiene el cuadrado construido sobre la hipotenusa?`, r: a + b, u: 'cm²',
            pistas: ['El teorema ya habla de esas áreas.', 'Alcanza con sumarlas.'],
            err: [[Math.sqrt(a + b), 'Esa es la hipotenusa. Pedimos el área de su cuadrado.'], [a * a + b * b, 'Esos números ya son los cuadrados.']],
            por: `${m(`${n(a)} + ${n(b)} = ${n(a + b)}`)} cm².`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Un triángulo tiene catetos <i>m</i> y <i>p</i>, e hipotenusa <i>t</i>. ¿Qué igualdad se cumple?', ok: 1, ops: [m(`${q('<i>m</i>')} = ${q('<i>p</i>')} + ${q('<i>t</i>')}`), m(`${q('<i>t</i>')} = ${q('<i>m</i>')} + ${q('<i>p</i>')}`), m('<i>t</i> = <i>m</i> + <i>p</i>')],
            pistas: ['¿Cuál de las tres letras nombra la hipotenusa?', 'Su cuadrado va solo de un lado.'],
            err: [[0, 'Ahí <i>m</i> hace de hipotenusa, y es un cateto.'], [2, 'Se suman las áreas de los cuadrados, no los lados.']],
            por: 'El cuadrado de la hipotenusa es la suma de los cuadrados de los catetos.'
          })
        },
        {
          tipo: 'op', ini: [4, 6, 8], rnd: () => { let a, b; do { a = azar(3, 9); b = azar(3, 9); } while (a === b); return [a, b, Math.floor(Math.sqrt(a * a + b * b)) + 1]; },
          make: (a, b, c) => ({
            q: `Un triángulo cualquiera tiene lados de ${a} cm y ${b} cm. ¿Podés usar Pitágoras para calcular el tercero?`, ok: 0, ops: ['No, falta saber si tiene un ángulo recto', `Sí: ${m(`${q(a)} + ${q(b)}`)}`, 'Sí, siempre que conozca dos lados'],
            pistas: ['¿Qué condición pide el teorema?', 'Pensá en dos varillas articuladas: si las abrís, el tercer lado cambia.'],
            err: [[1, 'Eso valdría si esos dos lados formaran un ángulo recto.'], [2, 'Con dos lados y sin saber el ángulo, el tercero puede medir muchas cosas.']],
            por: 'El teorema vale solo en triángulos rectángulos.'
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice que, si los catetos miden 6 y 8, la hipotenusa mide 14. ¿Cómo le mostrás que no puede ser, sin usar la fórmula?',
          modelo: 'Los dos catetos hacen un camino de 14 que va de una punta a la otra pasando por el ángulo recto. La hipotenusa une esas mismas puntas en línea recta, y el camino recto es más corto. Tiene que medir menos de 14.',
          mirar: ['Compara el camino recto con el quebrado.', 'Concluye que mide menos que la suma.']
        }
      ]
    },
    {
      id: 'hipotenusa', t: 'Calcular la hipotenusa', sec: 'Sección 2', pag: '171', antes: ['teorema'],
      meta: 'Sumar los cuadrados y encontrar el lado.',
      esencial: [
        ['Escribí el teorema con los datos.', m(`${q(c_)} = ${q(9)} + ${q(12)}`)],
        ['Calculá los cuadrados y sumá.', m(`${q(c_)} = 81 + 144 = 225`)],
        ['Buscá el número que multiplicado por sí mismo da eso.', `${m('15 · 15 = 225')}: mide 15.`],
        ['Controlá.', 'Tiene que ser más larga que cada cateto y más corta que los dos juntos.']
      ],
      ejemplo: {
        t: 'Un patio rectangular mide 6 m por 8 m. ¿Cuánto mide su diagonal?',
        pasos: [
          ['Catetos: 6 y 8', 'La diagonal parte el patio en dos triángulos rectángulos.'],
          [`${q(c_)} = ${q(6)} + ${q(8)}`, 'La diagonal es la hipotenusa.'],
          [`${q(c_)} = 36 + 64 = 100`, 'Sumamos los cuadrados.'],
          [`${c_} = 10`, `${m('10 · 10 = 100')}. Mide 10 m: más que 8 y menos que 14.`]
        ]
      },
      cuidado: `${m(`${q(6)} + ${q(8)}`)} no es ${m(`${q('(6 + 8)')}`)}. Primero los cuadrados, después la suma: 100, no 196.`,
      videos: [['calcular-la-hipotenusa', 'Calcular la hipotenusa']],
      ej: [
        {
          tipo: 'num', ini: [5, 12, 13], rnd: terna,
          make: (a, b, c) => ({
            q: 'Calculá la hipotenusa.' + tr(a, b, [`${a} cm`, `${b} cm`, '?']), r: c, u: 'cm',
            pistas: [m(`${q(c_)} = ${q(a)} + ${q(b)}`), `Suman ${n(c * c)}. ¿Qué número por sí mismo da eso?`],
            err: [[a + b, 'Sumaste los lados. Se suman los cuadrados.'], [c * c, 'Ese es el cuadrado de la hipotenusa. Falta encontrar el lado.'], [2 * (a + b), 'Elevar al cuadrado no es multiplicar por 2.']],
            por: `${m(`${n(a * a)} + ${n(b * b)} = ${n(c * c)}`)} y ${m(`${c} · ${c} = ${n(c * c)}`)}: mide ${c} cm.`
          })
        },
        {
          tipo: 'num', ini: [9, 40, 41], rnd: () => { const [a, b, c] = elegir(...TE); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `En un barrio de manzanas cuadradas, Lua camina ${a} cuadras hacia el este y ${b} hacia el norte. En línea recta, ¿a cuántas cuadras está del punto de partida?`, r: c,
            pistas: ['Dibujá el recorrido: los dos tramos forman un ángulo recto.', m(`${q(a)} + ${q(b)} = ${n(c * c)}`)],
            err: [[a + b, 'Eso es lo que caminó.']],
            por: `${m(`${n(a * a)} + ${n(b * b)} = ${n(c * c)}`)}, y ${m(`${c} · ${c} = ${n(c * c)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 3], rnd: () => elegir(...irr),
          make: (a, b) => { const s = a * a + b * b; return {
            q: `Los catetos miden ${a} cm y ${b} cm. ¿Cuánto mide exactamente la hipotenusa?`, ok: 2, ops: [`${a + b} cm`, `${s} cm`, `${raiz(s)} cm`],
            pistas: [`El cuadrado de la hipotenusa cubre ${s} cm².`, `Ningún entero multiplicado por sí mismo da ${s}. ¿Cómo se escribe ese número?`],
            err: [[0, 'Sumaste los catetos.'], [1, `${s} es el área del cuadrado, no su lado.`]],
            por: `${m(`${q(c_)} = ${a * a} + ${b * b} = ${s}`)}, así que ${m(`${c_} = ${raiz(s)}`)}.`
          }; }
        },
        {
          tipo: 'num', ini: [30, 40, 50], rnd: () => { const k = elegir(5, 10, 15, 20); return [3 * k, 4 * k, 5 * k]; },
          make: (a, b, c) => ({
            q: `Una pantalla mide ${b} cm de ancho y ${a} cm de alto. ¿Cuánto mide la diagonal?`, r: c, u: 'cm',
            pistas: ['El ancho y el alto son los catetos.', `${m(`${n(b * b)} + ${n(a * a)} = ${n(c * c)}`)}.`],
            err: [[a + b, 'La diagonal es más corta que ir por los dos lados.']],
            por: `${m(`${c} · ${c} = ${n(c * c)}`)}: mide ${c} cm.`
          })
        },
        {
          tipo: 'txt', q: 'Calculaste una hipotenusa con catetos de 7 y 24 y te dio 23. Sin rehacer la cuenta, ¿cómo sabés que está mal?',
          modelo: 'La hipotenusa es el lado más largo y 23 es menos que 24. Su cuadrado es el de un cateto más el del otro, así que tiene que superar a los dos. Haciendo la cuenta, 49 + 576 = 625 y mide 25.',
          mirar: ['Dice que tiene que ser mayor que 24.', 'Relaciona eso con la suma de los cuadrados.']
        }
      ]
    },
    {
      id: 'cateto', t: 'Calcular un cateto', sec: 'Sección 2', pag: '171 y 172', antes: ['hipotenusa'],
      meta: 'Plantear la ecuación cuando el dato es la hipotenusa.',
      esencial: [
        ['Fijate si te dan la hipotenusa.', 'Es la escalera, el cable tirante, la diagonal.'],
        ['El teorema se escribe igual.', m(`${q(17)} = ${q(8)} + ${q(B)}`)],
        ['Restamos el cuadrado del cateto en los dos miembros.', m(`289 − 64 = ${q(B)}`)],
        ['Buscamos el lado.', `${m(`${q(B)} = 225`)}, así que mide 15.`]
      ],
      fig: () => tr(3, 4, ['3 m', '?', '5 m']),
      ejemplo: {
        t: 'Una escalera de 5 m se apoya en una pared. Su pie está a 3 m. ¿A qué altura llega?',
        pasos: [
          ['Hipotenusa: 5', 'La escalera está enfrente del ángulo recto, entre el piso y la pared.'],
          [`25 = 9 + ${q(B)}`, 'Escribimos el teorema.'],
          [`16 = ${q(B)}`, 'Restamos 9 en los dos miembros.'],
          [`${B} = 4`, `${m('4 · 4 = 16')}. Llega a 4 m: menos que 5, como tiene que ser.`]
        ]
      },
      cuidado: 'Si sumás los cuadrados cuando el dato es la hipotenusa, te da un cateto más largo que ella. Eso no puede pasar.',
      videos: [['escalera-que-resbala', 'La escalera que resbala']],
      ej: [
        {
          tipo: 'num', ini: [8, 15, 17], rnd: terna,
          make: (a, b, c) => ({
            q: 'Calculá el lado que falta.' + tr(a, b, [`${a} cm`, '?', `${c} cm`]), r: b, u: 'cm',
            pistas: [`¿${c} es un cateto o la hipotenusa?`, m(`${n(c * c)} = ${n(a * a)} + ${q(B)}`)],
            err: [[c - a, 'Restaste los lados. Se restan los cuadrados.'], [b * b, 'Ese es el cuadrado del cateto. Falta encontrar el lado.']],
            por: `${m(`${n(c * c)} − ${n(a * a)} = ${n(b * b)}`)} y ${m(`${b} · ${b} = ${n(b * b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 12, 13], rnd: terna,
          make: (a, b, c) => ({
            q: `Un cable de ${c} m va desde la punta de un poste hasta el suelo, a ${a} m de su base. ¿Cuánto mide el poste?`, r: b, u: 'm',
            pistas: ['Dibujá el triángulo. ¿Dónde está el ángulo recto?', `El cable es la hipotenusa: ${m(`${n(c * c)} − ${n(a * a)}`)}.`],
            err: [[c - a, 'Restaste las longitudes. El teorema habla de los cuadrados.'], [c + a, 'El poste es un cateto: mide menos que el cable.']],
            por: `${m(`${n(c * c)} − ${n(a * a)} = ${n(b * b)}`)}: mide ${b} m.`
          })
        },
        {
          tipo: 'op', ini: [6, 10], rnd: () => { const [a, , c] = terna(); return [a, c]; },
          make: (a, c) => ({
            q: `Un cateto mide ${a} cm y la hipotenusa, ${c} cm. ¿Con qué cuenta empezás?`, ok: 1, ops: [m(`${q(c)} + ${q(a)}`), m(`${q(c)} − ${q(a)}`), m(`${c} − ${a}`)],
            pistas: ['¿Buscás el lado más largo o uno más corto?', `${m(`${q(c)} = ${q(a)} + ${q(B)}`)}. Dejá solo el cuadrado que buscás.`],
            err: [[0, 'Eso sirve para la hipotenusa, y ya la tenés.'], [2, 'Se restan las áreas, no los lados.']],
            por: `Restando ${m(q(a))} en los dos miembros queda el cuadrado del otro cateto.`
          })
        },
        {
          tipo: 'op', ini: [11, 10], rnd: () => { const c = azar(6, 20); return [c + azar(1, 4), c]; },
          make: (a, c) => ({
            q: `Un plano pide un triángulo rectángulo con un cateto de ${a} cm y la hipotenusa de ${c} cm. ¿Se puede construir?`, ok: 2, ops: ['Sí', 'Sí, si el otro cateto es corto', 'No'],
            pistas: ['¿Cuál tiene que ser el lado más largo?', `Compará ${a} y ${c}.`],
            err: [[0, 'La hipotenusa tiene que ser el lado más largo.'], [1, 'Aunque el otro sea muy corto, la hipotenusa siempre supera a cada cateto.']],
            por: `Un cateto no puede ser más largo que la hipotenusa.`
          })
        },
        {
          tipo: 'txt', q: 'Una rampa de 13 m sube hasta un piso que está a 5 m de altura. ¿Qué distancia ocupa sobre el suelo? Explicá cómo elegiste la hipotenusa.',
          modelo: 'El ángulo recto está entre el suelo y la altura. La rampa está enfrente: es la hipotenusa, 13 m. Entonces 169 = 25 + b², restando 25 queda 144, y b mide 12 porque 12 · 12 = 144. Ocupa 12 m.',
          mirar: ['Ubica el ángulo recto antes de calcular.', 'Llega a 12 m y controla que sea menos que 13.']
        }
      ]
    },
    {
      id: 'vuelta', t: '¿Está a escuadra?', sec: 'Sección 3', pag: '172 y 173', antes: ['teorema'],
      meta: 'Decidir si un triángulo es rectángulo conociendo solo sus lados.',
      esencial: [
        [`Si ${m(`${q(A)} + ${q(B)} = ${q(c_)}`)}, el ángulo opuesto a ${c_} es recto.`, 'Es el recíproco del teorema.'],
        ['El candidato a hipotenusa es el lado más largo.', ''],
        ['Si no son iguales, no es recto.', 'Si el lado mayor quedó corto, el ángulo está más cerrado. Si se pasó, más abierto.'],
        ['Sirve para controlar una esquina con una cinta métrica.', '']
      ],
      ejemplo: {
        t: 'Un marco mide 60 cm por 80 cm y su diagonal, 98 cm. ¿Está a escuadra?',
        pasos: [
          [`${q(60)} + ${q(80)} = 10.000`, 'Los cuadrados de los dos lados.'],
          [`${q(98)} = 9.604`, 'El cuadrado de la diagonal.'],
          ['9.604 < 10.000', 'No son iguales: la esquina no es recta.'],
          ['Más cerrada', 'Con un ángulo recto, la diagonal mediría 100 cm. Quedó más corta.']
        ]
      },
      cuidado: 'Probá siempre con el lado más largo solo de un lado del igual. Con 7, 24 y 25, comparar 7² + 25² con 24² no dice nada.',
      videos: [['a-escuadra', '¿La esquina está a escuadra?']],
      ej: [
        {
          tipo: 'op', ini: [12, 35, 37], rnd: () => { const [a, b, c] = terna(); return [a, b, c + elegir(0, 0, 1, -1)]; },
          make: (a, b, c) => { const s = a * a + b * b, z = c * c, ok = s === z ? 0 : 1; return {
            q: `Un triángulo tiene lados de ${a}, ${b} y ${c} cm. ¿Es rectángulo?`, ok, ops: ['Sí', 'No', 'Falta medir un ángulo'],
            pistas: ['Compará el cuadrado del mayor con la suma de los otros dos cuadrados.', `${m(`${n(a * a)} + ${n(b * b)} = ${n(s)}`)}.`],
            err: [ok ? [0, `${m(q(c))} es ${n(z)} y la suma da ${n(s)}.`] : [1, `${m(q(c))} es ${n(z)}, igual que la suma.`], [2, 'Con los tres lados alcanza.']],
            por: `La suma da ${n(s)} y ${m(`${q(c)} = ${n(z)}`)}: ${ok ? 'no son iguales' : 'son iguales'}.`
          }; }
        },
        {
          tipo: 'num', ini: [45, 60, 75], rnd: () => { const k = elegir(10, 15, 20, 25, 30); return [3 * k, 4 * k, 5 * k]; },
          make: (a, b, c) => ({
            q: `Un marco rectangular mide ${a} cm por ${b} cm. ¿Cuánto tiene que medir la diagonal para que esté a escuadra?`, r: c, u: 'cm',
            pistas: ['Si la esquina es recta, vale Pitágoras.', m(`${n(a * a)} + ${n(b * b)} = ${n(c * c)}`)],
            err: [[a + b, 'La diagonal es más corta que la suma de los lados.']],
            por: `${m(`${c} · ${c} = ${n(c * c)}`)}: tiene que medir ${c} cm.`
          })
        },
        {
          tipo: 'op', ini: [9, 12, 14], rnd: () => { const [a, b, c] = elegir([6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25]); return [a, b, c + elegir(-1, 1)]; },
          make: (a, b, c) => { const s = a * a + b * b, ok = c * c < s ? 0 : 2; return {
            q: `En un triángulo de lados ${a}, ${b} y ${c}, ¿cómo es el ángulo opuesto al lado mayor?`, ok, ops: ['Más cerrado que un recto', 'Recto', 'Más abierto que un recto'],
            pistas: ['¿Cuánto mediría el lado mayor si el ángulo fuera recto?', `Mediría ${Math.sqrt(s)}. Compará con ${c}.`],
            err: [[1, `Para que fuera recto, el mayor tendría que medir ${Math.sqrt(s)}.`], [2 - ok, `Mide ${c}, y con ángulo recto mediría ${Math.sqrt(s)}. Al ${ok ? 'alargarse' : 'acortarse'}, el ángulo se ${ok ? 'abre' : 'cierra'}.`]],
            por: `Con un ángulo recto mediría ${Math.sqrt(s)}. Mide ${c}, ${ok ? 'más: está más abierto' : 'menos: está más cerrado'}.`
          }; }
        },
        {
          tipo: 'txt', q: 'Un albañil marca en el piso 3 m sobre una pared y 4 m sobre la otra, y mide entre las dos marcas. ¿Cuánto tiene que dar para que la esquina sea recta? ¿Por qué?',
          modelo: 'Tiene que dar 5 m, porque 9 + 16 = 25 y 5 · 5 = 25. Por el recíproco de Pitágoras, si los tres lados cumplen esa igualdad, el ángulo opuesto al de 5 es recto. Si da más, la esquina está abierta; si da menos, cerrada.',
          mirar: ['Llega a 5 con los cuadrados.', 'Usa el recíproco: de los lados al ángulo.']
        }
      ]
    },
    {
      id: 'raiz', t: 'La diagonal que no es una fracción', sec: 'Sección 4', pag: '173 a 175', antes: ['hipotenusa'],
      meta: 'Distinguir √2 de sus aproximaciones y ubicarlo entre decimales.',
      esencial: [
        [`Con catetos de 1, la hipotenusa mide ${m(raiz(2))}.`, `Es el número positivo cuyo cuadrado es 2.`],
        ['No es una fracción ni un decimal que termine o se repita.', 'Los números así se llaman irracionales.'],
        ['Se puede encerrar.', `${m(`${q('1,4')} = 1,96`)} se queda corto y ${m(`${q('1,5')} = 2,25`)} se pasa: está entre 1,4 y 1,5.`],
        [`${m(raiz(2))} es exacto; 1,41 es una aproximación.`, `Se escribe ${m(`${raiz(2)} ≈ 1,41`)}.`],
        ['Con regla y compás se marca exacto en la recta.', 'Se construye el triángulo y se traslada la hipotenusa.']
      ],
      fig: () => { const k = 120, x0 = 70, y0 = 146, h = k * Math.SQRT2; return svg(340, 176, `<line x1="${x0 - 20}" y1="${y0}" x2="300" y2="${y0}" ${PUNTA}/>` + P([[x0, y0], [x0 + k, y0], [x0 + k, y0 - k]], 'cl') + recto(x0 + k, y0, 9, -1) + `<path class="eje" d="M${x0 + k} ${y0 - k}A${h} ${h} 0 0 1 ${x0 + h} ${y0}"/>` + C(x0 + h, y0, 4, 'n') + T(x0, y0 + 19, 0) + T(x0 + k, y0 + 19, 1) + T(x0 + h + 2, y0 + 20, '√2', 'f') + T(x0 + k + 8, y0 - k / 2, 1, 'izq') + T(x0 + k / 2 - 10, y0 - k / 2 - 6, '√2', 'der'), 'La hipotenusa del triángulo de catetos 1 se traslada a la recta con el compás'); },
      ejemplo: {
        t: `¿Entre qué centésimos está ${raiz(2)}?`,
        pasos: [
          [`${q('1,41')} = 1,9881`, 'Menos que 2: 1,41 se queda corto.'],
          [`${q('1,42')} = 2,0164`, 'Más que 2: 1,42 se pasa.'],
          [`1,41 < ${raiz(2)} < 1,42`, 'Está entre los dos.'],
          [`${q('1,415')} = 2,002225`, `Se pasa: está más cerca de 1,41.`]
        ]
      },
      cuidado: `Si la calculadora muestra 1,414213562, eso no es ${m(raiz(2))} exacto: es lo que entra en la pantalla.`,
      videos: [['raiz-de-2', 'A la caza de √2']],
      ej: [
        {
          tipo: 'num', ini: [10], rnd: () => { let k; do k = azar(3, 90); while (Number.isInteger(Math.sqrt(k))); return [k]; },
          make: k => { const e = Math.floor(Math.sqrt(k)); return {
            q: `¿Entre qué dos enteros consecutivos está ${m(raiz(k))}?`, r: [e, e + 1], rot: ['Entre', 'y'],
            pistas: [`Buscá los cuadrados más cercanos a ${k}.`, `${m(`${q(e)} = ${e * e}`)} se queda corto.`],
            err: [[[e * e, (e + 1) * (e + 1)], `Esos son los cuadrados. ${raiz(k)} está entre sus lados.`]],
            por: `${m(`${q(e)} = ${e * e}`)} y ${m(`${q(e + 1)} = ${(e + 1) * (e + 1)}`)}. ${k} está entre los dos.`
          }; }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `¿Cuál es la longitud exacta de la diagonal de un cuadrado de 1 cm de lado?`, ok: 2, ops: ['1,41 cm', '1,414213562 cm', `${raiz(2)} cm`],
            pistas: ['¿Cuál, multiplicado por sí mismo, da exactamente 2?', '1,41 · 1,41 da 1,9881.'],
            err: [[0, `${m(`${q('1,41')} = 1,9881`)}, no 2: es una aproximación.`], [1, 'Es una aproximación con más cifras. Las cifras siguen y no se repiten.']],
            por: `${m(raiz(2))} nombra exactamente el número cuyo cuadrado es 2.`
          })
        },
        {
          tipo: 'op', ini: [3, 1.7, 1.8], rnd: () => { let k; do k = azar(3, 30); while (Number.isInteger(Math.sqrt(k))); const e = Math.floor(Math.sqrt(k) * 10) / 10; return [k, +e.toFixed(1), +(e + .1).toFixed(1)]; },
          make: (k, a, b) => ({
            q: `${m(`${q(n(a))} = ${n(a * a)}`)} y ${m(`${q(n(b))} = ${n(b * b)}`)}. ¿Qué podés decir de ${m(raiz(k))}?`, ok: 1, ops: [`Es ${n(a)}`, `Está entre ${n(a)} y ${n(b)}`, `Es mayor que ${n(b)}`],
            pistas: [`Compará ${k} con los dos cuadrados.`, `${n(a * a)} es menos que ${k} y ${n(b * b)}, más.`],
            err: [[0, `El cuadrado de ${n(a)} da ${n(a * a)}, no ${k}.`], [2, `El cuadrado de ${n(b)} ya se pasa de ${k}.`]],
            por: `${m(`${n(a * a)} < ${k} < ${n(b * b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7], rnd: () => [azar(2, 60)],
          make: k => ({
            q: `¿Cuánto es ${m(`${raiz(k)} · ${raiz(k)}`)}?`, r: k,
            pistas: [`¿Qué quiere decir ${m(raiz(k))}?`, `Es el número cuyo cuadrado es ${k}.`],
            err: [[k * k, `Ese es el cuadrado de ${k}.`], [2 * k, 'Multiplicar por sí mismo no es duplicar.']],
            por: `Es exactamente ${k}, por definición. No hace falta la calculadora.`
          })
        },
        {
          tipo: 'txt', q: `Una planilla dice "diagonal exacta: 1,414 m" para una baldosa de 1 m de lado. ¿Qué le corregirías?`,
          modelo: '1,414 no es exacto: 1,414 · 1,414 da 1,999396, no 2. El valor exacto es √2 m. Se puede escribir "diagonal: √2 m, aproximadamente 1,414 m".',
          mirar: ['Comprueba que el cuadrado no da 2.', 'Escribe el valor exacto y la aproximación.']
        }
      ]
    }
  ],

  diag: [
    { t: 'teorema', q: '¿Cuál es la hipotenusa de un triángulo rectángulo?', ok: 1, ops: ['Cualquiera de los lados inclinados', 'El lado opuesto al ángulo recto', 'El lado de abajo'], err: { 0: 'Según cómo se apoye, puede estar inclinada o no. Buscá el ángulo recto.', 2: 'Depende de cómo se dibuje. Está siempre enfrente del ángulo recto.' } },
    { t: 'teorema', q: `¿En qué triángulos vale ${m(`${q(c_)} = ${q(A)} + ${q(B)}`)}?`, ok: 2, ops: ['En todos', 'En los que tienen lados enteros', 'En los que tienen un ángulo recto'], err: { 0: 'Si abrís o cerrás el ángulo, el tercer lado cambia y la igualdad deja de valer.', 1: 'Vale con cualquier medida, si hay un ángulo recto.' } },
    { t: 'hipotenusa', q: 'Los catetos miden 6 cm y 8 cm. ¿Cuánto mide la hipotenusa?', ok: 0, ops: ['10 cm', '14 cm', '100 cm'], err: { 1: 'Sumaste los lados. Se suman los cuadrados: 36 + 64.', 2: '100 es el cuadrado. El lado mide 10.' } },
    { t: 'hipotenusa', q: 'Los catetos miden 1 cm y 2 cm. ¿Cuánto mide la hipotenusa?', ok: 1, ops: ['3 cm', `${raiz(5)} cm`, '5 cm'], err: { 0: 'Sumaste los catetos.', 2: '5 es el área del cuadrado de la hipotenusa.' } },
    { t: 'cateto', q: 'La hipotenusa mide 13 cm y un cateto, 5 cm. ¿Cuánto mide el otro?', ok: 2, ops: ['8 cm', `${raiz(194)} cm`, '12 cm'], err: { 0: 'Restaste los lados. Se restan los cuadrados: 169 − 25.', 1: 'Sumaste los cuadrados. Te daría un cateto más largo que la hipotenusa.' } },
    { t: 'cateto', q: 'Una escalera se apoya en una pared. ¿Qué parte del triángulo es la escalera?', ok: 0, ops: ['La hipotenusa', 'Un cateto', 'Depende de la altura'], err: { 1: 'Los catetos son la pared y el piso, que forman el ángulo recto.', 2: 'El ángulo recto está siempre entre la pared y el piso.' } },
    { t: 'vuelta', q: '¿Cuál de estos triángulos es rectángulo?', ok: 1, ops: ['4, 5 y 6', '9, 12 y 15', '5, 6 y 11'], err: { 0: '16 + 25 = 41, y 6² es 36.', 2: '5 + 6 = 11: ni siquiera cierra.' } },
    { t: 'vuelta', q: 'Un marco de 30 cm por 40 cm tiene una diagonal de 52 cm. ¿Está a escuadra?', ok: 2, ops: ['Sí', 'Falta la otra diagonal', 'No: tendría que medir 50 cm'], err: { 0: '900 + 1.600 = 2.500, que es 50 por 50.', 1: 'Con esta alcanza: si la esquina fuera recta, mediría 50 cm.' } },
    { t: 'raiz', q: `¿Qué es ${m(raiz(2))}?`, ok: 0, ops: ['El número positivo cuyo cuadrado es 2', '1,41', 'La mitad de 2'], err: { 1: '1,41 · 1,41 da 1,9881: es una aproximación.', 2: 'La mitad de 2 es 1, y 1 · 1 no da 2.' } },
    { t: 'raiz', q: `¿Entre qué enteros está ${m(raiz(20))}?`, ok: 1, ops: ['Entre 9 y 11', 'Entre 4 y 5', 'Entre 16 y 25'], err: { 0: '10 es la mitad de 20. Buscá cuadrados cercanos: 16 y 25.', 2: 'Esos son los cuadrados. La raíz está entre sus lados.' } }
  ],

  examen: [
    {
      temas: ['teorema'], q: ['', ['Explicá con palabras qué dice el teorema de Pitágoras. Hacé un dibujo.', 'Alguien escribió c = a + b. Mostrale con un ejemplo que es falso.']],
      res: ['<b>a)</b> En un triángulo rectángulo, el cuadrado construido sobre la hipotenusa tiene la misma área que los cuadrados construidos sobre los dos catetos juntos.', `<b>b)</b> Con catetos 3 y 4, la hipotenusa mide 5, porque ${m('9 + 16 = 25')}. No mide 7.`],
      si: 'Dice que el triángulo tiene que ser rectángulo.', no: 'Escribir solo la fórmula.'
    },
    {
      temas: ['hipotenusa', 'cateto'], q: ['Dibujá cada situación, marcá el ángulo recto y resolvé.', ['Un rectángulo mide 9 cm por 12 cm. ¿Cuánto mide la diagonal?', 'Una escalera de 10 m llega a una ventana que está a 8 m de altura. ¿A qué distancia de la pared está el pie?']],
      res: [`<b>a)</b> ${m('81 + 144 = 225')} y ${m('15 · 15 = 225')}: mide 15 cm.`, `<b>b)</b> La escalera es la hipotenusa: ${m('100 − 64 = 36')}. Está a 6 m.`],
      si: 'Ubica la hipotenusa en el dibujo antes de calcular.', no: 'En b, sumar 100 y 64.'
    },
    {
      temas: ['vuelta'], q: ['Una carpintera arma una puerta de 80 cm por 192 cm. La diagonal mide 208 cm.', ['¿Está a escuadra? Justificá.', 'Otra puerta igual tiene una diagonal de 205 cm. ¿Cómo está esa esquina?']],
      res: [`<b>a)</b> Sí: ${m('6.400 + 36.864 = 43.264')} y ${m('208 · 208 = 43.264')}. Por el recíproco, el ángulo es recto.`, '<b>b)</b> No es recta. La diagonal quedó más corta que 208 cm: el ángulo está más cerrado.'],
      si: 'Compara el cuadrado del mayor con la suma de los otros dos.', no: 'Decir "a ojo está bien".'
    },
    {
      temas: ['raiz', 'hipotenusa'], q: ['Un cuadrado tiene 3 cm de lado.', ['¿Cuánto mide exactamente su diagonal?', '¿Entre qué enteros está?', 'Encontrá una aproximación con un decimal.']],
      res: [`<b>a)</b> ${m('9 + 9 = 18')}: mide ${m(raiz(18))} cm.`, `<b>b)</b> Entre 4 y 5, porque ${m(`${q(4)} = 16`)} y ${m(`${q(5)} = 25`)}.`, `<b>c)</b> ${m(`${q('4,2')} = 17,64`)} y ${m(`${q('4,3')} = 18,49`)}. Está entre 4,2 y 4,3, más cerca de 4,2: ${m(`${q('4,25')} = 18,0625`)} ya se pasa.`],
      si: 'Distingue el valor exacto de la aproximación.', no: 'En a, contestar solo 4,24.'
    },
    {
      temas: ['cateto', 'teorema'], q: ['Decidí si es posible. Justificá.', ['Un triángulo rectángulo con un cateto de 9 cm e hipotenusa de 8 cm.', 'Un triángulo rectángulo con catetos de 5 cm y 5 cm.']],
      res: ['<b>a)</b> No: la hipotenusa es el lado más largo.', `<b>b)</b> Sí: la hipotenusa mide ${m(raiz(50))} cm, porque ${m('25 + 25 = 50')}.`],
      si: 'En b da la hipotenusa.', no: 'En b, decir que no porque "no da justo".'
    },
    {
      temas: ['hipotenusa', 'vuelta'], q: ['Una plaza rectangular mide 60 m por 80 m. Hay un sendero recto de esquina a esquina.', ['¿Cuántos metros se ahorra quien va por el sendero en lugar de ir por el borde?', '¿Qué supusiste sobre las esquinas de la plaza?']],
      res: [`<b>a)</b> ${m('3.600 + 6.400 = 10.000')}: el sendero mide 100 m. Por el borde son ${m('60 + 80 = 140')} m. Se ahorra 40 m.`, '<b>b)</b> Que son rectas. Por eso se puede usar Pitágoras.'],
      si: 'Nombra la condición del ángulo recto.', no: 'Contestar 100: eso mide el sendero, no el ahorro.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[12].resumen = {
  teorema: [
    ['Teorema de Pitágoras', 'En un triángulo con un ángulo recto, el cuadrado del lado más largo cubre lo mismo que los otros dos cuadrados juntos.', 'Lados 3, 4 y 5: {9 + 16 = 25}.', '{a^2 + b^2 = c^2}', 'Vale solo si hay un ángulo recto.'],
    ['Los nombres de los lados', 'Los dos lados que forman el ángulo recto son los catetos. El que está enfrente, el más largo, es la hipotenusa.', 'En 3, 4 y 5: los catetos son 3 y 4, y la hipotenusa es 5.', '{a} y {b} son los catetos y {c}, la hipotenusa.', ''],
    ['Se suman los cuadrados, no los lados', '3 más 4 no da 5. Lo que se suma son las áreas.', '{3 + 4 = 7}, pero la hipotenusa mide 5.', '{c} es siempre menor que {a + b}.', '']
  ],
  hipotenusa: [
    ['Buscar el lado más largo', 'Elevá los dos catetos al cuadrado, sumá y sacá la raíz.', 'Catetos 9 y 12:<br>{81 + 144 = 225}<br>{√(225) = 15}', '{c = √(a^2 + b^2)}', 'No te olvides de la raíz: 225 es un área, no un largo.'],
    ['¿Tiene sentido?', 'Tiene que dar más que cada cateto y menos que los dos juntos.', 'Con 9 y 12, tiene que dar entre 12 y 21. Dio 15: puede ser.', '', '']
  ],
  cateto: [
    ['Buscar un cateto', 'Elevá la hipotenusa y el otro cateto al cuadrado, restá y sacá la raíz.', 'Hipotenusa 5 m y un cateto de 3 m:<br>{25 − 9 = 16}<br>{√(16) = 4}, o sea 4 m.', '{a = √(c^2 − b^2)}', 'Antes de empezar, fijate cuál es el lado más largo. Si es el que buscás, se suma. Si no, se resta.']
  ],
  vuelta: [
    ['Saber si un ángulo es recto', 'Medí los tres lados. Si los cuadrados de los dos más cortos suman justo el cuadrado del más largo, el ángulo es recto.', '6, 8 y 10: {36 + 64 = 100} y {10^2 = 100}. Es recto.', 'Si {a^2 + b^2 = c^2}, el ángulo opuesto a {c} es recto.', ''],
    ['Si no da igual', 'Si el cuadrado del más largo se pasa, el ángulo es más abierto que un recto. Si no llega, es más cerrado.', '6, 8 y 11: {11^2 = 121} y se pasa de 100. Es obtuso.', '{c^2 > a^2 + b^2}: obtuso<br>{c^2 < a^2 + b^2}: agudo', '']
  ],
  raiz: [
    ['Qué es raíz de 2', 'Es lo que mide la diagonal de un cuadrado de lado 1. Multiplicada por sí misma, da 2.', '{√(1^2 + 1^2) = √(2)}', '{√(2) · √(2) = 2}', ''],
    ['No se puede escribir como fracción', 'Sus decimales siguen para siempre y no se repiten. Por eso se llama número irracional.', '{√(2) = 1,41421…}', '', ''],
    ['Valor exacto y aproximado', '{√(2)} es exacto. 1,41 está cerca, pero no es lo mismo.', '{1,41 · 1,41 = 1,9881}: no llega a 2.', '{√(2) ≈ 1,41}', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[12].figs = { teorema: 0, cateto: 0, raiz: 0 };
