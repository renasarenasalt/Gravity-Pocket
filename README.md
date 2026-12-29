# Gravity Pocket — Especificación Técnica & Arquitectura UI

> **Concepto central:** Una interfaz basada en **gravedad óptica**. Cada icono, tarjeta o barra de control actúa como una masa con peso sobre el plano inferior: **curva y atrae hacia adentro** el contenido que la rodea (pozo gravitacional *seamless*), mientras que su interior funciona como una **lupa borrosa limpia** con desenfoque focal bokeh, aberración cromática RGB y micro-grano óptico.

---

## 1. Contexto y Evolución del Diseño

Durante el prototipado iterativo en WebGL (`glass_pocket.html` y `glass_pocket_music.html`), se consolidaron estas decisiones de diseño:

1. **Pozo gravitacional *seamless* (sin costuras ni halos):**
   * En las primeras pruebas, el sombreado exterior y el desplazamiento UV se cortaban en un radio fijo, creando un anillo gris visible.
   * **Solución:** Sustituir el corte lineal por un decaimiento continuo gaussiano/exponencial (`exp(-r * r * 1.45)` y `exp(-d / (falloff * 1.35))`), de modo que la retícula y el texto regresen suavemente a su posición original sin líneas ni bordes duros.
2. **Bisel sutil (no cápsula/píldora):**
   * Se descartó el redondeo exagerado en favor de esquinas cortas y limpias (radio `12px–18px` en contenedores grandes y `8px–14px` en controles pequeños).
3. **Cristal interior limpio y luminoso:**
   * Se detectó que combinar un grano alto con un velo grisáceo hacía que el interior se viera «sucio».
   * **Solución:** Reducir el grano a un micro-ruido muy tenue, aplicar un tinte limpio ligeramente frío/luminoso y conservar contraste y saturación del fondo refractado.
4. **Física inversa de la tipografía:**
   * El texto dentro de un **Glass Pocket** nunca se distorsiona: permanece 100% nítido en una capa superior (`fgTex` o DOM sincronizado), mientras su gradiente alfa puede empujar/deformar el cristal que tiene debajo.

---

## 2. Parámetros Ópticos Exactos (Preajuste Base)

Estos son los valores de referencia definidos en la simulación actual:

| Parámetro | Valor Base | Descripción |
| :--- | :---: | :--- |
| **Gravedad (Manto)** (`u_gravity`) | `0.33` | Fuerza con la que el borde exterior atrae las coordenadas UV hacia el icono. |
| **Alcance del Pozo** (`u_wellRadius`) | `19 px` | Radio de decaimiento exponencial/gaussiano fuera del borde del contenedor. |
| **Oscuridad del Pozo** (`u_darkness`) | `0.20` | Profundidad de la sombra proyectada en la depresión exterior y tinte del cristal. |
| **Distorsión de Letra (Inversa)** (`u_textWarp`) | `0.00` | Intensidad con la que la tipografía nítida hunde el cristal inferior. |
| **Zoom de Lupa** (`u_zoom`) | `2.10×` | Magnificación base en el interior del lente (con distorsión de barril). |
| **Desenfoque Focal** (`u_blur`) | `0.54` | Radio del bokeh multi-tap (12 muestras con ángulo áureo), más intenso hacia los bordes. |
| **Aberración Cromática** (`u_aberration`) | `0.21` | Separación radial de los canales `R`, `G` y `B` en el borde curvo de la lupa y el pozo. |
| **Grano Óptico** (`u_grain`) | `0.27` | Micro-ruido animado de alta frecuencia para dar textura física al vidrio. |

---

## 3. Lógica Matemática y Shaders (WebGL / GLSL)

El efecto completo se resuelve en un único *Fragment Shader* usando **Signed Distance Functions (SDF)**:

### 3.1. Forma base (Rectángulo redondeado / Bisel sutil)
```glsl
float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
```
* Si `sdf < 0.0`, el píxel está **dentro** del cristal (modo lupa).
* Si `sdf >= 0.0`, el píxel está **fuera** (modo pozo gravitacional).

### 3.2. Pozo gravitacional exterior *seamless*
```glsl
if (sdf >= 0.0) {
  float falloff = max(u_wellRadius, 4.0);
  float nr = sdf / falloff;
  // Decaimiento gaussiano continuo (cero costuras)
  float pullCurve = exp(-nr * nr * 1.45);
  totalPullPx += dir * (u_gravity * pullCurve * 34.0);

  // Sombra suave que abraza el borde
  float shadowCurve = exp(-sdf / (falloff * 1.35));
  totalShadow += shadowCurve * u_darkness * 0.42;
}
```

### 3.3. Lupa interior con distorsión de barril, bokeh y aberración cromática
```glsl
float barrel = 1.0 + 0.28 * rNorm * rNorm * (u_zoom - 0.85);
vec2 lensRel = (rel / max(u_zoom, 0.5)) * (1.0 / barrel);

// Física inversa: el gradiente del texto hunde el cristal
vec2 inverseWarpPx = -textGrad * (u_textWarp * 32.0);
vec2 insideUv = (insideCenter + lensRel + inverseWarpPx) / u_resolution;

float edgeCurv = smoothstep(0.0, 1.0, rNorm);
float focalBlurPx = u_blur * (3.5 + 11.5 * pow(edgeCurv, 1.6));
float caStrength = u_aberration * (0.003 + 0.015 * pow(edgeCurv, 1.7));

vec3 lensCol = sampleLensBokeh(insideUv, dir, focalBlurPx, caStrength);
```

### 3.4. Arquitectura de capas (Render Pipeline)
1. **Capa 0 (`u_bgTex`):** Contenido real de la aplicación (cuadrícula, portadas, tarjetas, listas, tipografía de fondo).
2. **Capa 1 (Shader Glass Pocket):** Toma `u_bgTex`, aplica el pozo gravitacional en el exterior y la lupa borrosa limpia en el interior.
3. **Capa 2 (`u_fgTex` / DOM):** Controles interactivos y tipografía que van **encima** de los cristales, renderizados 100% nítidos.

---

## 4. Diseño para Barras Laterales Izquierdas (Sidebars)

Para que una **barra lateral izquierda** (como la navegación en Spotify, Discord, Figma o apps de música) tenga el efecto **Glass Pocket exactamente donde termina**, la lógica cambia ligeramente respecto a una caja flotante:

* **Borde anclado:** Los bordes superior, inferior e izquierdo están pegados a la ventana (`sdf` no necesita pozo gravitacional ahí).
* **Borde derecho activo (el corte):** Donde termina la barra lateral (`x = sidebarWidth`), se genera un **pozo gravitacional lineal / unidimensional** que curva el contenido principal de la derecha hacia debajo de la barra.

### Lógica SDF para el borde derecho de una Sidebar
```glsl
// Distancia horizontal desde el borde derecho de la barra (sidebarWidth)
float dEdge = fragPx.x - u_sidebarWidth;

if (dEdge >= 0.0) {
  // Contenido principal a la derecha: es atraído hacia la izquierda (bajo la barra)
  float falloff = max(u_wellRadius, 4.0);
  float nr = dEdge / falloff;
  float pull = exp(-nr * nr * 1.45) * u_gravity * 28.0;
  vec2 pulledUv = (fragPx + vec2(pull, 0.0)) / u_resolution;

  // Sombra sutil proyectada justo en la caída bajo la barra
  float shadow = exp(-dEdge / (falloff * 1.35)) * u_darkness * 0.35;
} else {
  // Interior de la barra lateral:
  // En el centro es cristal limpio; cerca del borde derecho se curva el bokeh
  float edgeProx = exp(-abs(dEdge) / 28.0);
  float focalBlur = u_blur * (2.5 + 8.5 * edgeProx);
  float ca = u_aberration * (0.002 + 0.010 * edgeProx);
}
```
* **Esquina de transición (Topbar + Sidebar):** Si la barra termina antes del borde inferior (o se combina con una barra superior), se usa `sdRoundBox` posicionado de modo que tres lados queden fuera del viewport y solo el borde interior derecho (y opcionalmente el inferior) quede visible con bisel sutil de `14px`.

---

## 5. ¿Qué tan fácil es llevar esto al fondo de ventanas en Windows?

La viabilidad depende de **en qué nivel** quieras que ocurra la distorsión:

### Opción A: Dentro de tu propia app (Electron / Tauri / WinUI 3 / WPF) — **Fácil / Media**
* **Si el fondo que se distorsiona es el contenido de tu propia ventana** (como en una app de música o editor): es **directo**. Usas el mismo shader WebGL/WebGPU (en Electron/Tauri) o HLSL/DirectX (en WinUI/WPF) en tiempo real a 60–120 FPS.
* **Ventaja:** 100% compatible con *Glass Pocket*, incluyendo pozo gravitacional *seamless*, bokeh y aberración cromática.

### Opción B: Distorsionar ventanas reales de otras apps detrás de la tuya en Windows — **Difícil (limitado por el SO)**
Windows (DWM — *Desktop Window Manager*) **no ofrece una API pública** para aplicar shaders de refracción/desplazamiento de píxeles arbitrarios (como tu pozo gravitacional o ojo de pez) sobre las ventanas de otras aplicaciones en tiempo real.
* Las APIs nativas (`DwmSetWindowAttribute` con **Mica** o **Acrylic**) solo permiten **blur gaussiano plano + tinte + ruido**, sin distorsión UV ni aberración cromática.
* **¿Cómo se puede simular si igual quieres hacerlo?**
  1. **Desktop Duplication API / Windows.Graphics.Capture:** Capturar la pantalla detrás de tu ventana en GPU, pasarla como textura a un shader **Direct3D 11/12 (HLSL)** o **WebGL/WebGPU**, aplicar **Glass Pocket** y dibujarla como fondo de tu ventana sin bordes.
  2. **Riesgos / contras:** Consumo extra de GPU, ligera latencia al mover ventanas rápido, exclusión de la propia ventana de la captura (para evitar efecto espejo infinito) y posibles restricciones con contenido protegido por DRM (Netflix, Spotify Web, etc.).
* **Recomendación práctica:** Usa **Mica/Acrylic nativo** para ventanas estándar del sistema, y reserva el **shader Glass Pocket real** para el interior de tus apps (barra lateral, tarjetas flotantes, reproductores y menús).

---

## 6. Próximos pasos sugeridos
1. Integrar el **efecto de barra lateral izquierda** en `glass_pocket_music.html` usando el cálculo unidimensional de `dEdge` en el mismo shader.
2. Ajustar el bisel y el tinte limpio en una variante **Desktop App (100vw × 100vh)** lista para empaquetarse en **Tauri** o **Electron**.
3. Opcional: migrar el *Fragment Shader* de WebGL 1.0 a **HLSL (DirectX / Win2D)** si quieres prototipar una versión nativa en Windows.
