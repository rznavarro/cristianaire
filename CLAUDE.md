# CLAUDE.md — Cristian Aire /b

## Proyecto
Rediseño profesional de https://cristianaire.cl, publicado como versión **/b** (el sitio original no se modifica; hoy `/b` da 404).
Negocio: **Cristian Aire**, aire acondicionado automotriz y de maquinaria (camiones, flotas, grúas horquilla, excavadoras, maquinaria forestal) en **Los Ángeles, Biobío, Chile**.
- Teléfono/WhatsApp: +56 9 5667 2657 (`https://wa.me/56956672657`)
- Horario: Lunes a Sábado, 09:00–18:00
- Gases: R134a y R1234yf
- Idioma: español de Chile (tuteo). Sin emojis en la interfaz.

## Objetivo
Que la web se vea extremadamente profesional y convierta: cada pantalla debe empujar a **llamar o escribir por WhatsApp**. Plan detallado: `C:\Users\RzNavarro\.claude\plans\instala-esta-skillhttps-github-merry-crab-of-48365611-abb4-490e-9e5b-2d266565ec77.md`.

## Stack
Vite + React + TypeScript + Tailwind + shadcn + `motion`. Build estático con `base: '/b/'` (salida en `b/`). Código en `b-site/`.
Comandos (dentro de `b-site/`): `npm run dev`, `npm run build`.

## Skills instaladas (`.claude/skills/`)
- `design-taste-frontend` (taste-skill): criterio visual, paletas, tipografía, chequeo final. Léela antes de diseñar cada sección.
- Skills de Emil Kowalski: `emil-design-eng`, `animate`, `review-animations`, `improve-animations`, `animation-performance`, `fix-layout-shift`, `gestures`, `choreograph`, etc. Úsalas para animaciones y para revisar antes de dar algo por terminado.
- **React Bits** no es una skill: son componentes. Se instalan con `npx shadcn@latest add @react-bits/<Nombre>-TS-TW` (registry `@react-bits` en `components.json`). Preferirlos antes de escribir efectos a mano.

## Reglas de diseño
- Paleta: fondo hielo `#F3F8FB`, acento azul glaciar `#0ea5e9` → `#0369a1`, tinta `#0B1217`, naranja `#F97316` solo en CTAs de urgencia.
- Tipos: Inter Tight (títulos), Inter (UI), Caveat (notas manuscritas).
- Mobile-first (la mayoría del tráfico en Chile es móvil). Accesibilidad AA, foco visible, `alt` correcto.
- Animación con propósito; todo respeta `prefers-reduced-motion`. Sin layout shift (CLS ≈ 0). LCP < 2.5 s.
- Máximo ~2 fondos WebGL por página y ninguno en móvil. Todo efecto de texto debe dejar el texto legible si falla.
- El hero sigue el estilo del diseño "Reelmark" (marco 1440×1080 con unidad `--u`, carrusel curvo arrastrable) adaptado a fotos reales.

## Contenido
- No inventar clientes, certificaciones, cifras ni testimonios. Logos de clientes solo con permiso.
- Una foto distinta por tarjeta (el sitio original repite `camion1.jpg` y `maquinaria.jpg`).
- Ortografía: "Forwarder", "Máquinas", "Procesadores", "Locomotoras" no aplica a forestal — corregir.
- Imágenes del original en `https://cristianaire.cl/assets/…`; optimizar a WebP en `public/`.

## Mantener del sitio original
Formulario con validación + honeypot + EmailJS, JSON-LD `AutoRepair` (corrigiendo `sameAs` y agregando `areaServed`/`geo`), meta/OG, botón flotante de WhatsApp.

## Verificación antes de entregar
Capturas a 1440×1080 y 390×844, Lighthouse móvil (Perf ≥ 90, A11y ≥ 95), probar `tel:`, WhatsApp, formulario, lightbox y menú móvil.
