# Conceptos de Glass Pocket aprobados para Groma (1 ene 2027, 20:55 CR)

Renas eligió 39 de 50 en la hoja "Glass Pocket para Groma: 50 conceptos".

Código de referencia: glass-pocket/fuente/conceptos.js (busca cada uno por su nombre en cx(...)); tokens en glass-pocket/tokens.css y tokens.json. gravity.js se usa sin cambios.

Reglas de él: mantener la UI que usa ahora (los controles de play y volumen actuales) y la línea de diseño actual; los que no eligió no entran porque no la siguen. De uno en uno, con captura y su sí antes del siguiente; nada de grano, capas ni bloques de color; el cristal sale de Glass Pocket.

Fuera: 1. Rejilla de la cápsula, 2. La masa del ícono, 3. Ícono que cae en su gota, 6. La gota del activo, 7. Carpetas con lomos, 9. Play de cristal grueso, 10. Siguiente que jala, 19. Halo que respira con la música, 25. Barra lateral que se encoge, 36. Barra con lente, 40. Portadas que llegan.

## Íconos de la app
- **4. La sección que se va** (Agujero negro): Al cambiar de sección, el ícono que dejas se estira hacia un punto negro y el nuevo sale del mismo punto.
- **5. Íconos bajo la lente** (Glass Pocket): Una lente de cristal recorre la barra de secciones y agranda el ícono que tiene debajo. La puedes arrastrar.
- **8. La lupa es un pozo** (Agujero negro): En Buscar, las letras que escribes caen dentro del círculo de la lupa, como tragadas, y la búsqueda empieza.

## Íconos de controles
- **11. La nube de Navidrome** (Agujero negro): Mientras llega una canción del servidor, un punto orbita la nube y cae dentro en espiral cuando ya está lista.
- **12. Volumen con ondas que pesan** (Magnetismo): Al subir el volumen, cada onda llega atraída al parlante y se pega; al bajarlo, la última se hunde hacia él.
- **13. Letra bajo la lente** (Glass Pocket): En el ícono de Letra, una cápsula de cristal sube y baja por sus líneas y engrosa la que tiene debajo, como la línea que se canta.
- **14. Cola que recibe** (Magnetismo): Al agregar una canción, una línea cae dentro del ícono de la cola y las demás bajan atraídas a su lugar.
- **15. Más opciones en órbita** (Agujero negro): Al abrir el menú, los tres puntos de "más" se van a una órbita alrededor del centro; al cerrarlo, el imán los vuelve a poner en fila.
- **16. Cerrar que traga** (Agujero negro): La X de cerrar es un agujero negro pequeño: al tocarla, el panel se estira hacia ella y desaparece acelerando.

## Componentes
- **17. Cinco niveles, un cristal** (Glass Pocket): Hoja, botón, cápsula y lente sobre la misma lista: el mismo cristal, cada vez con más peso según lo alto que flota.
- **18. El borde separa la luz** (Glass Pocket): Al pasar sobre una línea blanca, el borde del cristal la dobla hacia dentro y la separa en rojo, verde y azul. La puedes arrastrar.
- **20. Filtros con cuello líquido** (Magnetismo): Los filtros de Biblioteca son una hoja de cristal; el elegido es una gota que se estira en un cuello hasta el siguiente y se pega.
- **21. Campo que se hunde** (Glass Pocket): Al escribir, el campo de búsqueda se hunde un poco y su cristal pasa de hoja a lente: agranda lo que tiene debajo.
- **22. Deslizador con masa** (Magnetismo): La bolita del deslizador es una masa de cristal: los números de la escala se inclinan hacia ella y crecen al tenerla cerca.
- **23. Ayuda que gotea** (Magnetismo): La ayuda de un botón sale de él como una gota que se estira hacia arriba y se separa; al irse, el imán la devuelve al botón.
- **24. Rueda de minutos con lente** (Glass Pocket): Para el temporizador, los minutos pasan por una franja de cristal fija: el que queda debajo crece y se lee, los demás se achican.
- **26. Avisos en la isla** (Glass Pocket): Los avisos entran en la isla de letra: la cápsula se estira para recibir el mensaje y vuelve a la línea que suena.

## Elementos interactivos
- **27. Lente que arrastras** (Glass Pocket): La Órbita de Cristal de tu Gravity Pocket, ahora en la biblioteca: la arrastras sobre las portadas y agranda las que tiene debajo.
- **28. Botón que busca al puntero** (Magnetismo): Cuando el puntero se acerca, el botón sale un poco a buscarlo, más fuerte cuanto más cerca, y al tocarlo se pega con un golpecito.
- **29. Arrastrar a una lista** (Magnetismo): Al arrastrar una canción, la lista más cercana se estira hacia ella; si la sueltas cerca, la atrae, la recibe y suma una.
- **30. Soltar fuera para quitar** (Agujero negro): Si sacas una canción de la cola y la sueltas fuera, un agujero negro aparece donde la soltaste y se la traga; las de abajo suben.
- **31. Desplazar con peso** (Magnetismo): Al desplazar rápido, las filas se estiran un poco en la dirección del movimiento, como si pesaran, y al frenar se asientan.
- **32. Jalar para actualizar** (Agujero negro): Al jalar la lista hacia abajo crece un agujero negro; al soltar, un punto lo orbita mientras busca música nueva y la canción nueva cae de él.
- **33. Acercar la cuadrícula** (Magnetismo): Al agrandar o achicar la cuadrícula de álbumes, cada portada es atraída a su nuevo lugar, más rápido al acercarse, y se pega.
- **34. Mantener para ver** (Glass Pocket): Al mantener presionada una portada, un agujero negro la jala y luego se abre una lente de cristal con la portada grande y sus datos.
- **35. Foco de teclado con imán** (Magnetismo): Con el teclado, el anillo de foco salta al siguiente botón atraído, acelera al acercarse y se pega.

## Estados
- **37. Sin conexión** (Agujero negro): Si Navidrome se cae, su fila es tragada por un punto y baja un aviso de cristal; al volver, la fila sale del mismo punto.
- **38. Biblioteca vacía** (Magnetismo): Cuando todavía no hay música, un disco pequeño cae en un pozo de cristal vacío y rebota; debajo, un solo botón para elegir la carpeta.
- **39. Cargando en cristal** (Glass Pocket): Mientras carga, cada fila es una hoja de cristal que deja ver el texto borroso; al llegar, la hoja se aclara y la fila cae a su lugar. Sin rueda de carga.
- **41. Letra no encontrada** (Agujero negro): Si la canción no tiene letra, "Buscando la letra" es tragado por un punto y queda una frase corta y tranquila.
- **42. Números que ruedan** (Magnetismo): Al actualizar la biblioteca, los números que cambian caen en su lugar cifra por cifra; los que no cambian se quedan quietos.
- **43. Botón ocupado** (Agujero negro): Mientras guarda, el botón mantiene su tamaño y un punto orbita dentro del cristal; al terminar cae en espiral y aparece la marca.
- **44. Próximamente** (Glass Pocket): Las opciones que aún no están listas se ven detrás de un cristal más grueso, quietas y sin poder tocarse, con la etiqueta Pronto.

## Android
- **45. Notificación con rayitas** (Agujero negro): La notificación de reproducción lleva la barra de rayitas del widget: las cercanas al agujero negro se doblan hacia él y las que pasan se achican.
- **46. Widget cápsula** (Glass Pocket): Un widget pequeño que es solo la cápsula de cristal sobre tu fondo de pantalla; al sonar, el disco gira y el halo respira.
- **47. Volver con el gesto** (Agujero negro): Al deslizar desde el borde, la página se estira hacia un agujero negro en el borde; si la sueltas lejos, se la traga y aparece la anterior.
- **48. Temporizador que se vacía** (Agujero negro): El temporizador de apagado es un anillo que se vacía cada vez más rápido; al terminar, el agujero negro del centro se traga el anillo.
- **49. Pantalla de bloqueo** (Glass Pocket): En la pantalla de bloqueo, los controles flotan en una cápsula de cristal sobre la portada grande y la doblan en su borde.
- **50. El ícono abre la app** (Magnetismo): Al tocar el ícono de Groma, cae como gota, y Sonando se abre desde él en círculo; al salir, se hunde de vuelta hacia el ícono.
