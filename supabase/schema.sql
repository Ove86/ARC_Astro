CREATE TABLE public.categorias (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  nombre text NOT NULL
);

CREATE TABLE public.subcategorias (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  categoria_id bigint NOT NULL REFERENCES public.categorias (id) ON DELETE CASCADE,
  slug text NOT NULL,
  nombre text NOT NULL,
  UNIQUE (categoria_id, slug),
  UNIQUE (categoria_id, id)
);

CREATE TABLE public.productos (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  categoria_id bigint NOT NULL REFERENCES public.categorias (id),
  subcategoria_id bigint,
  slug text NOT NULL UNIQUE,
  nombre text NOT NULL,
  descripcion text,
  marca text,
  precio numeric(10, 2) CHECK (precio >= 0),
  imagen_url text NOT NULL,
  imagen_secundaria_url text,
  color_acento text,
  guia_tallas text,
  clase_visual text,
  mostrar_en_catalogo boolean NOT NULL DEFAULT true,
  FOREIGN KEY (categoria_id, subcategoria_id)
    REFERENCES public.subcategorias (categoria_id, id)
);

CREATE TABLE public.detalles_producto (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  producto_id bigint NOT NULL REFERENCES public.productos (id) ON DELETE CASCADE,
  tipo text NOT NULL CHECK (tipo IN ('descripcion', 'caracteristica')),
  posicion smallint NOT NULL CHECK (posicion > 0),
  contenido text NOT NULL,
  UNIQUE (producto_id, tipo, posicion)
);

CREATE TABLE public.disenos_producto (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  producto_id bigint NOT NULL REFERENCES public.productos (id) ON DELETE CASCADE,
  tipo text NOT NULL CHECK (tipo IN ('configurador', 'coloreado')),
  variante text NOT NULL CHECK (variante IN ('una_pieza', 'dos_piezas')),
  clave_ruta text NOT NULL,
  UNIQUE (producto_id, tipo, variante)
);

CREATE INDEX productos_categoria_id_idx ON public.productos (categoria_id);
CREATE INDEX productos_subcategoria_id_idx ON public.productos (subcategoria_id);
CREATE INDEX detalles_producto_producto_id_idx ON public.detalles_producto (producto_id);
CREATE INDEX disenos_producto_producto_id_idx ON public.disenos_producto (producto_id);

ALTER TABLE public.categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subcategorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.detalles_producto ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disenos_producto ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lectura publica de categorias"
  ON public.categorias FOR SELECT USING (true);
CREATE POLICY "Lectura publica de subcategorias"
  ON public.subcategorias FOR SELECT USING (true);
CREATE POLICY "Lectura publica de productos"
  ON public.productos FOR SELECT USING (true);
CREATE POLICY "Lectura publica de detalles"
  ON public.detalles_producto FOR SELECT USING (true);
CREATE POLICY "Lectura publica de disenos"
  ON public.disenos_producto FOR SELECT USING (true);

GRANT SELECT ON public.categorias, public.subcategorias, public.productos,
  public.detalles_producto, public.disenos_producto TO anon, authenticated;
