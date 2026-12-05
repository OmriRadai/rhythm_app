# Método De Ritmo: app instalable (PWA)

Esta carpeta es la app completa. Súbela tal cual a GitHub y se podrá instalar como aplicación en Android, iPhone, Windows y Mac, y funcionará sin conexión.

## Qué hay aquí

| Archivo | Para qué sirve |
| --- | --- |
| index.html | La app (el reloj con los 30 estilos) |
| manifest.json | Nombre, ícono y colores con que se instala |
| sw.js | Guarda la app en el dispositivo para usarla sin internet |
| icons/ | Íconos de la app (192, 512, adaptable de Android, iPhone y favicon) |

## Subirla a GitHub Pages

1. En GitHub, crea un repositorio nuevo (por ejemplo `metodo-de-ritmo`).
2. "Add file" → "Upload files" → arrastra TODO el contenido de esta carpeta, incluida la carpeta `icons` → "Commit changes".
3. Settings → Pages → "Deploy from a branch" → rama `main`, carpeta `/ (root)` → Save.
4. En uno o dos minutos la app queda en `https://TU-USUARIO.github.io/metodo-de-ritmo/`.

Si la subes al repositorio de tu amigo en vez de uno propio, reemplaza sus archivos por estos en la misma carpeta.

## Instalarla

- **Android (Chrome):** abre la dirección → menú ⋮ → "Instalar aplicación".
- **iPhone (Safari):** abre la dirección → Compartir → "Añadir a pantalla de inicio".
- **Windows o Mac (Chrome o Edge):** ícono de instalar en la barra de direcciones.

## Publicar una versión nueva

1. Sube el `index.html` nuevo.
2. En `sw.js`, cambia `deritmo-v1` por `deritmo-v2` (luego v3, etc.).
   Sin este cambio, los teléfonos que ya la instalaron pueden seguir mostrando la versión anterior.

## Notas

- La app no funciona con doble clic en el ordenador (`file://`): el modo sin conexión solo se activa servido por https, como en GitHub Pages.
- Para las tiendas: con la app ya en GitHub Pages, entra en pwabuilder.com, pega la dirección y descarga el paquete para Google Play o Microsoft Store.
