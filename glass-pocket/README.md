# Glass Pocket

Glass Pocket es el sistema de diseño de cristal y gravedad de Gravity Pocket. Es la base visual de Groma.

Cada objeto que flota es una masa de cristal: dobla y agranda lo que tiene debajo como un lente de bolsillo, y separa la luz de su borde en rojo, verde y azul. El texto encima del cristal siempre queda nítido.

## Las tres fuerzas

| Fuerza | Para qué se usa | Cómo se ve |
| :--- | :--- | :--- |
| Agujero negro | Lo que se va | Se estira, gira y acelera hacia un punto hasta ser tragado. |
| Magnetismo | Lo que se une o se elige | Es atraído a su lugar, acelera al acercarse y se pega con un golpecito. |
| Glass Pocket | Lo que flota encima | Cristal que dobla y agranda lo de abajo, con el borde que separa la luz. |

## Los cinco niveles de cristal

Un solo cristal, con más peso cuanto más alto flota el objeto.

| Nivel | Lente | Uso |
| :--- | :---: | :--- |
| Aire | 0 | Filas y celdas: solo brillo al pasar |
| Hoja | 0.6 | Chips, filtros, campos, avisos |
| Botón | 1 | Botones redondos, pill, buscar cerrado |
| Cápsula | 2 | Reproductor, isla de letra, mini reproductor |
| Lente | 2.6 | Lupa que arrastras, buscar abierto, rueda de tiempo |

## Reglas del cristal

1. **Lo de abajo siempre se deforma.** El borde dobla la luz hacia dentro (alto x 0.42, máximo 26 px) y la separa en rojo, verde (+12 %) y azul (+24 %). Lo que pasa por debajo crece hasta 20 % en el centro y se aparta 8 px en el borde, con un alcance de 64 px.
2. **Difumina poco.** 1.2 px por nivel, saturación 1.5 y brillo 1.06.
3. **El borde es luz, no línea.** Línea de luz arriba, contorno de 1 px por dentro y un brillo de 140 px que sigue al puntero.
4. **Halo solo en la cápsula mientras suena.** Lila y azul, respira en 1 s.
5. **Sombra que flota.** Nivel 1 para botones, nivel 3 para cápsula y paneles.
6. **Modo claro.** Cristal blanco esmerilado que deforma igual.
7. **Modo ligero y reducir transparencia.** Cristal opaco, sin lente ni luz que sigue.
8. **Movimiento.** Curvas de salida, imán y hundirse; presionar baja a 0.95. Con reducir movimiento, fundidos cortos.

La lista completa está en [tokens/reglas.md](tokens/reglas.md).

## Qué hay en esta carpeta

| Carpeta | Contenido |
| :--- | :--- |
| [tokens/](tokens/) | `tokens.css` (variables CSS), `tokens.json` (los mismos valores para diseño y Android) y `reglas.md`. |
| [sistema/](sistema/) | `gravity.css` y `gravity.js` (el cristal y la física, listos para usar), `index.html` (página de muestra) y las fuentes con su licencia. |
| [conceptos/](conceptos/) | `index.html` con los 50 conceptos en vivo, `aprobados.md` con los 39 elegidos para Groma y `fuente/` (código de los conceptos y el script que arma la página). |
| [movimiento/](movimiento/) | `index.html` con los movimientos en vivo y `aprobados.md` con los 48 elegidos para Groma. |

Para verlos, abre cualquier `index.html` en el navegador.

## Cómo se usa

```html
<link rel="stylesheet" href="sistema/gravity.css">
<link rel="stylesheet" href="tokens/tokens.css">
<script src="sistema/gravity.js"></script>
```

Las pantallas usan los nombres de `tokens.css`, nunca valores sueltos. `gravity.js` se usa sin cambios.
