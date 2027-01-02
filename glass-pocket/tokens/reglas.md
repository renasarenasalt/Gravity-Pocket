# Reglas de Glass Pocket (tokens)

Archivos: `tokens.css` (variables para la app) y `tokens.json` (los mismos valores para diseño y Android).
Salen de lo que ya existe: `gravity.js` (GRAV.glass y GRAV.lens), `gravity.css` y tu archivo Gravity Pocket. No inventan un cristal nuevo.

1. **Cinco niveles, un solo cristal.** Aire 0, hoja 0.6, botón 1, cápsula 2, lente 2.6. Sube el nivel solo cuando el objeto flota más alto.
2. **Lo de abajo siempre se deforma.** En el borde, la luz se dobla hacia dentro (borde = alto x 0.42, máximo 26 px) y se separa en rojo, verde (+12 %) y azul (+24 %). Lo que pasa por debajo crece hasta 20 % en el centro y se aparta 8 px en el borde, con un alcance de 64 px.
3. **Difumina poco.** 1.2 px por nivel, saturación 1.5 y brillo 1.06. Sin filtro de lente, desenfoque fijo de 14 px.
4. **El borde es luz, no línea.** Línea de luz arriba, contorno de 1 px por dentro y un brillo de 140 px que sigue al puntero.
5. **Halo solo en la cápsula mientras suena.** Lila y azul, respira en 1 s.
6. **Sombra que flota.** Nivel 1 para botones, nivel 3 para cápsula y paneles.
7. **Modo claro.** Cristal blanco esmerilado (relleno .62 a .34), línea de luz .9, contorno de tinta .09. Deforma igual.
8. **Modo ligero y reducir transparencia.** Cristal opaco (#121215 en oscuro, blanco en claro), sin lente ni luz que sigue.
9. **Movimiento.** Salida, imán y hundirse de Gravity; presionar baja a 0.95.
