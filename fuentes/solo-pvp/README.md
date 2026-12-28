# Solo PVP — código fuente

El juego publicado vive en `/cripta/` (https://cybercadtm.com/cripta/). Aquí está su código para seguir mejorándolo.

## Armar el juego

```bash
mkdir -p /home/claude/arena3d /tmp/sh
cp -r fuentes/solo-pvp/* /home/claude/arena3d/
cd /home/claude/arena3d && python3 build.py && node --check /tmp/a.js   # genera index.html
```

`build.py` junta `v1.html` + `r3chunk.js` + `maps.js` + `game3.js, mod5.js` + `net.js` + `touch.js` en un solo `index.html`.

## Probar

Las pruebas usan Playwright con Chrome (`/usr/bin/google-chrome`, `--use-gl=swiftshader`) y three.js 0.149 local:

```bash
mkdir -p /tmp/t2 && cd /tmp/t2 && npm i three@0.149.0
cp /home/claude/arena3d/pruebas/*.py /tmp/ && cd /tmp
python3 t95.py    # duelo (debe imprimir errs [])
python3 t98.py    # oleadas
python3 t105.py   # sala de pruebas
python3 t107.py   # casteos
python3 phone.py  # vista de teléfono
```

El juego corre lento en pruebas (unos 3.5 cuadros por segundo), así que los tiempos del juego avanzan despacio.

## Publicar

1. Copiar `index.html` a `cripta/index.html`.
2. Subir el número de `cripta-vN` en `pwa/sw.js` y copiarlo a `cripta/sw.js`.
3. Copiar también estas fuentes actualizadas a `fuentes/solo-pvp/`.
4. Commit y push a `main`.
5. Actualizar el artifact de Claude «Solo PVP · Duelos 1 vs 1» (slug `fe223494-d79e-4f37-b304-80d915f8ac76`) con el mismo `index.html`.

Firma: @cybercadtm
