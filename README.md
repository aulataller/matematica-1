# Reels de Matemática 1 · Aula Taller

Microvideos verticales que acompañan el libro *Matemática 1*. Cada reel tiene una
página propia, y los códigos QR del libro apuntan a esas páginas:

    https://aulataller.github.io/matematica-1/r/<slug>/

| Reel | Libro | Dirección |
|---|---|---|
| Sumar con canjes de 10 | C1 | `/r/canjes-suma/` |
| Restar con canjes de 10 | C1 | `/r/canjes-resta/` |
| ¿Por qué no se puede dividir por cero? | C1 §3.5 | `/r/dividir-por-cero/` |
| Repartir 852 entre 4 | C1 §3.6 | `/r/dividir-por-partes/` |
| Rectángulos y divisores | C2 §1 | `/r/rectangulos-primos/` |
| El secreto del 3 | C2 §1.2 | `/r/divisibilidad-por-3/` |
| El cuadrado de una suma | C2 §5.2 | `/r/cuadrado-de-una-suma/` |
| Una tira, dos maneras de contar | C3 §7 | `/r/tira-varillas/` |
| Más por más, más por menos, menos por más | C4 §3 | `/r/signos-1/` |
| Menos por menos | C4 §3.3 | `/r/signos-2/` |
| Entre dos números siempre hay otro | C5 §6 | `/r/densidad/` |
| ¿Cuánto pesa cada caja? | C6 | `/r/balanza/` |
| Proporcionalidad inversa | C7 §5 | `/r/inversa/` |
| Leer un proceso en un gráfico | C8 §4 | `/r/leer-un-proceso/` |
| Una proporcionalidad con parte fija | C9 §1–2 | `/r/funcion-lineal/` |
| Los ángulos de un triángulo | C10 §6 | `/r/angulos-triangulo/` |
| Mover piezas conserva el área | C11 §3 | `/r/area-piezas/` |
| El teorema de Pitágoras | C12 §1 | `/r/pitagoras/` |
| La media: repartir | C13 §6 | `/r/media/` |
| Registro y modelo | C14 §5 | `/r/frecuencia-probabilidad/` |

## Estructura

- `videos/<slug>.mp4`: el video (9:16).
- `reels.json`: catálogo (título, capítulo, sección, tema, segundo del cuadro de portada).
- `r/<slug>/index.html`: página que abre el QR (generada).
- `qr/<slug>.svg` y `.png`: QR en una sola tinta, para la maquetación (generados).
- `posters/<slug>.jpg`: cuadro de portada (generado).
- `tools/generar.py`: arma páginas, QR, portadas e índice desde `reels.json`.

## Agregar o reemplazar un reel

1. Copiar el MP4 a `videos/<slug>.mp4` (slug corto, en minúsculas, por tema y no por
   número de capítulo, para que no cambie si el libro se renumera).
2. Agregar o editar su entrada en `reels.json`.
3. Correr `python3 tools/generar.py` (necesita `pip install qrcode` y `ffmpeg`).
4. Subir los cambios a `main`. GitHub Pages publica en uno o dos minutos.

Para reemplazar un video ya impreso en el libro se sobrescribe el MP4 con el mismo
slug: el QR sigue funcionando. Nunca cambiar ni borrar un slug que ya está en un QR impreso.
