# Deploy en Vercel

Guía para conectar el repo de GitHub a Vercel, configurar dominios y env vars.

## 0. Pre-requisitos

- Repo en GitHub con el código pusheado a `main`.
- Cuenta en [vercel.com](https://vercel.com) (sign up con GitHub).
- API key activa en [resend.com](https://resend.com).
- Dominios `mufin.cl` y `mufin.dev` con acceso al panel DNS.

## 1. Importar el repo

1. Dashboard de Vercel → **Add New… → Project**.
2. Selecciona el repo `mufin/web` (autoriza GitHub si es la primera vez).
3. Framework Preset: **Next.js** (auto-detectado).
4. Build settings — dejar defaults:
   - Build command: `next build`
   - Output: `.next`
   - Install: `npm install`
5. **No deployar todavía** — agrega env vars primero (siguiente paso).

## 2. Variables de entorno

En **Project Settings → Environment Variables**, agregar para los tres environments (Production, Preview, Development) salvo donde se indique:

| Variable | Valor | Environments |
|---|---|---|
| `RESEND_API_KEY` | `re_xxxxxxxxxxxxxxx` (Resend dashboard) | Production, Preview |
| `CONTACT_TO` | `ventas@mufin.cl` | Production, Preview |
| `CONTACT_FROM` | `mufin web <web@mufin.cl>` | Production, Preview |

> En **Development** déjalas vacías para mantener el modo "log-only" en local (el endpoint responde 200 sin enviar email real).

Después de agregar las vars, hacer **Redeploy** (Deployments → ··· → Redeploy).

## 3. Dominios

En **Project Settings → Domains**:

### 3.1 Agregar y marcar como primario

1. Add → `www.mufin.cl` → seguir las instrucciones de DNS:
   - **Tipo CNAME**: apuntar `www` → `cname.vercel-dns.com`
2. Una vez verificado, click el menú **··· → Set as Primary Domain**.

### 3.2 Agregar los demás como redirect

3. Add → `mufin.cl` (apex):
   - **Tipo A**: `76.76.21.21` (o ALIAS/ANAME a `cname.vercel-dns.com` si tu DNS lo soporta).
   - Vercel lo configura automáticamente como redirect 308 → `www.mufin.cl`.
4. Add → `www.mufin.dev`: CNAME `cname.vercel-dns.com`. Vercel lo redirige al primario.
5. Add → `mufin.dev` (apex): A `76.76.21.21`. Vercel lo redirige al primario.

### 3.3 Verificar SSL

Vercel emite y renueva automáticamente certificados Let's Encrypt para los 4 dominios. Verificar que aparezcan con estado **Valid Configuration**.

## 4. Configuración del proyecto

Ya está en el repo (no necesitas tocar nada en el dashboard):

- **`vercel.json`** — declara la región preferida (`gru1` São Paulo, lo más cercano a Chile) y el `maxDuration` del endpoint de contacto.
- **`next.config.ts`** — headers de seguridad globales.
- Sitemap y robots se generan en `/sitemap.xml` y `/robots.txt` (rutas estáticas de Next.js Metadata API).

## 5. Auto-deploy

Después de la primera importación, Vercel deploya automáticamente:

- **Push a `main`** → Production (URL final en `www.mufin.cl`).
- **Push a otra rama** → Preview deployment con URL única (`mufin-web-<hash>.vercel.app`). Útil para probar antes de mergear.
- **Pull request abierta** → comment automático con la URL del preview.

## 6. Workflow combinado con changelog

```bash
# 1. Desarrollar con commits convencionales
git checkout -b feat/blog
git commit -m "feat: agregar página de blog"
git push  # → Vercel genera un Preview

# 2. PR + merge a main → Production auto-deploy

# 3. Cuando quieras cortar release:
git checkout main && git pull
npm run release       # bumpea version + actualiza CHANGELOG + crea tag
git push --follow-tags
```

## 7. Search Console (post-deploy)

Una vez con dominio activo en `www.mufin.cl`:

1. [Google Search Console](https://search.google.com/search-console) → Add Property → `https://www.mufin.cl`.
2. Verificar dominio (TXT record DNS o meta tag — usar TXT por simplicidad).
3. Submit sitemap: `https://www.mufin.cl/sitemap.xml`.
4. Si quieres agregar el token de verificación en `<meta>`, descomentar `verification:` en `src/app/layout.tsx` y pegar el token.

## 8. Healthcheck post-deploy

```bash
curl -I https://www.mufin.cl/                            # 200
curl -I https://mufin.cl/                                # 308 → www.mufin.cl
curl -I https://www.mufin.dev/                           # 308 → www.mufin.cl
curl -I https://mufin.dev/                               # 308 → www.mufin.cl
curl -s https://www.mufin.cl/sitemap.xml | head         # ver URLs
curl -s https://www.mufin.cl/robots.txt                  # robots
curl -X POST https://www.mufin.cl/api/contact \         # form (debe responder 400 sin body)
  -H "content-type: application/json" -d '{}'
```

## 9. Troubleshooting

- **`Domain Configuration Error`** en Vercel: revisar DNS con `dig www.mufin.cl` y comparar con la instrucción que muestra Vercel.
- **Form devuelve `ok:true, delivered:false`**: falta `RESEND_API_KEY` en env vars de Production.
- **Resend rechaza el envío**: el dominio `mufin.cl` debe estar verificado en el panel de Resend con los registros SPF/DKIM correspondientes.
- **Build falla con error de tipos**: corre `npm run build` localmente y arregla los errores antes de pushear.
