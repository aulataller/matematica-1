// Los 14 capítulos: título, bloque y qué capítulos anteriores usa cada uno.
const LIBRO = {
  n: 1, titulo: 'Matemática 1',
  bloques: [['Bloque I', 'Números', [1, 2, 3, 4, 5]], ['Bloque II', 'Relaciones entre cantidades', [6, 7, 8, 9]], ['Bloque III', 'Geometría', [10, 11, 12]], ['Bloque IV', 'Datos y azar', [13, 14]]],
  caps: {
    1: ['Números naturales', []], 2: ['Divisibilidad y propiedades', [1]], 3: ['Regularidades y fórmulas', [2]], 4: ['Números enteros', [2]], 5: ['Fracciones y decimales', [2]],
    6: ['Ecuaciones', [3, 4]], 7: ['Proporcionalidad y porcentaje', [5]], 8: ['Gráficos y funciones', [7]], 9: ['Función lineal', [6, 8]],
    10: ['Lugares y triángulos', []], 11: ['Perímetro, área y volumen', [10]], 12: ['Teorema de Pitágoras', [2, 11]], 13: ['Estadística', [5]], 14: ['Probabilidad', [5, 13]]
  }
};
