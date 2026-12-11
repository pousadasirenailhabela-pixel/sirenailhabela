# Guía Paso a Paso para Publicar `www.sirenailhabela.com`

Todo el código de **Sirena Ilhabela**, las fotos reales, el motor de reservas de las 9 suítes, el mapa interactivo de Google Maps y el SEO completo (`sitemap.xml`, `robots.txt`, Open Graph, `hreflang` PT/ES y Schema.org `LodgingBusiness` + `FAQPage`) ya están listos para producción y configurados para el dominio canónico **`https://www.sirenailhabela.com`**.

---

## Paso 1: Exportar o desplegar desde Google AI Studio

En la barra superior derecha de **Google AI Studio**, utiliza la opción que veas disponible:
1. **Ícono de cohete (`Deploy app`)**: Publica directamente en Google Cloud Run.
2. **Ícono de GitHub (`Save to GitHub`)**: Crea un repositorio en tu cuenta de GitHub en 1 clic *(la forma más rápida si no ves el botón de Deploy)*.
3. **Ícono de descarga (`Download app`)**: Descarga el proyecto completo en un archivo `.zip`.

---

## Paso 2: Publicar la web (3 opciones ya preconfiguradas)

### Opción A — Vercel (Recomendada: gratis, 2 minutos, SSL automático)
1. Exporta el proyecto a GitHub desde AI Studio (por ejemplo `sirena-ilhabela`).
2. Entra a [vercel.com](https://vercel.com), inicia sesión con GitHub y selecciona **Add New → Project → `sirena-ilhabela`**.
   - Vercel detectará automáticamente la configuración de `vercel.json` (redirección `301` de `sirenailhabela.com` → `www.sirenailhabela.com`, caché de imágenes y cabeceras de seguridad).
3. En **Environment Variables**, añade:
   - **Key**: `VITE_GOOGLE_MAPS_API_KEY`
   - **Value**: tu clave de Google Maps Platform.
4. Haz clic en **Deploy**.
5. En tu proyecto de Vercel ve a **Settings → Domains** y añade `www.sirenailhabela.com` y `sirenailhabela.com`. Vercel te entregará el registro `A` (`76.76.21.21`) y el `CNAME` para `www` (`cname.vercel-dns.com`).

### Opción B — Netlify (Gratis desde GitHub o arrastrando la carpeta `dist`)
1. Entra a [app.netlify.com](https://app.netlify.com), conecta tu repositorio de GitHub (`netlify.toml` ya está listo) y añade `VITE_GOOGLE_MAPS_API_KEY` en **Site configuration → Environment variables**.
2. Ve a **Domain management → Add a domain**, añade `www.sirenailhabela.com` y `sirenailhabela.com`, y copia los registros DNS (`A` y `CNAME`) que indica Netlify.

### Opción C — Ecosistema Google (Cloud Run o Firebase Hosting)
- **Google Cloud Run** (`Dockerfile` y `nginx.conf` ya configurados con redirección `301` y Gzip):
  ```bash
  gcloud run deploy sirena-ilhabela \
    --source . \
    --region us-east1 \
    --allow-unauthenticated
  ```
  Luego ve a **Google Cloud Console → Cloud Run → Manage Custom Domains** y añade `sirenailhabela.com` y `www.sirenailhabela.com`.
- **Firebase Hosting** (`firebase.json` ya configurado):
  ```bash
  npm install
  npm run build
  npx firebase-tools login
  npx firebase-tools init hosting
  npx firebase-tools deploy --only hosting
  ```
  Luego en **Firebase Console → Hosting → Add custom domain**, añade `www.sirenailhabela.com` y `sirenailhabela.com`.

---

## Paso 3: Configurar los registros DNS de `sirenailhabela.com` (comprado en Google)

Los dominios comprados en **Google Domains** hoy se gestionan en **Squarespace Domains** ([domains.squarespace.com](https://domains.squarespace.com) entrando con tu misma cuenta de Google), o en **Google Cloud Domains** si lo adquiriste dentro de Google Cloud Console.

1. Abre tu dominio **`sirenailhabela.com`** → **DNS → Registros personalizados (DNS Settings)**.
2. Elimina cualquier registro antiguo de "parking" o redirección por defecto que apunte a páginas en blanco.
3. Crea estos dos registros usando los valores exactos que te entregó tu hosting (Vercel, Netlify, Firebase o Cloud Run):
   - **Host `@`** | Tipo **`A`** | Valor: la dirección IP entregada por tu hosting (si Cloud Run o Firebase te dan varias IP `A`/`AAAA`, agrégalas todas).
   - **Host `www`** | Tipo **`CNAME`** | Valor: el destino entregado por tu hosting (ej. `cname.vercel-dns.com` o `ghs.googlehosted.com.`).
4. Guarda los cambios. En **5 a 30 minutos** se activará automáticamente el candado **HTTPS (SSL)** en `https://www.sirenailhabela.com` y cualquier visita a `sirenailhabela.com` redirigirá con `301` hacia `https://www.sirenailhabela.com`.

---

## Paso 4: Activar Google Maps y posicionamiento en Google

1. **Autorizar tu dominio en Google Maps:**
   - En **Google Cloud Console → APIs y servicios → Credenciales**, edita tu clave de Google Maps y en **Restricciones de sitios web (HTTP referrers)** añade:
     - `https://sirenailhabela.com/*`
     - `https://www.sirenailhabela.com/*`
2. **Enviar Sitemap en Google Search Console:**
   - Entra en [search.google.com/search-console](https://search.google.com/search-console), agrega la propiedad `https://www.sirenailhabela.com` (o propiedad de dominio `sirenailhabela.com`) y verifícala con el registro DNS `TXT`.
   - En **Sitemaps**, envía: `https://www.sirenailhabela.com/sitemap.xml`.
   - En **Inspección de URLs**, pega `https://www.sirenailhabela.com/` y haz clic en **Solicitar indexación**.
3. **Actualizar Google Business Profile (Google Maps):**
   - Coloca `https://www.sirenailhabela.com` como sitio web oficial y enlace de reserva directa de **Sirena Ilhabela** para impulsar el SEO local en Ilhabela.
