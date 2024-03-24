import animations from '@midudev/tailwind-animations'


/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			backgroundImage: {
        'indexImg': "url('/index/header.webp')",
<<<<<<< HEAD
				'monoIndex': "url('/index/prueba.avif')",
=======
				'reparacion': "url('/index/reparacion.webp')",
>>>>>>> d8e6d8d0b012d508c632600445464417479d1de9
      }
		},
	},
	plugins: [animations],
}
