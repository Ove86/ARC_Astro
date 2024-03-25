import animations from '@midudev/tailwind-animations'


/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			backgroundImage: {
        'indexImg': "url('/index/header.webp')",
				'monoIndex': "url('/index/mono.avif')",
				'vaqueroIndex': "url('/index/ropa-vaquera.avif')",
				'customIndex': "url('/index/chaleco.avif')",
				'reparacion': "url('/index/reparacion.webp')",
      }
		},
	},
	plugins: [animations],
}
