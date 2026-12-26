// Capítulo 8
CAPS[8] = (() => {
const Y = '<i>y</i>', f = '<i>f</i>', K = '<i>k</i>';
const s = v => n(v).replace('-', '−');
const par = (a, b) => `(${s(a)}; ${s(b)})`;
// Plano con los cuatro cuadrantes, de −h a h
const cuatro = (h, puntos, guias = []) => {
  const u = 130 / h, X = v => 170 + v * u, Yy = v => 140 - v * u; let z = '';
  for (let v = -h; v <= h; v++) if (v) z += L(X(v), 10, X(v), 270, 'cua') + L(40, Yy(v), 300, Yy(v), 'cua') + (h < 6 || v % 2 === 0 ? T(X(v), 155, s(v)) + T(163, Yy(v) + 4, s(v), 'der') : '');
  z += `<line x1="34" y1="140" x2="314" y2="140" ${PUNTA}/><line x1="170" y1="276" x2="170" y2="4" ${PUNTA}/>` + T(320, 136, 'x', 'f') + T(182, 12, 'y', 'f');
  guias.forEach(([a, b]) => z += `<path class="eje" d="M${X(a)} 140V${Yy(b)}H170"/>`);
  puntos.forEach(([a, b, t]) => z += C(X(a), Yy(b), 4.4, 'n') + T(X(a) + 9, Yy(b) - 8, t, 'f izq'));
  return svg(340, 280, z, 'Puntos en un plano con ejes de ' + -h + ' a ' + h);
};
// Plano de calles: 8 por 6 cuadras, cuatro columnas de casilleros (A a D) y tres filas (1 a 3, desde arriba). lug: [x, y, nombre, dx, dy]; ruta: esquinas
const calles = (lug, ruta = [], marca = '') => {
  const u = 32, X = v => 44 + v * u, Yy = v => 218 - v * u; let z = '';
  if (marca) z += R(X('ABCD'.indexOf(marca[0]) * 2), Yy(6 - (marca[1] - 1) * 2), 2 * u, 2 * u, 'g');
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) z += R(X(i) + 4, Yy(j + 1) + 4, u - 8, u - 8, 'cl');
  for (let i = 0; i <= 4; i++) z += L(X(2 * i), Yy(6), X(2 * i), Yy(0), 'eje') + (i < 4 ? T(X(2 * i + 1), 18, 'ABCD'[i], 'f') : '');
  for (let j = 0; j <= 3; j++) z += L(X(0), Yy(2 * j), X(8), Yy(2 * j), 'eje') + (j < 3 ? T(22, Yy(5 - 2 * j) + 5, j + 1, 'f') : '');
  if (ruta.length) z += `<polyline class="nada gr" style="stroke-width:5" points="${ruta.map(([a, b]) => X(a) + ',' + Yy(b)).join(' ')}"/>`;
  lug.forEach(([a, b, t, dx = 8, dy = -7]) => z += C(X(a), Yy(b), 4.6, 'n') + `<text x="${X(a) + dx}" y="${Yy(b) + dy}" class="f ${dx < 0 ? 'der' : 'izq'}" style="paint-order:stroke;stroke:#fff;stroke-width:5px">${t}</text>`);
  return svg(340, 236, z, 'Plano de calles con casilleros A1 a D3' + (lug.length ? ': ' + lug.map(l => l[2]).join(', ') : ''));
};
// El casillero de una esquina que no cae en un borde
const casi = (a, b) => 'ABCD'[(a - 1) / 2] + (3 - (b - 1) / 2);
return {
  num: 8, titulo: 'Gráficos y variables: coordenadas y funciones', corto: 'gráficos y funciones',
  mapa: [['puntos', 'planos'], ['funcion', 'proceso'], ['recta', 'escala']],
  previo: 'Este capítulo usa los <a href="#4/ordenar">números enteros</a> en la recta (capítulo 4) y la <a href="#7/reconocer">proporcionalidad</a> (capítulo 7).',
  pregunta: '¿qué podés asegurar mirando un gráfico y qué es solo una suposición?',

  temas: [
    {
      id: 'puntos', t: 'Ubicar puntos en el plano', sec: 'Sección 1', pag: '121 a 123', antes: [],
      neg: true,
      meta: 'Leer y escribir coordenadas, y leer ejes con unidades.',
      esencial: [
        ['Un punto se nombra con dos números: (x; y).'.replace('x', x).replace('y)', Y + ')'), 'Primero la abscisa, después la ordenada.'],
        ['La abscisa dice cuánto se corre a la derecha.', 'Si es negativa, se corre a la izquierda.'],
        ['La ordenada dice cuánto sube.', 'Si es negativa, baja.'],
        ['El orden importa.', `${par(1, 3)} y ${par(3, 1)} son puntos distintos.`],
        ['Si un punto está sobre un eje, una coordenada es 0.', `${par(5, 0)} está en el eje ${x}; ${par(0, 2)}, en el eje ${Y}.`],
        ['En un eje, aumentos iguales ocupan distancias iguales.', '']
      ],
      fig: () => cuatro(5, [[4, 3, 'P'], [-2, 3, 'R'], [2, -1, 'S']], [[4, 3]]),
      ejemplo: {
        t: 'Ubicar el punto (−3; 2)',
        pasos: [
          ['Desde el origen', 'Empezamos donde se cruzan los ejes.'],
          ['3 a la izquierda', 'La abscisa es −3.'],
          ['2 hacia arriba', 'La ordenada es 2.'],
          ['(−3; 2)', 'Ahí va el punto. Queda a 3 del eje vertical y a 2 del horizontal.']
        ]
      },
      cuidado: `La distancia al eje ${Y} la da la abscisa, no la ordenada. ${par(4, 3)} está a 4 del eje ${Y} y a 3 del eje ${x}.`,
      videos: [['orden-de-las-coordenadas', 'El orden importa']],
      ej: [
        {
          tipo: 'op', ini: [3, 2], rnd: () => { let a, b; do { a = azar(-4, 4); b = azar(-4, 4); } while (!a || !b || a === b || a === -b); return [a, b]; },
          make: (a, b) => ({
            q: '¿Cuáles son las coordenadas del punto P?' + cuatro(5, [[a, b, 'P']]), ok: 1, ops: [par(b, a), par(a, b), par(-a, b)],
            pistas: ['Primero mirá cuánto se corrió hacia un costado.', `Se corrió ${Math.abs(a)} a la ${a > 0 ? 'derecha' : 'izquierda'}. ¿Y después?`],
            err: [[0, 'Están al revés: primero va el corrimiento horizontal.'], [2, `P está a la ${a > 0 ? 'derecha' : 'izquierda'} del eje vertical: la abscisa es ${a > 0 ? 'positiva' : 'negativa'}.`]],
            por: `Se corre ${Math.abs(a)} a la ${a > 0 ? 'derecha' : 'izquierda'} y ${b > 0 ? 'sube' : 'baja'} ${Math.abs(b)}: ${par(a, b)}.`
          })
        },
        {
          tipo: 'op', ini: [4], rnd: () => [azar(2, 9) * elegir(1, -1)],
          make: a => ({
            q: `¿Cuál de estos puntos está sobre el eje ${Y}?`, ok: 2, ops: [par(a, 0), par(a, a), par(0, a)],
            pistas: [`Un punto del eje ${Y} no se corrió ni a la derecha ni a la izquierda.`, '¿Qué coordenada tiene que ser 0?'],
            err: [[0, `Se corrió ${Math.abs(a)} hacia un costado y no subió ni bajó: está en el eje ${x}.`], [1, 'Se corrió hacia un costado: no está sobre ningún eje.']],
            por: `Su abscisa es 0: está sobre el eje ${Y}.`
          })
        },
        {
          tipo: 'num', ini: [-2, 1, 3, 5], rnd: () => { const a = azar(-4, 2), b = azar(-3, 2); return [a, b, a + azar(2, 6), b + azar(2, 5)]; },
          make: (a, b, c, d) => ({
            q: `Tres vértices de un rectángulo son ${par(a, b)}, ${par(c, b)} y ${par(c, d)}. ¿Cuáles son las coordenadas del cuarto?`, r: [a, d], rot: ['Abscisa', 'Ordenada'],
            pistas: ['Dibujalo en una hoja cuadriculada.', `Está justo arriba de ${par(a, b)} y a la misma altura que ${par(c, d)}.`],
            err: [[[d, a], 'Están al revés: primero va la abscisa.'], [[c, d], 'Ese vértice ya está.']],
            por: `Comparte la abscisa con ${par(a, b)} y la ordenada con ${par(c, d)}: es ${par(a, d)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 3], rnd: () => [elegir(5, 10, 20, 50), azar(2, 7)],
          make: (e, k) => ({
            q: `En un eje, cada marca vale ${e} litros más que la anterior y la primera marca es el 0. ¿Cuántos litros indica un punto que está justo en el medio entre la marca ${k}.ª y la ${k + 1}.ª después del 0?`, r: e * k + e / 2, u: 'L',
            pistas: [`¿Cuánto vale la marca ${k}.ª después del 0?`, `Vale ${e * k}. Falta sumar medio espacio.`],
            err: [[k + 0.5, `Contaste marcas. Cada marca vale ${e} L.`], [e * k, `Esa es la marca ${k}.ª. El punto está medio espacio más arriba.`], [e * k + 1, `Medio espacio vale ${n(e / 2)} L, no 1.`]].filter(z => z[0] !== e * k + e / 2),
            por: `${m(`${k} · ${e} + ${n(e / 2)} = ${n(e * k + e / 2)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Un compañero dice que ${par(2, 5)} y ${par(5, 2)} son el mismo punto "porque tienen los mismos números". Convencelo de que no, usando la distancia a un eje.`,
          modelo: 'El primero se corre 2 a la derecha: está a 2 del eje y. El segundo se corre 5: está a 5 del eje y. Un mismo punto no puede estar a dos distancias distintas del mismo eje. Son puntos distintos.',
          mirar: ['Compara la distancia de los dos a un mismo eje.', 'No alcanza con decir "porque el orden importa".']
        }
      ]
    },
    {
      id: 'funcion', t: 'Dominio, modelo y función', sec: 'Sección 2', pag: '124 a 126', antes: ['puntos'],
      meta: 'Separar lo que se midió de lo que se supone, y reconocer una función.',
      esencial: [
        ['El registro son los datos que se midieron.', 'En el gráfico, los puntos.'],
        ['El dominio son todas las entradas que admite la situación.', 'Podés pedir 2 o 3 empanadas, pero no 2,5. Un tiempo sí puede ser 2,5 minutos.'],
        ['El modelo es una regla con su dominio.', 'Unir los puntos con una línea es suponer una regla: nadie midió ahí.'],
        ['Es una función si a cada entrada le corresponde una sola salida.', `La escribimos ${m(`${Y} = ${f}(${x})`)}.`],
        ['En el gráfico, dos puntos en la misma vertical dicen que no es función.', '']
      ],
      ejemplo: {
        t: 'Un sensor marcó 2 a los 0 min y 10 a los 4 min. Si aumenta siempre lo mismo, ¿cuánto marcaba a los 3 min?',
        pasos: [
          [`${fr('10 − 2', '4 − 0')} = 2`, 'Aumenta 2 por minuto. Es una suposición, y la decimos.'],
          ['2 + 3 · 2 = 8', 'Lo que marcaba al inicio más tres aumentos.'],
          ['8', 'Es un valor calculado con el modelo, no una medición.']
        ]
      },
      cuidado: 'Que a dos entradas distintas les corresponda la misma salida no impide que sea función. Lo que no puede pasar es que una entrada tenga dos salidas.',
      videos: [['una-sola-salida', 'Una entrada, una sola salida']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿En cuál de estas situaciones tiene sentido preguntar por la entrada 2,5?', ok: 1, ops: ['Entradas de cine que se compran', 'Minutos desde que se abrió la canilla', 'Número de camiseta de un equipo'],
            pistas: ['¿Existe un valor entre 2 y 3 en cada caso?', '¿Se puede comprar media entrada?'],
            err: [[0, 'Las entradas se compran enteras: 2 o 3.'], [2, 'Los números de camiseta son enteros.']],
            por: 'El tiempo pasa por todos los valores: 2,5 minutos es un instante, aunque nadie haya medido ahí.'
          })
        },
        {
          tipo: 'num', ini: [6, 3, 5, 2], rnd: () => { const k = azar(1, 6), t = azar(4, 8); return [azar(1, 12), k, t, azar(1, t - 1)]; },
          make: (b, k, t, q) => ({
            q: `Un termómetro marcó ${b} °C al empezar y ${b + k * t} °C a los ${t} minutos. Si la temperatura aumenta siempre lo mismo por minuto, ¿cuánto marcaba a los ${q} min?`, r: b + k * q, u: '°C',
            pistas: [`¿Cuánto aumentó en total? ¿Y en cada minuto?`, `Aumentó ${k * t} grados en ${t} minutos: ${k} por minuto.`],
            err: [[k * q, `Eso es lo que aumentó. Falta lo que marcaba al empezar.`], [b + k * t - k, q === t - 1 ? '' : `Eso es un minuto antes del último registro.`]].filter(z => z[1]),
            por: `${m(`${b} + ${q} · ${k} = ${b + k * q}`)}. Es un valor calculado con el modelo.`
          })
        },
        {
          tipo: 'op', ini: [2, 5, 8], rnd: () => { const a = azar(1, 5); return [a, azar(2, 9), azar(10, 19)]; },
          make: (a, u, v) => ({
            q: '¿Cuál de estos registros no puede ser una función?', ok: 2, ops: [`${par(a, u)}, ${par(a + 1, u)}, ${par(a + 2, u)}`, `${par(a, u)}, ${par(a + 1, v)}, ${par(a + 2, u)}`, `${par(a, u)}, ${par(a, v)}, ${par(a + 1, u)}`],
            pistas: ['Buscá una entrada repetida.', 'Una misma entrada, ¿tiene dos salidas?'],
            err: [[0, 'Entradas distintas pueden tener la misma salida.'], [1, 'Cada entrada tiene una sola salida, aunque dos salidas se repitan.']],
            por: `A la entrada ${a} le corresponden dos salidas: ${u} y ${v}.`
          })
        },
        {
          tipo: 'num', ini: [3, 5, 6], rnd: () => [azar(2, 9), azar(1, 12), azar(2, 9)],
          make: (a, b, c) => ({
            q: `Si ${m(`${f}(${x}) = ${a}${x} + ${b}`)}, ¿cuánto vale ${m(`${f}(${c})`)}?`, r: a * c + b,
            pistas: [`${f}(${c}) es la salida cuando la entrada es ${c}.`, `Reemplazá ${x} por ${c}.`],
            err: [[+`${a}${c}` + b, `${a}${x} es ${a} por ${x}: ${m(`${a} · ${c}`)}, no las cifras una al lado de la otra.`], [(a + b) * c, `Solo ${a} multiplica a la entrada.`], [a * c, `Falta sumar ${b}.`]],
            por: `${m(`${a} · ${c} + ${b} = ${a * c + b}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Un curso anotó la edad y el talle de zapatillas de cada estudiante. ¿El talle es una función de la edad? ¿Y si la entrada es el número de lista?',
          modelo: 'En general no: dos estudiantes de 13 años pueden calzar 37 y 40. La entrada 13 tendría dos salidas. Con el número de lista sí, porque cada número corresponde a una sola persona, que tiene un solo talle.',
          mirar: ['Da un ejemplo de una edad con dos talles.', 'Explica por qué el número de lista no se repite.']
        }
      ]
    },
    {
      id: 'proceso', t: 'Lectura e interpretación de gráficos', sec: 'Sección 4', pag: '128 y 129', antes: ['puntos'],
      meta: 'Leer tramos, máximos y mínimos, y contar qué pasó.',
      esencial: [
        ['Creciente: al avanzar, el valor siempre aumenta.', 'Decreciente: siempre disminuye. Constante: no cambia.'],
        ['El máximo es el mayor valor que se alcanza; el mínimo, el menor.', 'Se leen en el eje vertical.'],
        ['El momento en que ocurren se lee en el eje horizontal.', 'Pueden alcanzarse en más de un instante.'],
        ['Con dos registros no se sabe qué pasó en el medio.', 'Un tanque con 12 L y después con 24 L pudo vaciarse y volver a llenarse.']
      ],
      fig: () => plano({ ex: [6, 1, 'tiempo (min)'], ey: [10, 2, 'volumen (L)'], alto: 150, trazos: [[[[0, 2], [2, 8], [4, 8], [6, 2]]]], puntos: [[0, 2, ''], [2, 8, ''], [4, 8, ''], [6, 2, '']], rot: 'El volumen sube de 2 a 8 litros hasta los 2 minutos, se mantiene hasta los 4 y baja a 2 a los 6' }),
      ejemplo: {
        t: '¿Qué cuenta el gráfico de arriba?',
        pasos: [
          ['De 0 a 2 min', 'Crece: pasa de 2 L a 8 L.'],
          ['De 2 a 4 min', 'Es constante: hay 8 L todo el tiempo. No quiere decir que esté vacío.'],
          ['De 4 a 6 min', 'Decrece: vuelve a 2 L.'],
          ['Máximo: 8 L', 'Se alcanza en todos los instantes de 2 a 4 min.'],
          ['Mínimo: 2 L', 'Se alcanza a los 0 y a los 6 min.']
        ]
      },
      cuidado: 'El gráfico no es un dibujo del camino. Si muestra la distancia a tu casa, un tramo horizontal no es una calle llana: es que la distancia no cambia.',
      videos: [['leer-un-proceso', 'Leer un proceso en un gráfico']],
      ej: [
        {
          tipo: 'num', ini: [2, 10, 3], rnd: () => { const t = azar(1, 2), u = t + azar(1, 2); return [t, 2 * azar(3, 5), u]; },
          make: (t, M, u) => ({
            q: 'El gráfico muestra el agua de un balde. ¿Durante cuántos minutos el volumen no cambió?' + plano({ ex: [6, 1, 'tiempo (min)'], ey: [12, 2, 'volumen (L)'], alto: 130, trazos: [[[[0, 0], [t, M], [u, M], [6, 2]]]] }), r: u - t, u: 'min',
            pistas: ['Buscá el tramo horizontal.', `Va del minuto ${t} al minuto ${u}.`],
            err: [[u, `Ese es el momento en que empieza a bajar. ¿Desde cuándo estaba quieto?`], [M, 'Esos son los litros que había. Los minutos se leen en el eje horizontal.']].filter(z => z[0] !== u - t),
            por: `Del minuto ${t} al ${u}: ${m(`${u} − ${t} = ${u - t}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 9, 2], rnd: () => [azar(2, 5), azar(7, 11), azar(1, 6)],
          make: (t, M, b) => ({
            q: 'El gráfico muestra la temperatura de una heladera. ¿Cuál fue la máxima y a qué hora ocurrió?' + plano({ ex: [6, 1, 'hora'], ey: [12, 2, 'temperatura (°C)'], alto: 130, trazos: [[[[0, b], [t, M], [6, b]]]], guias: [[t, M]], puntos: [[t, M, n(M) + ' °C']] }), r: [M, t], rot: ['Máxima (°C)', 'Hora'],
            pistas: ['Buscá el punto más alto.', 'La temperatura se lee en el eje vertical y la hora, en el horizontal.'],
            err: [[[t, M], 'Están al revés: la temperatura se lee en el eje vertical.']],
            por: `El punto más alto es ${par(t, M)}: ${M} °C a la hora ${t}.`
          })
        },
        {
          tipo: 'op', ini: [12, 24], rnd: () => { const a = azar(5, 15); return [a, a + azar(5, 15)]; },
          make: (a, b) => ({
            q: `Un tanque tenía ${a} L a las 8 y ${b} L a las 10. ¿Qué podés asegurar?`, ok: 0, ops: [`A las 10 había ${b - a} L más que a las 8`, 'El volumen aumentó todo el tiempo', `A las 9 había más de ${a} L`],
            pistas: ['Solo hay dos mediciones.', '¿Pudo pasar otra cosa en el medio?'],
            err: [[1, 'Pudo bajar un rato y después subir. Nadie midió en el medio.'], [2, 'A las 9 pudo estar vacío. No hay ningún registro a esa hora.']],
            por: 'Los registros dicen qué pasó al principio y al final. El recorrido no se conoce.'
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Camila salió de su casa, llegó al kiosco, se quedó un rato y volvió. ¿Cómo es el gráfico de su distancia a la casa?', ok: 2, ops: ['Crece todo el tiempo', 'Crece, baja a 0 y vuelve a crecer', 'Crece, se mantiene y decrece hasta 0'],
            pistas: ['Mientras está en el kiosco, ¿cambia la distancia a su casa?', 'Cuando vuelve, ¿la distancia aumenta o disminuye?'],
            err: [[0, 'Al volver, la distancia a la casa disminuye.'], [1, 'En el kiosco la distancia no es 0: es la que hay hasta su casa.']],
            por: 'Se aleja, se queda a la misma distancia y se acerca hasta llegar.'
          })
        },
        {
          tipo: 'txt', q: 'Dibujá en tu hoja el gráfico de la altura del agua de una bañera: se llena en 5 minutos, queda quieta 10 y se vacía en 3. Escribí qué mostraría cada tramo.',
          modelo: 'En el eje horizontal va el tiempo en minutos; en el vertical, la altura en centímetros. De 0 a 5 sube desde 0. De 5 a 15 es horizontal, a la altura máxima. De 15 a 18 baja hasta 0. El último tramo es más inclinado que el primero porque se vacía en menos tiempo.',
          mirar: ['Los dos ejes tienen nombre y unidad.', 'El tramo quieto es horizontal y no está en 0.', 'Los tramos miden 5, 10 y 3 minutos en el eje.']
        }
      ]
    },
    {
      id: 'recta', t: 'La recta de la proporcionalidad', sec: 'Sección 3', pag: '127 y 128', antes: ['funcion'],
      meta: 'Explicar por qué el gráfico de una proporcionalidad es una recta que pasa por el origen.',
      esencial: [
        [`En ${m(`${Y} = ${K}${x}`)}, avanzar 1 sube siempre ${K}.`, 'Cada escalón es una copia del anterior, corrida.'],
        ['Como los escalones son iguales, la inclinación no cambia.', 'Los puntos quedan en una recta.'],
        ['Pasa por el origen.', `Con ${m(`${x} = 0`)}, la salida es 0.`],
        ['Un punto alcanza para conocerla.', `Si pasa por ${par(4, 6)}, la constante es ${m(`${fr(6, 4)} = 1,5`)}.`],
        ['Si el dominio son enteros, se dibujan solo los puntos.', '']
      ],
      fig: () => plano({ ex: [5, 1, 'x'], ey: [8, 1, 'y'], alto: 170, trazos: [[[[0, 0], [5, 7.5]]], [[[0, 0], [1, 0], [1, 1.5], [2, 1.5], [2, 3], [3, 3], [3, 4.5], [4, 4.5], [4, 6]], '']], puntos: [[1, 1.5, ''], [2, 3, ''], [3, 4.5, ''], [4, 6, '']], rot: 'Recta por el origen con escalones de avance 1 y subida 1,5' }),
      ejemplo: {
        t: `¿(6; 15) está en la recta de la proporcionalidad que pasa por (2; 5)?`,
        pasos: [
          [`${fr(5, 2)} = 2,5`, 'La constante, con el primer punto.'],
          ['2,5 · 6 = 15', 'La salida que corresponde a 6.'],
          ['(6; 15)', 'Coincide: está en la recta.']
        ]
      },
      cuidado: `Una recta que no pasa por el origen no es una proporcionalidad. Si con 0 horas ya se pagan $4.000, el doble de horas no cuesta el doble.`,
      videos: [['escalones-y-recta', 'Escalones que forman una recta']],
      ej: [
        {
          tipo: 'num', ini: [4, 6, 10], rnd: () => { const k = elegir(0.5, 1.5, 2, 2.5, 3), a = 2 * azar(1, 4); let b; do b = 2 * azar(1, 7); while (a === b); return [a, a * k, b]; },
          make: (a, c, b) => ({
            q: `El gráfico de una proporcionalidad pasa por ${par(a, c)}. ¿Qué ordenada tiene el punto de abscisa ${b}?`, r: b * c / a,
            pistas: ['Con el punto conocido, calculá la constante.', `${m(`${K} = ${fr(c, a)} = ${n(c / a)}`)}.`],
            err: [[b + c - a, `Sumaste. Cada unidad de avance sube ${n(c / a)}, no 1.`], [c + b, 'La salida es la entrada por la constante.']].filter(z => z[0] !== b * c / a),
            por: `${m(`${n(c / a)} · ${b} = ${n(b * c / a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2.5, 3], rnd: () => [elegir(0.5, 1.5, 2, 2.5, 3.5, 4), azar(2, 6)],
          make: (k, h) => ({
            q: `En ${m(`${Y} = ${n(k)}${x}`)}, ¿cuánto sube la salida cuando ${x} avanza ${h}?`, r: k * h,
            pistas: [`¿Cuánto sube si avanza 1?`, `Son ${h} escalones de ${n(k)}.`],
            err: [[k, 'Eso sube al avanzar 1.'], [k + h, 'Sumaste. Son varios escalones iguales.']].filter(z => z[0] !== k * h),
            por: `${m(`${h} · ${n(k)} = ${n(k * h)}`)}. Da lo mismo desde qué punto empieces.`
          })
        },
        {
          tipo: 'op', ini: [3, 2], rnd: () => { const k = azar(2, 5); return [k, azar(1, 4)]; },
          make: (k, b) => ({
            q: '¿Cuál de estos registros puede ser una proporcionalidad?', ok: 0, ops: [`${par(1, k)}, ${par(2, 2 * k)}, ${par(4, 4 * k)}`, `${par(1, k + b)}, ${par(2, 2 * k + b)}, ${par(4, 4 * k + b)}`, `${par(1, k)}, ${par(2, 2 * k)}, ${par(4, 3 * k)}`],
            pistas: ['Dividí la ordenada por la abscisa en cada punto.', 'El cociente tiene que ser siempre el mismo.'],
            err: [[1, `Los tres están en una recta, pero no pasa por el origen: con 0 daría ${b}.`], [2, `Al último le correspondería ${4 * k}.`]],
            por: `El cociente es siempre ${k}: están en una recta que pasa por el origen.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Cada lápiz cuesta $800. ¿Cómo es el gráfico del importe según la cantidad de lápices?', ok: 1, ops: ['Una línea continua desde el origen', 'Puntos sueltos, alineados con el origen', 'Puntos sueltos que no están alineados'],
            pistas: ['¿Se pueden comprar 2,5 lápices?', '¿Cuánto sube cada vez que se agrega un lápiz?'],
            err: [[0, 'Unirlos diría que se puede comprar cualquier fracción de lápiz.'], [2, 'Cada lápiz sube lo mismo, $800: quedan alineados.']],
            por: 'Es una proporcionalidad y su dominio son los enteros.'
          })
        },
        {
          tipo: 'txt', q: `Explicá con los escalones por qué los puntos de ${m(`${Y} = 3${x}`)} no pueden formar una curva.`,
          modelo: 'Cada vez que x avanza 1, la salida sube 3, siempre. Todos los escalones son iguales, así que la inclinación no cambia en ningún tramo. Si fuera una curva, en alguna parte subiría más y en otra menos.',
          mirar: ['Dice que cada avance de 1 sube siempre 3.', 'Relaciona escalones iguales con una misma inclinación.']
        }
      ]
    },
    {
      id: 'escala', t: 'Cuando la escala engaña', sec: 'Sección 5', pag: '130 y 131', antes: ['proceso'],
      meta: 'Leer los números de los ejes antes de creerle al dibujo.',
      esencial: [
        ['Los mismos datos pueden parecer un gran cambio o casi nada.', 'Depende de la escala del eje.'],
        ['Mirá si el eje empieza en 0.', 'Un eje recortado agranda las diferencias. Vale usarlo, pero hay que avisarlo.'],
        ['Mirá si las marcas son parejas.', 'Entre 8 h y 9 h tiene que haber la mitad de espacio que entre 10 h y 12 h.'],
        ['Para comparar, usá los números y no la inclinación.', 'Y decí si comparás la diferencia o el porcentaje.']
      ],
      fig: () => { const d = [['1', 50], ['2', 52], ['3', 54], ['4', 56]]; return columnas(d, { max: 60, paso: 20, titulo: 'Ventas por semana, desde 0', alto: 90 }) + columnas(d, { max: 58, paso: 2, desde: 48, titulo: 'Las mismas ventas, desde 48', alto: 90 }); },
      ejemplo: {
        t: 'Un negocio pasó de vender 50 a 56 unidades y otro, de 200 a 212. ¿Cuál creció más?',
        pasos: [
          ['56 − 50 = 6', 'El primero vende 6 más.'],
          ['212 − 200 = 12', 'El segundo vende 12 más: en unidades, creció más.'],
          [`${fr(6, 50)} = 0,12`, 'El primero creció 12 %.'],
          [`${fr(12, 200)} = 0,06`, 'El segundo, 6 %: en porcentaje, creció más el primero.']
        ]
      },
      cuidado: 'En un gráfico de barras recortado, una barra que se ve el doble de alta no vale el doble. Leé los números.',
      videos: [['eje-recortado', '¿Creció mucho o poco?']],
      ej: [
        {
          tipo: 'op', ini: [100, 104], rnd: () => { const a = 100 * azar(1, 5); return [a, a + azar(3, 8)]; },
          make: (a, b) => ({
            q: `En un gráfico, la barra de ${b} se ve muchísimo más alta que la de ${a}. ¿Qué pasó, casi seguro?`, ok: 1, ops: ['Los datos están mal', 'El eje vertical no empieza en 0', 'El crecimiento fue enorme'],
            pistas: [`¿Es grande la diferencia entre ${a} y ${b}?`, `¿Qué pasaría si el eje empezara en ${a - 2}?`],
            err: [[0, 'Pueden estar bien. Lo que cambia es la escala.'], [2, `Aumentó ${b - a} sobre ${a}: es poco.`]],
            por: `Con un eje recortado cerca de ${a}, una diferencia de ${b - a} ocupa casi todo el gráfico.`
          })
        },
        {
          tipo: 'num', ini: [80, 25], rnd: () => [20 * azar(2, 20), elegir(5, 10, 15, 20, 25, 30, 50)],
          make: (a, p) => ({
            q: `Una cuenta pasó de ${a} a ${a + a * p / 100} seguidores. ¿Qué porcentaje aumentó?`, r: p, u: '%',
            pistas: ['¿Cuántos se sumaron? Compará ese número con los que había al principio.', m(fr(a * p / 100, a))],
            err: [[a * p / 100, 'Eso es la cantidad de seguidores que se sumaron.'], [100 + p, 'Ese es el total de ahora. ¿Cuánto es el aumento?']].filter(z => z[0] !== p),
            por: `${m(`${fr(a * p / 100, a)} = ${n(p / 100)}`)}: aumentó ${p} %.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Un eje de tiempo tiene marcas a igual distancia que dicen 0, 1, 3 y 4 horas. ¿Qué problema tiene?', ok: 2, ops: ['Ninguno', 'Que no empieza en 0', 'Que de 1 a 3 hay el doble de tiempo y el mismo espacio'],
            pistas: ['¿Cuánto tiempo pasa entre cada marca y la siguiente?', '1 hora, 2 horas, 1 hora.'],
            err: [[0, 'Entre 1 y 3 pasan dos horas y se ve igual que una.'], [1, 'Sí empieza en 0.']],
            por: 'Falta la marca del 2. Así, lo que pasó entre 1 y 3 parece el doble de rápido.'
          })
        },
        {
          tipo: 'txt', q: 'Una publicidad muestra dos barras: la suya se ve tres veces más alta que la de la competencia. El eje va de 90 a 96 puntos. ¿Qué le preguntarías a quien la hizo?',
          modelo: 'Cuántos puntos tiene cada una. Si la competencia tiene 92 y la publicidad 96, las barras miden 2 y 6 sobre el borde: una se ve el triple. Pero 96 no es el triple de 92: la diferencia es de 4 puntos. Si el eje empezara en 0, se verían casi iguales.',
          mirar: ['Pide o usa los números, no la altura.', 'Dice que el eje no empieza en 0.']
        }
      ]
    },
    conMat({
      id: 'planos', t: 'Planos y recorridos', sec: 'Sección 1.2', pag: '122 y 123', antes: [],
      meta: 'Ubicar lugares en un plano y medir recorridos por las calles.',
      esencial: [
        ['El casillero dice en qué zona buscar.', 'Primero la letra de la columna y después el número de la fila.'],
        ['Las coordenadas dicen el lugar exacto.', 'Se elige una esquina como origen y una cuadra como unidad.'],
        ['Por las calles no se avanza en diagonal.', 'Se cuentan las cuadras a lo ancho y las cuadras a lo alto.'],
        ['Hay varios recorridos más cortos.', 'Todos los que nunca vuelven para atrás miden lo mismo.']
      ],
      fig: () => calles([[1, 1, 'club', 8, 16], [5, 3, 'banco']], [[1, 1], [5, 1], [5, 3]]),
      ejemplo: {
        t: 'Cada cuadra mide 100 m. ¿En qué casilleros están el club y el banco, y cuánto se camina de uno al otro?',
        pasos: [
          ['A3 y C2', 'Columna A y fila 3 para el club. Columna C y fila 2 para el banco.'],
          ['(1; 1) y (5; 3)', 'Las coordenadas, con origen en la esquina de abajo a la izquierda.'],
          ['5 − 1 = 4', 'Cuadras hacia la derecha.'],
          ['3 − 1 = 2', 'Cuadras hacia arriba.'],
          ['4 + 2 = 6', 'Son 6 cuadras: 600 m, por cualquiera de los recorridos más cortos.']
        ]
      },
      cuidado: 'B3 y (2; 3) no son lo mismo. B3 es una zona con varias esquinas. (2; 3) es una sola esquina.',
      videos: [['caminos-de-igual-largo', '¿Cuál es el camino más corto?']],
      ej: [
        {
          tipo: 'op', ini: [3, 5], rnd: () => { let a, b; do { a = 2 * azar(0, 3) + 1; b = 2 * azar(0, 2) + 1; } while (casi(a, b)[1] === '2' && casi(a, b)[0] === 'B'); return [a, b]; },
          make: (a, b) => { const c = casi(a, b), i = 'ABCD'.indexOf(c[0]), otro = 'ABCD'[i > 1 ? i - 1 : i + 1] + c[1], fila = c[0] + (4 - c[1] === +c[1] ? 1 : 4 - c[1]); const ok = (a + b) / 2 % 3, ops = [otro, fila]; ops.splice(ok, 0, c); return {
            q: '¿En qué casillero está la escuela?' + calles([[a, b, 'escuela', a > 5 ? -8 : 8]]), ok, ops,
            pistas: ['Primero la letra: mirá arriba de qué columna está.', 'Después el número: las filas se cuentan desde arriba.'],
            err: ops.map((o, i) => [i, o]).filter(e => e[0] !== ok).map(([i, o]) => [i, o === otro ? 'Revisá la columna: seguí la línea hacia arriba.' : 'Revisá la fila: seguí la línea hacia la izquierda.']), por: `Columna ${c[0]}, fila ${c[1]}.` }; }
        },
        {
          tipo: 'num', ini: [6, 2], rnd: () => { let a, b; do { a = azar(1, 7); b = azar(1, 5); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: 'El origen es la esquina de abajo a la izquierda y cada cuadra es una unidad. ¿Cuáles son las coordenadas de la feria?' + calles([[a, b, 'feria', a > 5 ? -8 : 8], [0, 0, 'O', -7, 14]]), r: [a, b], rot: [x, Y],
            pistas: ['Contá primero las cuadras hacia la derecha.', 'Después, las cuadras hacia arriba.'],
            err: [[[b, a], 'Están al revés: primero hacia la derecha.'], [[a, 6 - b], 'Las filas de casilleros se cuentan desde arriba, pero las coordenadas empiezan en O.']].filter(e => e[0].join() !== [a, b].join()),
            por: `${a} hacia la derecha y ${b} hacia arriba: (${a}; ${b}).`
          })
        },
        {
          tipo: 'num', ini: [2, 1, 7, 4], rnd: () => { let l; do l = [azar(0, 5), azar(0, 5), azar(2, 8), azar(1, 6)]; while (l[2] - l[0] < 2 || Math.abs(l[3] - l[1]) < 2); return l; },
          make: (a, b, c, d) => { const w = c - a, h = Math.abs(d - b); return {
            q: `Cada cuadra mide 100 m. ¿Cuántos metros hay, por las calles, entre las esquinas (${a}; ${b}) y (${c}; ${d})?`, r: 100 * (w + h), u: 'm',
            pistas: ['¿Cuántas cuadras hay a lo ancho? ¿Y a lo alto?', `Son ${w} a lo ancho y ${h} a lo alto.`],
            err: errs(100 * (w + h), [w + h, 'Esas son las cuadras. Falta pasarlas a metros.'], [100 * w, 'Faltan las cuadras a lo alto.'], [100 * h, 'Faltan las cuadras a lo ancho.'], [100 * w * h, 'Las cuadras se suman: se camina primero unas y después las otras.']),
            por: `${w} + ${h} = ${w + h} cuadras.` }; }
        },
        {
          tipo: 'num', ini: [2, 1], rnd: () => { let a, b; do { a = azar(1, 7); b = azar(1, 5); } while (a > 6 && b > 4); return [a, b]; },
          make: (a, b) => { const c = azar(-a, 8 - a) || 1, d = azar(-b, 6 - b) || (b < 6 ? 1 : -1); return {
            q: `Estás en la esquina (${a}; ${b}). Caminás ${Math.abs(c)} ${Math.abs(c) > 1 ? 'cuadras' : 'cuadra'} hacia la ${c > 0 ? 'derecha' : 'izquierda'} y ${Math.abs(d)} hacia ${d > 0 ? 'arriba' : 'abajo'}. ¿A qué esquina llegás?`, r: [a + c, b + d], rot: [x, Y],
            pistas: ['A la derecha o a la izquierda cambia la primera coordenada.', `${a} ${c > 0 ? '+' : '−'} ${Math.abs(c)} y ${b} ${d > 0 ? '+' : '−'} ${Math.abs(d)}`],
            err: [[[a + d, b + c], 'Cambiaste la coordenada equivocada en cada paso.'], [[a - c, b - d], 'Revisá el sentido: a la derecha y hacia arriba, las coordenadas crecen.'], [[b + d, a + c], 'Están al revés.']].filter(e => e[0].join() !== [a + c, b + d].join() && e[0].every(v => v >= 0)),
            por: `(${a + c}; ${b + d})` }; }
        },
        {
          tipo: 'txt', q: `Dos amigas van del quiosco a la plaza por recorridos distintos. Una dobla una sola vez y la otra, cuatro veces. Ninguna vuelve para atrás. ¿Cuál camina más?` + calles([[0, 1, 'quiosco', 8, 16], [7, 5, 'plaza', -8, -7]]),
          modelo: 'Caminan lo mismo. Las dos tienen que avanzar 7 cuadras hacia la derecha y 4 hacia arriba, en cualquier orden: 11 cuadras. Doblar más veces cambia el orden de los tramos, no el total.',
          mirar: ['Cuenta las cuadras a lo ancho y a lo alto.', 'Explica por qué el orden no cambia el total.']
        }
      ]
    })
  ],

  diag: [
    { t: 'puntos', q: 'Para llegar a un punto desde el origen te corrés 2 a la derecha y subís 5. ¿Cuál es?', ok: 0, ops: [par(2, 5), par(5, 2), par(-2, 5)], err: { 1: 'Están al revés: primero se escribe el corrimiento horizontal.', 2: 'La abscisa negativa es para la izquierda.' } },
    { t: 'puntos', q: `¿Dónde está el punto ${par(-3, 0)}?`, ok: 2, ops: [`Sobre el eje ${Y}, debajo del origen`, `Sobre el eje ${Y}, arriba del origen`, `Sobre el eje ${x}, a la izquierda del origen`], err: { 0: 'No subió ni bajó: su ordenada es 0.', 1: 'Se corrió 3 a la izquierda y no subió.' } },
    { t: 'funcion', q: 'Un gráfico tiene los puntos (2; 5) y (2; 8). ¿Puede ser una función?', ok: 1, ops: ['Sí', 'No'].concat('Solo si se unen con una línea'), err: { 0: 'A la entrada 2 le corresponden dos salidas: 5 y 8.', 2: 'La línea no cambia que la entrada 2 tenga dos salidas.' } },
    { t: 'funcion', q: `Si ${m(`${f}(${x}) = 2${x} + 3`)}, ¿cuánto es ${m(`${f}(4)`)}?`, ok: 0, ops: ['11', '27', '20'], err: { 1: `2${x} es 2 por ${x}: 8, no 24.`, 2: 'Primero se multiplica 2 · 4 y después se suma 3.' } },
    { t: 'proceso', q: 'En un gráfico de los litros de un tanque según el tiempo, un tramo es horizontal a la altura de 6. ¿Qué pasó?', ok: 2, ops: ['El tanque quedó vacío', 'Pasaron 6 minutos', 'Hubo 6 L todo ese rato'], err: { 0: 'Vacío estaría a la altura de 0.', 1: 'El tiempo se lee en el eje horizontal. El 6 está en el eje de los litros.' } },
    { t: 'proceso', q: 'Hacían 10 °C a las 6 y 18 °C a las 12. ¿Podés asegurar que a las 9 hacían 14 °C?', ok: 1, ops: ['Sí, está justo en el medio', 'No, eso supone que subió siempre lo mismo', 'Sí, porque la temperatura siempre crece a la mañana'], err: { 0: 'Está en el medio solo si aumentó parejo. Nadie midió a las 9.', 2: 'Pudo bajar un rato. Los dos datos no lo dicen.' } },
    { t: 'recta', q: 'El gráfico de una proporcionalidad pasa por (2; 6). ¿Por cuál otro punto pasa?', ok: 0, ops: [par(5, 15), par(5, 9), par(0, 6)], err: { 1: 'Sumaste 3 a los dos números. Hay que multiplicar: la constante es 3.', 2: 'En una proporcionalidad, a 0 le corresponde 0.' } },
    { t: 'recta', q: '¿Cómo es el gráfico de una proporcionalidad directa?', ok: 1, ops: ['Cualquier recta', 'Una recta que pasa por el origen', 'Una curva que sube'], err: { 0: 'Si no pasa por el origen, al doble no le corresponde el doble.', 2: 'Cada avance de 1 sube siempre lo mismo: no se curva.' } },
    { t: 'escala', q: 'En un gráfico cuyo eje va de 95 a 100, una barra se ve el doble de alta que otra. ¿Vale el doble?', ok: 2, ops: ['Sí', 'Sí, si los datos son correctos', 'No: hay que leer los números'], err: { 0: 'El eje está recortado: la altura no muestra el valor completo.', 1: 'Aunque los datos sean correctos, el eje no empieza en 0.' } },
    { t: 'escala', q: 'A pasó de 10 a 15 ventas; B, de 100 a 110. ¿Cuál creció más en porcentaje?', ok: 0, ops: ['A', 'B', 'Crecieron igual'], err: { 1: 'B creció más en unidades: 10 contra 5. En porcentaje, A creció 50 % y B, 10 %.', 2: 'A creció 5 de 10, un 50 %. B, 10 de 100, un 10 %.' } },
    ...conMat([
    { t: 'planos', q: 'En un plano, la terminal está en C1. ¿Qué dice eso?', ok: 1, ops: ['La esquina exacta', 'La zona: columna C, fila 1', 'Que está a 1 cuadra de C'], err: { 0: 'Un casillero tiene varias esquinas adentro.', 2: 'El número indica la fila, no una distancia.' } },
    { t: 'planos', q: 'Por las calles, ¿cuántas cuadras hay de (2; 1) a (5; 5)?', ok: 0, ops: ['7', '4', '12'], err: { 1: 'Faltan las cuadras a lo ancho.', 2: 'Las cuadras se suman: 3 a lo ancho y 4 a lo alto.' } }
    ])
  ],

  examen: [
    {
      temas: ['puntos'], q: ['Dibujá unos ejes con números de −5 a 5.', ['Ubicá A = (−2; 4), B = (3; 4) y C = (3; −1).', 'Encontrá D para que ABCD sea un rectángulo.', `¿Cuál de los cuatro está más lejos del eje ${Y}?`]],
      res: ['<b>a)</b> A está 2 a la izquierda y 4 arriba; B, 3 a la derecha y 4 arriba; C, 3 a la derecha y 1 abajo.', '<b>b)</b> D = (−2; −1): la abscisa de A y la ordenada de C.', `<b>c)</b> B y C: los dos están a 3. A y D están a 2.`],
      si: 'Los ejes tienen marcas parejas y nombre.', no: 'Ubicar A en (4; −2) por invertir las coordenadas.'
    },
    {
      temas: ['proceso', 'puntos'], q: ['El gráfico muestra la distancia de Bruno a su casa durante un paseo en bici.' + plano({ ex: [6, 1, 'tiempo (h)'], ey: [30, 5, 'distancia (km)'], alto: 140, trazos: [[[[0, 0], [2, 20], [3, 20], [4, 25], [6, 0]]]] }), ['¿Cuánto se alejó como máximo y cuándo?', '¿Qué pasó entre las 2 y las 3 horas?', '¿En qué tramo volvió? ¿Cuánto tardó en volver?']],
      res: ['<b>a)</b> 25 km, a las 4 horas.', '<b>b)</b> Su distancia no cambió: estuvo siempre a 20 km. Lo más probable es que haya parado.', '<b>c)</b> Entre las 4 y las 6 horas: tardó 2 horas.'],
      si: 'Lee cada dato en el eje que corresponde, con su unidad.', no: 'Decir que entre las 2 y las 3 iba por una calle llana.'
    },
    {
      temas: ['funcion'], q: ['Se midió la altura de una planta: 4 cm el día 0 y 19 cm el día 10.', ['Si creció siempre lo mismo por día, ¿cuánto medía el día 6?', '¿Ese valor es un dato o una suposición? Explicá.', '¿Tiene sentido preguntar por el día 6,5?']],
      res: [`<b>a)</b> Creció ${m(`${fr(15, 10)} = 1,5`)} cm por día: ${m('4 + 6 · 1,5 = 13')} cm.`, '<b>b)</b> Es un valor calculado con un modelo. Nadie midió ese día y la planta pudo crecer más en unos días que en otros.', '<b>c)</b> Sí: el tiempo pasa por todos los valores, aunque no haya registro.'],
      si: 'Declara la hipótesis: creció siempre lo mismo.', no: 'En a, contestar 9 por olvidar los 4 cm del inicio.'
    },
    {
      temas: ['recta'], q: ['Una canilla llena un tanque vacío a ritmo constante. A los 4 minutos hay 10 L.', ['Escribí la regla que da los litros según los minutos.', '¿Cuántos litros hay a los 7 minutos?', 'Explicá por qué el gráfico es una recta y por qué pasa por el origen.']],
      res: [`<b>a)</b> ${m(`${fr(10, 4)} = 2,5`)}, así que ${m(`${Y} = 2,5${x}`)}.`, `<b>b)</b> ${m('2,5 · 7 = 17,5')} L.`, '<b>c)</b> Cada minuto sube 2,5 L, siempre: todos los escalones son iguales y no cambia la inclinación. A los 0 minutos hay 0 L.'],
      si: 'Explica con los escalones, no solo con el dibujo.', no: 'En c, decir "es una recta porque los puntos quedaron alineados".'
    },
    {
      temas: ['escala'], q: ['Un diario tituló "Se disparó la asistencia". Su gráfico de barras va de 480 a 500 y muestra 484 personas en marzo y 498 en abril.', ['¿Cuántas personas más fueron en abril?', '¿Cuántas veces más alta se ve la barra de abril que la de marzo?', '¿Cómo dibujarías el gráfico para no exagerar?']],
      res: [`<b>a)</b> ${m('498 − 484 = 14')} personas.`, `<b>b)</b> Se ven alturas de 4 y 18: ${m(`${fr(18, 4)} = 4,5`)} veces.`, '<b>c)</b> Con el eje desde 0. Si se recorta, hay que avisarlo.'],
      si: 'Mide las barras desde donde empieza el eje.', no: 'Decir que los datos son falsos.'
    },
    {
      temas: ['funcion', 'recta'], q: ['Decidí si es verdadero o falso y justificá.', ['Si dos entradas distintas tienen la misma salida, no es una función.', 'Una recta que pasa por (0; 3) puede ser el gráfico de una proporcionalidad.', 'El gráfico del importe según la cantidad de boletos de colectivo son puntos sueltos.']],
      res: ['<b>a)</b> Falso. Lo que no puede pasar es que una entrada tenga dos salidas.', '<b>b)</b> Falso. En una proporcionalidad, a 0 le corresponde 0, no 3.', '<b>c)</b> Verdadero. Los boletos son enteros: no hay nada entre 2 y 3.'],
      si: 'Cada respuesta tiene un motivo o un ejemplo.', no: 'Contestar solo V o F.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[8].resumen = {
  puntos: [
    ['Ubicar un punto', 'Partís del centro. El primer número dice cuánto vas a la derecha o a la izquierda. El segundo, cuánto subís o bajás.', 'P = (4; 3): 4 a la derecha y 3 para arriba.<br>R = (−2; 3): 2 a la izquierda y 3 para arriba.', '{P = (x; y)}', '(1; 3) y (3; 1) son puntos distintos: el orden importa.'],
    ['Puntos sobre los ejes', 'Si uno de los números es 0, el punto está sobre un eje.', '(5; 0) está en el eje horizontal, porque no sube ni baja. (0; 2) está en el vertical.', 'En el eje {x}: {(x; 0)}<br>En el eje {y}: {(0; y)}', '']
  ],
  funcion: [
    ['Qué es una función', 'A cada entrada le corresponde una sola salida.', 'A cada hora le corresponde una sola temperatura.', '{y = f(x)}: {x} es la entrada e {y}, la salida.', 'Dos entradas distintas sí pueden tener la misma salida.'],
    ['Reconocerla en un gráfico', 'No puede haber dos puntos uno arriba del otro.', '(2; 1) y (2; 5) no pueden ser de una misma función: la entrada 2 tendría dos salidas.', '', ''],
    ['Lo que medís y lo que suponés', 'El registro son los datos que se midieron. El modelo es la regla que elegís para describirlos. El dominio son las entradas que tienen sentido.', 'Medís la temperatura a las 8 y a las 9, y unís los puntos. Lo que pasó a las 8:30 no lo mediste: lo suponés.', '', '']
  ],
  proceso: [
    ['Sube, baja o se mantiene', 'Recorré el gráfico de izquierda a derecha, como si leyeras.', 'Hasta el minuto 2, el volumen sube: crece. Del 2 al 4 no cambia: es constante. Del 4 al 6 baja: decrece.', 'Si {a < b}:<br>crece cuando {f(a) < f(b)};<br>decrece cuando {f(a) > f(b)}.', 'Un tramo horizontal no quiere decir que no haya nada: quiere decir que no cambia.'],
    ['Máximo y mínimo', 'Son el valor más alto y el más bajo a los que llega.', 'En el gráfico de arriba, el máximo es 8 L y el mínimo, 2 L.', '', 'El valor se lee en el eje vertical. En qué momento pasa, en el horizontal.']
  ],
  recta: [
    ['El gráfico de una proporcionalidad', 'Es una recta que pasa por el (0; 0).', 'Si cada unidad vale 1,5, por 2 unidades corresponde 3, y por 4, 6.', '{y = kx}', 'Si solo se pueden contar enteros, como personas, van los puntos sueltos.'],
    ['Escalones iguales', 'Cada vez que avanzás 1, subís siempre lo mismo. Ese número es la constante.', 'En {y = 3x}, cada vez que avanzás 1, subís 3.', '{k(x + 1) = kx + k}', ''],
    ['Con un punto alcanza', 'Si sabés que es una proporcionalidad, dividí la altura del punto por lo que avanzaste.', 'Pasa por (4; 6): {6 ÷ 4 = 1,5}. La regla es {y = 1,5x}.', 'Si pasa por {(a; b)}, entonces {k = [b/a]}.', '{a} no puede ser 0.']
  ],
  escala: [
    ['Marcas parejas', 'En un eje, la misma distancia tiene que valer siempre lo mismo.', 'Si entre 0 y 10 hay 1 cm, entre 10 y 20 también tiene que haber 1 cm.', '', ''],
    ['Cuando el eje no empieza en 0', 'Las diferencias parecen mucho más grandes de lo que son. Mirá los números, no el dibujo.', 'Los dos gráficos muestran las mismas ventas. En el de abajo, 56 parece muchísimo más que 50.', '', '']
  ],
  planos: [
    ['Zona o lugar exacto', 'El casillero dice en qué zona buscar. Las coordenadas dicen la esquina.', 'En el dibujo, el club está en el casillero A3 y en la esquina (1; 1).', '', 'En el casillero va primero la letra de la columna. En las coordenadas, primero hacia la derecha.'],
    ['Recorridos por las calles', 'Sumá las cuadras a lo ancho y las cuadras a lo alto.', 'De (1; 1) a (5; 3) hay 4 + 2 = 6 cuadras.', '', 'Todos los recorridos que no vuelven para atrás miden lo mismo.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[8].figs = { puntos: 0, proceso: 0, recta: 0, escala: 1, planos: 0 };
