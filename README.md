# Punto Moda — Tienda de ropa con árbol de decisiones

Sitio web estático desarrollado con HTML, CSS y JavaScript. Incluye catálogo, búsqueda, filtros por categoría, ordenamiento, carrito de compras y un recomendador que aplica un árbol de decisiones según estilo, presupuesto y talla.

## Ejecutar en tu computadora

1. Descarga y descomprime el proyecto.
2. Abre la carpeta `tienda-ropa-arbol-decisiones`.
3. Abre `index.html` en tu navegador. Para una experiencia más fiel al hosting, también puedes usar la extensión **Live Server** de Visual Studio Code.

## Publicar en Render

El proyecto incluye `render.yaml` para crear un sitio estático.

1. Sube el contenido de esta carpeta a un repositorio de GitHub. `index.html`, `styles.css`, `script.js` y `render.yaml` deben quedar en la raíz del repositorio.
2. Ingresa a https://render.com/ e inicia sesión.
3. En el panel selecciona **New +** → **Static Site**.
4. Conecta tu cuenta de GitHub y selecciona el repositorio.
5. Render detectará la configuración del proyecto. Verifica que el tipo sea **Static Site** y que la carpeta publicada sea `.` (raíz del repositorio). No necesita comando de compilación.
6. Pulsa **Create Static Site**. Render construirá el sitio y mostrará una dirección pública `onrender.com` cuando termine.

También puedes crear el sitio desde **Blueprint** para que Render lea el archivo `render.yaml`.

## Importante antes de vender realmente

Esta versión es una demostración frontend. El carrito funciona en el navegador y conserva los productos mediante `localStorage`, pero el botón de finalizar pedido no procesa pagos ni envía órdenes. Para ventas reales se debe integrar un backend, un canal de pedidos (por ejemplo WhatsApp Business) y una pasarela de pago. Las fotografías se cargan desde URLs de Unsplash y requieren conexión a internet.
