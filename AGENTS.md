# AGENTS.md

## Descripcion del proyecto

ARC es un sitio web de Astro para ARC Moto, fabricante de ropa de moto y productos personalizados. El contenido esta principalmente en espanol y el sitio se publica en `https://www.arcmoto.com`.

## Stack y comandos

- Astro 7 con TypeScript y Vite.
- Tailwind CSS 3, PostCSS y Autoprefixer.
- Gestor de paquetes: pnpm.
- Fuente personalizada: `Atomic`, cargada desde `public/fonts/`.

Comandos disponibles:

```bash
pnpm dev       # Servidor de desarrollo
pnpm build     # Compilacion de produccion y validacion principal
pnpm preview    # Previsualizacion de la compilacion
pnpm astro      # CLI de Astro
```

Ejecuta `pnpm build` despues de cambios en paginas, componentes, configuracion o rutas. No hay una suite de tests automatizados definida actualmente.

## Estructura relevante

- `src/pages/`: rutas y paginas Astro; las rutas dinamicas usan carpetas como `[slug].astro`.
- `src/components/`: componentes reutilizables, listados y formularios.
- `src/layouts/`: layouts compartidos, especialmente `Layout.astro`.
- `src/icons/`: iconos Astro reutilizables.
- `src/components/productos.json`: datos de productos.
- `public/`: imagenes, fuentes y otros recursos estaticos, referenciados desde la raiz (`/index/...`).
- `global.css`: directivas de Tailwind, fuente `Atomic` y utilidades globales.
- `astro.config.mjs`: dominio, sitemap y configuracion de Vite.

## Convenciones de implementacion

- Mantener la logica de pagina en el frontmatter de los archivos `.astro` y la interfaz en el template, siguiendo los patrones existentes.
- Reutilizar `Layout`, componentes e iconos existentes antes de crear duplicados.
- Usar el alias `@/` para imports desde `src/`, por ejemplo `@/icons/Whatsapp.astro`.
- Usar clases Tailwind y las utilidades de `global.css`; evitar estilos globales nuevos salvo que sean necesarios para varias paginas.
- Mantener el contenido, los textos y los metadatos en espanol, salvo nombres tecnicos o de marca.
- Al agregar imagenes o fuentes estaticas, colocarlas en `public/` y usar rutas absolutas desde la raiz.
- Preservar el comportamiento responsive existente y comprobar al menos los breakpoints movil y escritorio cuando se modifique la interfaz.
- Mantener accesibles los formularios, enlaces, imagenes y controles: usar etiquetas, `alt`, estados de foco y atributos adecuados.

## Variables de entorno

Las integraciones de EmailJS usan estas variables, definidas localmente en `.env`:

- `PUBLIC_EMAILJS_PUBLIC_KEY`
- `PUBLIC_EMAILJS_SERVICE_ID`
- `PUBLIC_EMAILJS_TEMPLATE_CONTACTO_ID`
- `PUBLIC_EMAILJS_TEMPLATE_REPARACION_ID`

No subir `.env`, claves, tokens ni valores reales al repositorio. Si se cambia una variable, actualizar tambien la documentacion y los puntos de uso afectados.

## Flujo de cambios

1. Localizar la pagina o componente que controla directamente el comportamiento.
2. Hacer el cambio mas pequeno que siga los patrones existentes.
3. Ejecutar `pnpm build`.
4. Revisar las rutas afectadas y, si es un cambio visual, probar el servidor con `pnpm dev` en movil y escritorio.
5. No reformatear ni modificar archivos no relacionados.
