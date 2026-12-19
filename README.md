# Dann.dev — Portafolio de Desarrollo de Software

Portafolio personal de desarrollo de software construido con **React**, **TypeScript**, **Vite** y **Tailwind CSS**, orientado a presentar proyectos, arquitectura técnica y automatizaciones con un diseño oscuro, moderno y responsivo.

## Características principales

- **Presentación y perfil**: Hero con disponibilidad y sección *Sobre mí* enfocada en Análisis y Desarrollo de Software.
- **Áreas y stack técnico**: Especialidades (`Python`, `Aplicaciones Web`, `APIs`, `IA`, `n8n`) y tecnologías organizadas por categoría.
- **Caso práctico destacado — AutoGestión Pro**:
  - Descripción de problema y solución como proyecto práctico propio.
  - Galería interactiva de evidencias agrupadas en **Roles** (cliente, trabajador, supervisor, superadministrador) y **Automatizaciones** (workflows en `n8n` y notificación SMTP en `Mailpit`).
  - Lightbox accesible con navegación por teclado (`Escape`, `←`, `→`) y acceso al PDF del caso práctico.
- **Contacto directo**: Enlace `mailto:` con asunto predefinido, copia rápida al portapapeles y enlaces a GitHub y LinkedIn.

## Tecnologías

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Tooling**: Vite 8, Oxlint

## Ejecución local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

3. Verifica linter y compilación de producción:

   ```bash
   npm run lint
   npm run build
   ```

4. Previsualiza la compilación de producción:

   ```bash
   npm run preview
   ```

## Despliegue en Cloudflare Pages

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node.js**: `22` (recomendado)
