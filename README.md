# NexView — Tienda tecnológica con productos en 3D

Sitio estático de una tienda de tecnología ficticia: catálogo con modelos 3D interactivos, vista en realidad aumentada y carrito de compras en el navegador.

**Demo:** <https://mattiasribera.github.io/Tienda-tecnol-gica-NexView/>

![Catálogo](docs/screenshots/catalogo.png)

![Página de inicio](docs/screenshots/index.png)

## Qué hace

- **Catálogo generado con JavaScript** (`catalogo.js`): 60 productos en 15 categorías, agrupados y renderizados dinámicamente a partir de un arreglo de datos.
- **Modelos 3D** de cada producto con [`<model-viewer>`](https://modelviewer.dev/): rotación automática, control de cámara con el mouse o el dedo y botón de realidad aumentada en dispositivos compatibles.
- **Carrito de compras** flotante: agregar productos (si ya existe, aumenta la cantidad), eliminar ítems y ver el total en bolivianos. El contenido se guarda en `localStorage`.
- **Modo oscuro** con preferencia guardada en `localStorage`.
- **Diseño responsive**: menú hamburguesa y selector de categorías desplegable en pantallas pequeñas.
- Páginas: inicio con reseñas, catálogo y formulario de contacto.

## Stack

- HTML5, CSS3 y JavaScript sin frameworks ni proceso de compilación
- [model-viewer](https://modelviewer.dev/) 3.3.0 cargado desde CDN
- Modelos en formato glTF binario (`.glb`)
- Publicado con GitHub Pages

## Ejecutar localmente

Los modelos `.glb` se cargan por HTTP, así que conviene usar un servidor local en lugar de abrir los archivos directamente:

```bash
git clone https://github.com/mattiasribera/Tienda-tecnol-gica-NexView.git
cd Tienda-tecnol-gica-NexView
python3 -m http.server 8000
```

Luego abrir <http://localhost:8000>. Se necesita conexión a internet para cargar model-viewer desde el CDN.

## Estructura

```
├── index.html       # inicio y reseñas
├── catalogo.html    # catálogo y carrito flotante
├── catalogo.js      # datos de productos, render del catálogo y carrito
├── contacto.html    # formulario de contacto
├── carrito.html     # vista de carrito independiente (no enlazada desde el menú)
├── estilos.css      # estilos, modo oscuro y media queries
├── imagenes/        # logo y fotos de reseñas
└── modelos/         # modelos 3D por categoría
```

## Estado

Proyecto de práctica de frontend; la tienda, los productos, los precios, las reseñas y los datos de contacto son ficticios.

- No hay backend: el carrito vive solo en el navegador y no existe proceso de pago.
- El formulario de contacto no envía datos (`action="#"`).
- `carrito.html` no está enlazada desde el menú y muestra los precios con `$` en lugar de `Bs`.

## Licencia

Código bajo licencia MIT: ver [`LICENSE`](./LICENSE). Los modelos 3D (`.glb`) y las imágenes de productos no están cubiertos por esta licencia y pertenecen a sus respectivos autores.
