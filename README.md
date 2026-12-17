# Mis Conferencias — reproductor de audios desde Google Drive

Una app web que se instala en el celular como cualquier app y reproduce tus conferencias (MP3) directamente desde una carpeta de tu Google Drive. Es gratis: la app vive en GitHub Pages y los audios se quedan en tu Drive.

**Qué hace**
- Muestra tus carpetas de Drive como colecciones, con portada.
- Recuerda en qué minuto quedaste en cada conferencia y la retoma ahí, aunque cierres la app.
- Tiene una sección "Continuar escuchando", y marca como ✓ escuchadas las que terminaste.
- Botones para retroceder 15 s y adelantar 30 s, y velocidad de 0.75x a 2x.
- Temporizador para dormir: pausa a los 15/30/45/60/90 minutos o al terminar el audio.
- Controles en la pantalla de bloqueo y con audífonos Bluetooth.
- Buscador.
- Al terminar una conferencia, pasa sola a la siguiente.

---

## Paso 1 — Organiza tu carpeta en Drive (5 min)

1. Crea en Drive una carpeta principal, por ejemplo `Conferencias`.
2. Adentro crea una subcarpeta por tema o serie. Cada subcarpeta aparece en la app como una colección:
   ```
   Conferencias/
   ├── Filosofía estoica/
   │   ├── cover.jpg          ← opcional: la portada de la colección
   │   ├── 01 - Séneca.mp3
   │   └── 02 - Epicteto.mp3
   └── Historia de Roma/
       ├── 01 - La República.mp3
       └── 02 - El Imperio.mp3
   ```
   - Pon números al inicio de los nombres (`01 -`, `02 -`) para que salgan en orden.
   - Los MP3 que dejes sueltos en la carpeta principal salen en una colección llamada "Sueltas".
3. Comparte la carpeta principal: clic derecho → **Compartir** → en "Acceso general" elige **"Cualquier persona con el enlace"** → rol **Lector**. Lo que esté adentro hereda ese permiso.
4. Copia el enlace de la carpeta. Lo usarás en el paso 3.

## Paso 2 — Crea tu clave gratuita de Google (10 min)

La app necesita una "clave de API" para poder leer la carpeta. Es gratis y no pide tarjeta.

1. Entra a <https://console.cloud.google.com/> con tu cuenta de Google.
2. Arriba, en el selector de proyectos → **Proyecto nuevo** → nombre `conferencias` → **Crear**.
3. Menú ☰ → **APIs y servicios** → **Biblioteca** → busca **Google Drive API** → **Habilitar**.
4. Menú ☰ → **APIs y servicios** → **Credenciales** → **+ Crear credenciales** → **Clave de API**. Copia la clave, que empieza por `AIza…`.
5. **Restringe la clave** (importante, para que nadie más pueda usarla):
   - Haz clic en la clave para editarla.
   - *Restricciones de aplicación* → **Sitios web** → agrega `https://TU-USUARIO.github.io/*`, con tu usuario de GitHub.
   - *Restricciones de API* → **Restringir clave** → marca solo **Google Drive API**.
   - **Guardar**. Los cambios pueden tardar unos 5 minutos en aplicarse.

## Paso 3 — Pon tus datos en `config.js`

Abre `config.js` y llena estos dos campos:

```js
API_KEY: "AIzaSy...tu clave...",
FOLDER_ID: "https://drive.google.com/drive/folders/1AbC...",
```

Puedes pegar el enlace completo de la carpeta: la app saca el ID sola. También puedes cambiar `TITLE` por el nombre que quieras que se vea arriba.

## Paso 4 — Publícala gratis en GitHub Pages (5 min)

1. En GitHub: **New repository** → nombre `conferencias` → **Public** → **Create**.
2. **Add file → Upload files** → arrastra **todos** los archivos de esta carpeta (`index.html`, `config.js`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `README.md`) → **Commit changes**.
3. **Settings → Pages** → *Source*: **Deploy from a branch** → Branch: **main** / **(root)** → **Save**.
4. Espera 1 o 2 minutos. Tu app queda en:
   **`https://TU-USUARIO.github.io/conferencias/`**

Ese enlace es el que le pasas a quien quieras. No necesita Claude, ni una cuenta, ni configurar nada.

## Paso 5 — Instálala en el celular

- **Android (Chrome):** abre el enlace → menú ⋮ → **Instalar app** (o "Agregar a la pantalla principal").
- **iPhone (Safari):** abre el enlace → botón Compartir → **Agregar a inicio**.

Queda con su ícono y abre a pantalla completa, como una app normal.

---

## Uso diario

- **Subir conferencias nuevas:** súbelas a la carpeta de Drive y en la app toca **↻** (arriba a la derecha). La app también se actualiza sola en segundo plano cada vez que la abres.
- **Teclado (en el computador):** barra espaciadora = play/pausa, ← = retroceder 15 s, → = adelantar 30 s.
- El progreso de escucha se guarda en cada dispositivo. Si escuchas en el celular y luego en el computador, cada uno recuerda su propio punto.

## Si algo falla

| Mensaje / síntoma | Solución |
|---|---|
| "La clave de API no es válida" | Revisa que copiaste la clave completa en `config.js`. |
| "Google rechazó la petición" (403) | ① Habilitaste la Google Drive API, ② en la restricción del sitio pusiste `https://TU-USUARIO.github.io/*` y ③ la carpeta está compartida como "Cualquier persona con el enlace". Espera 5 minutos después de cambiar la clave. |
| "No se encontró la carpeta" (404) | El enlace o el ID de la carpeta está mal, o la carpeta no está compartida. |
| Un audio en particular no suena | Ese archivo no está compartido. Revisa sus permisos. Si es un archivo muy antiguo (subido antes de 2021), descárgalo y vuelve a subirlo. |
| Subí audios y no aparecen | Toca ↻. Revisa que tengan extensión `.mp3`, `.m4a`, `.ogg`, `.wav` u otra de audio. |
| Probar en el computador antes de publicar | Abre `index.html` con un servidor local (por ejemplo `npx serve`). Agrega `http://localhost:3000/*` a las restricciones de la clave mientras pruebas. |

## Cosas a tener en cuenta

- **Privacidad:** cualquier persona que tenga el enlace de la carpeta de Drive puede oír los audios. La clave de API se ve en el código, pero como está restringida a tu sitio y solo a lectura de Drive, no da acceso a nada más de tu cuenta. No pongas en esa carpeta nada que no quieras compartir.
- **Derechos:** si las conferencias son de otra persona, úsala para ti o para un grupo cerrado y no difundas el enlace.
- **Límites de Google:** para uso personal o de un grupo pequeño no vas a notar ningún límite. Si cientos de personas descargan el mismo archivo el mismo día, Drive puede bloquearlo temporalmente ("cuota de descarga superada").
- **Sin internet no funciona:** los audios se reproducen en streaming desde Drive. La descarga para escuchar sin conexión sería una mejora futura.
