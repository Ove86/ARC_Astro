module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        atomic: ['Atomic', 'cursive'],
      },
      backgroundImage: {
        indexImg: "url('/index/header.webp')",
        monoIndex: "url('/index/mono.avif')",
        vaqueroIndex: "url('/index/ropa-vaquera.avif')",
        customIndex: "url('/index/chaleco.avif')",
        corduraIndex: "url('/index/cordura.avif')",
        guantesIndex: "url('/index/guantes.avif')",
        accesoriosIndex: "url('/index/accesorios.avif')",
        minimotoIndex: "url('/index/minimoto.avif')",
        reparacion: "url('/index/reparacion.avif')",
        dibujos: "url('/catalogo/fondoDibujos.webp')",
        dibujosAzul: "url('/catalogo/fondoDibujosAzul.webp')",
        dibujosGris: "url('/catalogo/fondoDibujosGrisClaro.webp')",
        medida1: "url('/medidas/Paso1.webp')",
        medida2: "url('/medidas/Paso2.webp')",
        medida3: "url('/medidas/Paso3.webp')",
        medida4: "url('/medidas/Paso4.webp')",
        medida5: "url('/medidas/Paso5.webp')",
        medida6: "url('/medidas/Paso6.webp')",
        medida7: "url('/medidas/Paso7.webp')",
        medida8: "url('/medidas/Paso8.webp')",
        medida9: "url('/medidas/Paso9.webp')",
        medida10: "url('/medidas/Paso10.webp')",
        medida11: "url('/medidas/Paso11.webp')",
        medida12: "url('/medidas/Paso12.webp')",
        medida13: "url('/medidas/Paso13.webp')",
        medida14: "url('/medidas/Paso14.webp')",
      },
      colors: {
        'rojo' : '#FF0000'
      }
    },
  },
};