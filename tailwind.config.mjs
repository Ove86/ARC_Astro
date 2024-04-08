import animations from '@midudev/tailwind-animations'


/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				atomic: ["Atomic", "cursive"],
			},
			backgroundImage: {
        'indexImg': "url('/index/header.webp')",
				'monoIndex': "url('/index/mono.avif')",
				'vaqueroIndex': "url('/index/ropa-vaquera.avif')",
				'customIndex': "url('/index/chaleco.avif')",
				'corduraIndex': "url('/index/cordura.avif')",
				'guantesIndex': "url('/index/guantes.avif')",
				'accesoriosIndex': "url('/index/accesorios.avif')",
				'minimotoIndex': "url('/index/minimoto.avif')",
				'reparacion': "url('/index/reparacion.avif')",
				'dibujos': "url('/catalogo/fondoDibujos.webp')",
				'dibujosAzul': "url('/catalogo/fondoDibujosAzul.webp')",
      }
		},
	},
	plugins: [animations],
}
