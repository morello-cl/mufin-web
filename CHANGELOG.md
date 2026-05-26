# Changelog

Todos los cambios notables de mufin.cl se documentan acá.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y este proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/).

## 🛠️ Cómo se mantiene

Las nuevas versiones se generan **automáticamente** desde [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/).

**Workflow:**

1. Trabaja normalmente y haz commits con prefijo, por ejemplo:
   - `feat: agregar página de blog` → bump **minor** (0.1.0 → 0.2.0)
   - `fix: corregir alt text del logo` → bump **patch** (0.1.0 → 0.1.1)
   - `feat!: rediseñar navbar` o `BREAKING CHANGE:` en el body → bump **major** (0.1.0 → 1.0.0)
   - `seo:`, `security:`, `perf:`, `refactor:`, `docs:`, `chore:`, `deps:` → según mapeo en `.versionrc.json`

2. Cuando quieras cortar una release, corre:
   ```bash
   npm run release           # auto-detecta bump según commits
   npm run release:dry       # preview sin tocar nada
   npm run release:minor     # forzar minor
   npm run release:major     # forzar major
   ```

3. El comando bumpea `package.json`, actualiza este archivo, hace commit `chore(release): vX.Y.Z` y crea el tag `vX.Y.Z`.

4. Push: `git push --follow-tags origin main`.

## [Unreleased]

### Tech
- Migración del deploy a Vercel (`vercel.json` con región `gru1` para baja latencia desde Chile).
- Sacado `output: "standalone"` y `compress: false` de `next.config.ts` — Vercel maneja el runtime y la compresión nativamente.
- Removida carpeta `deploy/` con configs de nginx/systemd (queda en el historial git por si en futuro se necesita self-host).
- Skill `seo-optimizer` disponible localmente en `.claude/skills/` para futuras optimizaciones.
- Documentación de deploy en `docs/vercel.md`.

## [0.1.0] - 2026-05-25

### Agregado
- Sitio corporativo inicial con 9 secciones: Hero, Quiénes somos, Plataformas, Infraestructura, Seguridad, Partners, Smart City, Casos reales y CTA Contacto.
- Identidad visual dark-first con paleta brand anclada en el logo oficial: púrpura vivo (`#8E2AC0`) y púrpura profundo (`#461FB6`), con acento naranjo.
- Logo oficial mufin en versiones light (wordmark blanco para dark mode), dark (wordmark negro para fondos claros) y mark cuadrado.
- Componente `Logo` con `next/image` y variante `mark` para favicons.
- Plataformas DTEx® y ParkingCash® con cards modernas y SVG glyphs inline.
- Diagrama de infraestructura cloud (POS / App / Dashboard → mufin cloud → Adquirentes / PSP / Municipios) con stack AWS, DigitalOcean, Ably y Migadu.
- Visual smart city: mapa urbano con zonas de estacionamiento, operadores con pin pulsante y mini-dashboard de ocupación en vivo.
- Sección de casos con contadores animados (Framer Motion).
- Formulario de contacto funcional con validación, estados loading/success/error y API route `/api/contact` integrada con Resend (graceful sin API key en desarrollo).
- Páginas legales `/privacidad` y `/terminos` alineadas a Ley 19.628 y Ley 21.719 (Chile), con datos corporativos completos.
- Página `/changelog` con historial versionado.

### SEO
- Metadata global con título, descripción, keywords y OpenGraph.
- JSON-LD: `Organization`, `WebSite`, `SoftwareApplication` para DTEx® y ParkingCash®.
- Imagen OpenGraph 1200×630 generada con logo y tagline.
- `manifest.webmanifest` para PWA con icons 192/512.
- `sitemap.xml` y `robots.txt` con disallow de `/api/`.
- Favicon multi-resolución (ICO 16/32/48 + PNG 192/512 + apple-touch-icon 180).
- Canonical URL, language tags y skip-to-content link para accesibilidad.

### Tech
- Next.js 16 (App Router) + TypeScript + Tailwind v4 + shadcn/ui + Framer Motion + Resend.
- Tipografías Inter (sans) y JetBrains Mono (mono) vía `next/font` con `display: swap`.
- `@tailwindcss/typography` para texto largo en páginas legales.

[Unreleased]: https://github.com/morello-cl/mufin-web/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/morello-cl/mufin-web/releases/tag/v0.1.0
