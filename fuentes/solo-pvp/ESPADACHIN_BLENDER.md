# Espadachín · especificación del modelo GLB profesional (para producir en Blender)

> **Estado actual:** no existe todavía un modelo esculpido. El juego usa un **prototipo temporal** hecho con el modelo procedural mejorado (rostro anime, mechones, guantes con dedos y proporciones heroicas). `espadachin-PROTOTIPO-TEMPORAL.glb` es ese prototipo exportado. **No es un modelo terminado**: sirve de referencia de escala, proporciones y colocación de la armadura del Grifo Solar.

## 1. Estilo
- Anime 3D de videojuego comercial: proporción heroica de unas 7.5 cabezas, hombros anchos, cintura marcada y piernas largas.
- Sombreado de dos tonos en la piel (lo da el juego), contorno negro y metal PBR en la armadura.
- Rostro:
  - ojos grandes con iris en degradado, pupila, dos reflejos blancos (uno grande arriba y uno chico abajo) y una línea de pestañas gruesa con colita;
  - nariz pequeña con poco volumen y boca modelada (labios simples, dientes y lengua para cuando grita);
  - cejas gruesas, separadas de la malla.
- Cabello: unos 30 a 40 mechones como mallas separadas (no tarjetas planas). Cada uno se afila hacia la punta, lleva su anillo de brillo en el color de los vértices y su hueso propio.

## 2. Escala y orientación (iguales al juego)
- 1 unidad = 1 cm.
- Altura total de 185 cm. Los ojos quedan a unos 168 cm.
- El frente mira a **+X** en el juego (en Blender: frente hacia −Y y exportar con «+Y arriba»).
- Origen entre los pies.
- Pose de enlace en A (brazos a 45°), palmas hacia abajo.

## 3. Mallas y presupuesto

| Malla | Triángulos | Notas |
|---|---|---|
| Cuerpo (piel y traje base) | 12 000 a 16 000 | traje azul marino debajo de la armadura |
| Cabeza y rostro | 4 000 a 6 000 | bucles alrededor de ojos y boca para las expresiones |
| Ojos | 400 | globo con el iris como textura; uno por lado |
| Cabello | 6 000 a 9 000 | mechones separados, cada uno con su hueso |
| Manos | 2 × 1 500 | 5 dedos de 3 falanges, con versión de guante (`brazalesGrifo`) |
| Armadura del Grifo Solar | 18 000 a 25 000 | piezas separadas (ver punto 6) |
| **Total** | **≤ 60 000** | para que vaya bien en teléfono |

## 4. Esqueleto
Nombres estándar humanoides (Mixamo/VRM). Son los que usará la capa de adaptación del esqueleto (todavía no está hecha: se conecta cuando exista el modelo), que copiará ahí cada cuadro la pose de `DOJO.r3Apply()`:

- `Hips`, `Spine`, `Spine1`, `Spine2`, `Neck`, `Head`;
- `LeftShoulder`, `LeftArm`, `LeftForeArm`, `LeftHand` (y los de la derecha);
- dedos: `LeftHandThumb1..3`, `LeftHandIndex1..3`, `LeftHandMiddle1..3`, `LeftHandRing1..3`, `LeftHandPinky1..3`;
- `LeftUpLeg`, `LeftLeg`, `LeftFoot`, `LeftToeBase` (y los de la derecha);
- cabello: `Hair_00`…`Hair_39`, hijos de `Head`, con la raíz en el cuero cabelludo y apuntando hacia la punta. La física ligera del juego los mueve como resortes.
- huesos de apoyo: `Weapon_R` y `Weapon_L` en las manos (ahí se cuelgan las armas independientes) y `Shield_L` en el antebrazo izquierdo.

Máximo 4 influencias por vértice.

## 5. Expresiones (shape keys / blend shapes)
Con estos nombres exactos. El juego ya calcula en cada cuadro los párpados (`lidC`), las cejas (`bC`) y la boca (`mC`); hoy los usa para el rostro anime del prototipo y, cuando llegue el modelo, los usará para mover estas shape keys:

| Shape key | Cuándo |
|---|---|
| `parpadeo` | parpadeo y ojos cerrados |
| `ojos_medio` | cansado o aturdido |
| `enojo` | cejas fruncidas y ojos afilados (al atacar o al cargar) |
| `dolor` | ojos apretados «> <» y cejas arriba (al recibir golpes) |
| `feliz` | ojos «^ ^» y sonrisa (victoria) |
| `boca_abierta` | al gritar o exhalar el golpe |
| `boca_dientes` | dientes apretados al cargar |
| `ceja_arriba_L` y `ceja_arriba_R` | sorpresa |

## 6. Armadura del Grifo Solar (aprobada: respetar el diseño)
Piezas separadas, cada una como hija del hueso indicado y con su material:

| Pieza | Hueso | Materiales |
|---|---|---|
| Peto de plata grabado, pectorales de oro y gema solar | `Spine2` | plata, oro y gema azul emisiva |
| 3 placas de abdomen superpuestas con filo de oro | `Spine` | plata y oro |
| Espaldar y cuello alto | `Spine2` | acero y oro |
| Cinturón con medallón, gema roja y faldar de 6 placas | `Hips` | oro, plata y gema roja |
| Hombreras de 3 placas con plumas y gema | `LeftArm` / `RightArm` | oro, plata y gema roja |
| Brazales grabados | `LeftForeArm` / `RightForeArm` | plata, oro y gema azul |
| Musleras y rodilleras con púa | `LeftUpLeg` / `LeftLeg` | plata y oro |
| Grebas con filo central de oro | `LeftLeg` / `RightLeg` | plata y oro |
| Escarpes | `LeftFoot` / `RightFoot` | plata y oro |
| Tiara con cresta de grifo, alas laterales y gema | `Head` | oro y gema azul |
| Alas de 8 plumas por lado | `Spine2` | oro y plata |

## 7. Materiales y texturas (PBR de glTF)
- Por material: color base, mapa normal y ORM (oclusión, rugosidad y metal), de 1024×1024 como máximo (2048 sólo para el atlas de la armadura).
- Valores de referencia del juego:
  - **oro:** color base #F2B13A, metal 0.9, rugosidad 0.26;
  - **plata:** color base #C4CCD8, metal 0.8, rugosidad 0.24;
  - **acero:** color base #8A92A0, metal 0.8, rugosidad 0.34;
  - **traje:** color base #1A2040, metal 0, rugosidad 0.85;
  - **gemas:** emisivas, azul #1AA8FF y rojo #FF1A3A.
- Grabados originales (filigrana, sol, plumas y marcos) en el mapa normal, no en la geometría.
- Piel: textura sin luces ni sombras pintadas. El juego pone el sombreado anime suave.

## 8. Exportación
- glTF 2.0 binario (`.glb`), +Y arriba, con modificadores aplicados, sin cámaras ni luces, con shape keys y piel incluidas, en compresión Draco opcional.
- Nombres de archivo:
  - `modelos/espadachin/cuerpo.glb`: cuerpo, cabeza, cabello y manos, con esqueleto;
  - `modelos/espadachin/grifo-solar.glb`: armadura, con las piezas como hijas de los huesos.

## 9. Lista de revisión antes de entregarlo
- [ ] Mide 185 cm y mira al frente correcto al importarlo en el juego.
- [ ] Los nombres de huesos y shape keys coinciden con esta lista.
- [ ] Tiene 60 000 triángulos o menos.
- [ ] Las 6 piezas de la armadura no se atraviesan con el cuerpo en guardia, golpe, patada, salto y caída.
- [ ] Pasa el validador de glTF (sin errores).
- [ ] Se ve bien a 60 fps en teléfono con dos personajes en pantalla.

## 10. Cómo se conecta al juego
- **Piezas sueltas de armadura (hoy):** se copian a `cripta/modelos/espadachin/` y se registran en `MODELOS3D` (`mod7.js`). El cargador ya está probado y, si un archivo falta o no carga, entra la pieza procedural.
- **Cuerpo con esqueleto (cuando exista):** falta escribir la capa de adaptación que copie la pose a los huesos y mueva las shape keys. Se hace en cuanto haya un `cuerpo.glb` real para probarla, sin tocar el combate, las estadísticas ni el juego en línea (en línea viaja la elección del personaje, no la geometría).

Ver también `MODELOS.md` (puntos de anclaje y cargador).
