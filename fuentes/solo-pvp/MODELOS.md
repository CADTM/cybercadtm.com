# Solo PVP · Remaster anime 3D: modelos externos (GLB/GLTF)

Este documento explica cómo meter modelos hechos en Blender (u otro programa) sin romper el juego. Si un archivo falta o no carga, el juego usa la pieza procedural de siempre.

## Cómo funciona hoy

- `vendor/gltf-0.149.0.min.js` trae `THREE.GLTFLoader` y `THREE.SkeletonUtils` de three.js r149, empaquetados para usarse sin módulos.
- En `mod7.js`, el objeto `MODELOS3D` es el registro de piezas externas. Está vacío porque todavía no hay archivos GLB.
- Cada pieza del vestidor primero pregunta `modeloExterno(M, clave)`:
  - si la clave está registrada y el archivo ya cargó, pone el modelo y no arma la procedural;
  - si todavía está cargando o falló, arma la procedural (respaldo).
- Cuando un archivo termina de cargar, se refresca la vista previa del creador.
- Probado con `pruebas/prueba-modelo.gltf`: antes de cargar se ve la pieza procedural, ya cargado se ve el modelo externo, y sin registro vuelve la procedural.

## Registrar una pieza

```js
MODELOS3D['grifo.head'] = {url:'modelos/grifo/tiara.glb', en:'head', pos:[0,17,0], rot:[0,0,0], esc:1};
MODELOS3D['grifo.arm']  = {url:'modelos/grifo/hombrera.glb', en:'arm.up', lados:true};   // se pone en los dos brazos (el izquierdo en espejo)
```

Claves que ya consulta el piloto: `grifo.torso`, `grifo.head`, `grifo.arm`, `grifo.legs`, `grifo.feet`, `grifo.back`.

## Puntos de anclaje (huesos del modelo procedural)

Unidades: 1 unidad ≈ 1 cm. El personaje mide unas 190 unidades. El frente del personaje es **+X**, arriba es **+Y**, y el lado izquierdo del personaje es **+Z**.

| `en` | Grupo de `r3Build` | Origen | Medidas útiles |
|---|---|---|---|
| `hips` | `M.hips` | arriba de los muslos | cintura con radio ≈ 16 |
| `spine` | `M.spine` | cintura (7 sobre la cadera) | pecho de y 26 a 50; radio ≈ 17; frente del pecho en x ≈ 18 |
| `head` | `M.head` | base del cuello | ojos en x 11, y 13.4; coronilla en y ≈ 30 |
| `arm.up` | `M.arm.f/n.up` | hombro (y 44, z ±17 en la espalda) | brazo de 26 hacia −Y |
| `arm.fo` | `M.arm.f/n.fo` | codo | antebrazo de 24 hacia −Y; radio ≈ 7 |
| `hand` | `M.arm.f/n.hand` | muñeca | el arma apunta hacia +X de la mano |
| `leg.th` | `M.leg.f/n.th` | cadera (z ±9) | muslo de 42 hacia −Y; radio ≈ 10 |
| `leg.sh` | `M.leg.f/n.sh` | rodilla | espinilla de 38; radio ≈ 8.4 arriba y 5.5 en el tobillo |
| `leg.ft` | `M.leg.f/n.ft` | tobillo | pie de 24 hacia +X |

`f` es el lado de adelante (derecho) y `n` el de atrás (izquierdo).

## Recursos que hay que producir (por profesión)

Para cada una de las 11 profesiones, una armadura en piezas separadas:

1. `torso.glb`: peto, espaldar, abdomen y cinturón.
2. `cabeza.glb`: casco, tiara o corona (que deje ver la cara).
3. `hombrera.glb`: una sola; el juego la pone en espejo en el otro brazo.
4. `brazal.glb`: brazal del antebrazo.
5. `mano.glb`: guantelete opcional.
6. `muslera.glb` y `greba.glb`.
7. `bota.glb`.
8. `espalda.glb`: alas, capa o accesorio.

Por pieza:
- **Polígonos:** 1 500 a 6 000 triángulos (toda la armadura en menos de 30 000).
- **Texturas:** de 1024×1024 como máximo, en PNG o JPG dentro del GLB: color base, mapa normal y metal/rugosidad (canal azul metal, canal verde rugosidad).
- **Materiales:** PBR estándar de glTF (`MeshStandardMaterial`). El juego les pone su reflejo de ambiente y los mete a la lista del modelo para que funcionen el destello al recibir golpes, el desvanecido y las miniaturas.
- **Pivote:** en el punto de anclaje de la tabla, con la escala aplicada (1 unidad = 1 cm) y el frente hacia +X.
- **Exportación desde Blender:** glTF 2.0 binario (.glb), +Y arriba, con «Apply Modifiers» activado y sin cámaras ni luces.

## Cuerpo completo con esqueleto (fase siguiente)

Para cambiar el cuerpo procedural por un modelo con esqueleto humanoide (estándar Mixamo/VRM), la capa de adaptación copiará cada cuadro la rotación de los grupos de `r3Build` a los huesos, después de `DOJO.r3Apply()`. Así se conservan todas las poses, los controles, los estados y la sincronización en línea, que viajan como datos de pose y no como geometría.

| Grupo r3 | Hueso humanoide |
|---|---|
| `hips` | `Hips` |
| `spine` | `Spine` → `Spine1` → `Spine2` (repartido) |
| `neck` / `head` | `Neck` / `Head` |
| `arm.f.up` / `fo` / `hand` | `RightArm` / `RightForeArm` / `RightHand` |
| `arm.n.up` / `fo` / `hand` | `LeftArm` / `LeftForeArm` / `LeftHand` |
| `leg.f.th` / `sh` / `ft` | `RightUpLeg` / `RightLeg` / `RightFoot` |
| `leg.n.th` / `sh` / `ft` | `LeftUpLeg` / `LeftLeg` / `LeftFoot` |

Cada personaje necesitará:
- un `.glb` con malla con piel en pose T, con versión masculina y femenina;
- huesos con esos nombres;
- caras con *blend shapes* para las expresiones (parpadeo, enojo, grito, dolor, sonrisa).

Las armas siguen siendo independientes y se cuelgan del hueso de la mano.
