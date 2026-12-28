# Página de Solo PVP (cybercadtm.com/solopvp/)

- `dumpdata.py` saca del juego los datos reales (profesiones, habilidades, armas, mapas) a `/tmp/gamedata.json`.
- `flavor.py` tiene la historia, el estilo, las bondades, debilidades y consejos de cada peleador.
- `page_tpl.html` es la plantilla; `mkpage.py` la llena y escribe `solopvp/index.html`.
- `portraits.py` hace la imagen de cada personaje con los modelos 3D del juego; `gif.py` hace los cuadros del GIF de portada (asesino vs ninja y mago); `mapshots.py` toma la imagen de cada escenario.
- El GIF se arma con ffmpeg: palettegen + paletteuse a 15 cuadros por segundo.
