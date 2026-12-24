// Los 14 capítulos: título, bloque y qué capítulos anteriores usa cada uno.
const LIBRO = {
  n: 1, titulo: 'Matemática 1',
  bloques: [['Bloque I', 'Números', [1, 2, 3, 4, 5]], ['Bloque II', 'Relaciones entre cantidades', [6, 7, 8, 9]], ['Bloque III', 'Geometría', [10, 11, 12]], ['Bloque IV', 'Datos y azar', [13, 14]]],
  // Nombre como en el índice del libro, capítulos anteriores que usa y, si el título sigue después de los dos puntos, el resto
  caps: {
    1: ['Números naturales', [], 'Representación y operaciones'], 2: ['Divisibilidad y propiedades de las operaciones', [1]],
    3: ['Regularidades y generalización', [2], 'Múltiplos y fórmulas'], 4: ['Números enteros', [2], 'Orden y operaciones'],
    5: ['Números racionales', [2], 'Fracciones, decimales y porcentajes'],
    6: ['Ecuaciones con una incógnita', [3, 4]], 7: ['Proporcionalidad', [5], 'Directa, inversa y porcentajes'],
    8: ['Gráficos y variables', [7], 'Coordenadas y funciones'], 9: ['Función lineal', [6, 8], 'Pendiente y ordenada al origen'],
    10: ['Geometría plana', [], 'Construcciones y congruencia'], 11: ['Medida', [10], 'Perímetro, área y volumen'], 12: ['Teorema de Pitágoras y números irracionales', [2, 11]],
    13: ['Estadística', [5], 'Gráficos, media, moda y mediana'], 14: ['Azar y probabilidad', [5, 13], 'Espacio muestral y conteo']
  }
};
