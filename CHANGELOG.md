# Changelog

Todos los cambios notables de mufin.cl se documentan acá.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y este proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/).

## [0.2.0] - 2026-11-28

### Agregado

- Acceso al historial de versiones desde el menú principal.
- Enlaces a los sitios oficiales de DTEx® y ParkingCash® en la portada y el pie de página.

### Corregido

- Se muestran las fechas de las versiones generadas por el proceso de publicación.

### SEO

- Títulos, descripciones y vistas previas específicas por página. Los datos estructurados enlazan a los sitios oficiales de los productos.

## 0.1.1 (2026-05-27)


### Agregado

* lanzamiento inicial del sitio corporativo mufin.cl ([ac40d12](https://github.com/morello-cl/mufin-web/commit/ac40d12268c57a137d5671a1ec9cc421f5911db0)), closes [#8E2AC0](https://github.com/morello-cl/mufin-web/issues/8E2AC0) [#461FB6](https://github.com/morello-cl/mufin-web/issues/461FB6)


### Corregido

* ajustar responsive del hero y form de contacto en mobile ([7427ecd](https://github.com/morello-cl/mufin-web/commit/7427ecd418030bef15ebd3c1689f336e1d2d25d4))
* alinear CONTACT_FROM default al subdominio verificado mail.mufin.cl ([b0dc8c3](https://github.com/morello-cl/mufin-web/commit/b0dc8c3179a3365b1a3479cfec899434ad15a99a))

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

[0.2.0]: https://github.com/morello-cl/mufin-web/compare/v0.1.1...v0.2.0
[0.1.0]: https://github.com/morello-cl/mufin-web/releases/tag/v0.1.0
