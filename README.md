# Invitaciones de Celso y Andrea

Abre `public/index.html` en tu navegador y toca la pantalla para probar la invitación de la familia Martínez Meza. También puedes abrirla con Tab y Enter. La carta completa se puede recorrer y ampliar en el teléfono.

## Publicar en Vercel

1. Importa la carpeta del proyecto desde tu repositorio o ejecuta `npx vercel` en esta carpeta para vincularla a tu cuenta. Selecciona el preset **Other**. `vercel.json` indica a Vercel que sirva `public/`; la función que guarda y lee las cartas está en `api/`.
2. En **Storage** crea un **Vercel Blob** con acceso **Private**, conéctalo al proyecto en **Production** y activa la opción de añadir la variable de lectura/escritura `BLOB_READ_WRITE_TOKEN`.
3. En **Settings → Environment Variables**, añade `CLAVE_INVITACIONES` para **Production** con una contraseña larga que solo conozcas tú. No la incluyas en el repositorio.
4. Despliega a producción (o vuelve a desplegar tras añadir las variables). Desde la terminal: `npx vercel --prod`.

## Enviar invitaciones

- **Ejemplo incluido:** `https://TU-DOMINIO.vercel.app/?carta=familia-martinez-meza` abre `public/Carta 1.jpeg`. Sustituye `TU-DOMINIO` por el dominio real.
- **Crear otra:** abre `/crear.html` en el dominio de producción, escribe el nombre de la familia, selecciona su carta ya personalizada (JPG o PNG de hasta 4 MB), introduce tu clave y pulsa **Generar enlace**.
- **Compartir:** pulsa **Ver invitación** para comprobar el destinatario y **Copiar enlace** para enviarlo. El nombre identifica el enlace; el texto impreso en la carta viene de la imagen que subiste.
- Cada subida queda guardada en Blob y recibe un identificador distinto, incluso si repites el nombre de familia. Puedes enviar nuevas cartas sin desplegar de nuevo. Los invitados solo necesitan su enlace; cualquiera que lo reciba puede ver esa carta.
