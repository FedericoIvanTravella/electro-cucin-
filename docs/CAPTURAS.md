# Capturas de pantalla

Este set cubre el recorrido completo de la tienda en **7 imágenes**, a **1440 px de ancho**, en formato
**PNG** y sin `fullPage` (se captura el viewport, igual que lo que ve el usuario al abrir la página).
Las siete se regeneraron tras el rediseño (identidad azul) desde el build estático de la demo
(`VITE_DEMO=1 npm run build -- --base=/electro-cucin-/` + `vite preview`) con Chrome headless vía CDP
(`--window-size=1440,900`), vaciando el carrito antes de cada toma. En la demo no hay backend: el
historial de `/mis-compras` sale del mock de `src/lib/api.js` (pedidos ficticios con productos reales
del catálogo).

| Archivo | Qué demuestra | Cómo regenerarla |
| --- | --- | --- |
| [`01-home.png`](capturas/01-home.png) | Home: header azul con selector de apariencia (sol/luna/árbol), hero con **una tarjeta de producto real** (foto, categoría, precio, oferta y envío), barra de beneficios, categorías con foto y destacados. | `vite preview` → `/` → esperar a que carguen las fotos del hero y las cards → capturar. |
| [`02-catalogo.png`](capturas/02-catalogo.png) | Catálogo: filtros por categoría, orden, buscador, chips rápidos en una fila y grilla densa de productos con precio/oferta. | `…/productos` → esperar los 18 productos → capturar con la grilla visible. |
| [`03-producto.png`](capturas/03-producto.png) | Detalle de producto: foto, precio, cuotas, stock, favoritos y botones **Comprar ahora** / **Agregar al carrito**. | `…/producto/1` → capturar sin abrir modales. |
| [`04-carrito.png`](capturas/04-carrito.png) | Carrito con un producto, aviso de envío gratis y resumen del pedido. | Con el carrito vacío, desde el detalle clic en **Agregar al carrito** → ir a `…/carrito`. |
| [`05-chat-nero.png`](capturas/05-chat-nero.png) | Nero: chat abierto con saludo, sugerencias y respuesta con **3 freidoras reales** (foto, precio, stock y enlace al detalle). | `…/` → clic en el botón flotante de Nero → clic en *¿Qué freidoras tenés?* → esperar la respuesta → capturar. |
| [`06-cuenta.png`](capturas/06-cuenta.png) | Menú de cuenta con sesión iniciada: avatar, nombre de usuario, Mis compras, Favoritos, panel del superusuario y cerrar sesión. La **apariencia** (claro/oscuro/navideño) ya no vive acá: se elige con el selector visible del header. | `…/` → clic en el ícono **Mi cuenta** del header → capturar con el menú desplegado. |
| [`07-mis-compras.png`](capturas/07-mis-compras.png) | Historial de pedidos: tres pedidos con estados distintos (En camino con estimación de entrega, Entregado con cupón, Completada con *Repetir compra*), fecha, ítems, total y dirección de envío. | `vite preview` → `/mis-compras` → esperar los 3 pedidos del historial demo → capturar. |

> Las capturas `06` y `07` usan la sesión de la demo (usuario simulado *Martín Pereyra*). Los tres
> pedidos del historial son **ficticios y están embebidos en el mock de la demo** (`src/lib/api.js`),
> armados con productos reales del catálogo; no hay datos de clientes reales en ninguna imagen.

## Cómo insertarlas en Markdown

Desde el `README.md` (las imágenes están en `docs/capturas/`):

```markdown
![Inicio de Electro Cuciné](docs/capturas/01-home.png)
```

Desde este mismo archivo (`docs/CAPTURAS.md`), la ruta es relativa a `docs/`:

```markdown
![Inicio de Electro Cuciné](capturas/01-home.png)
```

Con HTML podés controlar el tamaño, útil para galerías en tablas:

```html
<img src="docs/capturas/01-home.png" alt="Inicio de Electro Cuciné" width="280">
```

### Reglas para que sirvan de documentación

- **Nombre predictor**: `NN-slug.png` (`01-home`, `02-catalogo`, …). El prefijo numérico fija el orden del recorrido.
- **Texto alternativo descriptivo**: no "captura 1", sino *"Carrito con una freidora y resumen del pedido"*. Es lo que lee un lector de pantalla y lo que se muestra si la imagen no carga.
- **Sin secretos ni datos personales**: nunca capturar `.env`, tokens, correos reales ni el panel admin con credenciales visibles.
- **Sin etiquetas de "demo"**: la tienda está pensada para parecerse a una real; la captura debe mostrar el estado normal.
- **Estado limpio**: cerrar modales y notificaciones que tapen contenido; dejar el carrito y la sesión en un estado reproducible.
- **Cambios de UI**: si cambia el diseño, regenerar solo las afectadas y mantener el mismo nombre de archivo para no romper los enlaces del README.

## Cómo tomarlas (herramienta de navegador)

Con la herramienta de navegador integrada, el flujo es:

1. Abrir la URL en el tab.
2. Esperar a que cargue (`condition: 'load'`) y, si hay datos async, esperar un texto concreto.
3. Capturar con `format: 'png'`, `maxWidth: 1440` y `fullPage: false`.
4. Copiar el archivo temporal a `docs/capturas/NN-slug.png` y agregarlo al git.

También se pueden tomar a mano: abrir `http://localhost:3001` en Chrome, usar
**Herramientas de desarrollador → Capturar pantalla** (Ctrl+Shift+P → "Capture full size screenshot"
solo si necesitás la página completa).
