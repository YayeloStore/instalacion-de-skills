# instalacion-de-skills

Página de venta del cepillo quitapelos de Yayelo Store. Al bajar, 120 cuadros muestran el cepillo limpiando un sofá.

- `web/`: la página lista para subir a cualquier hosting estático. `h/` son los cuadros para computadora y `v/` los de celular.
- `animacion/`: el código que genera los cuadros en 3D.
- `fotos-producto/`: fotos del producto usadas como referencia.

Página actual: https://claude.ai/artifact/Xm6QtpzS22oWFVfBP1aRsh

## Ver la página

    cd web && python3 -m http.server 8000

Abre http://localhost:8000.

## Cambiar precio o enlaces

Están en `web/index.html`. El precio ($19.99) no se actualiza solo si cambia en Shopify. Los botones usan `https://yayelostore.myshopify.com/cart/ID_DE_VARIANTE:1`.

## Volver a generar la animación

    cd animacion && npm install && npx playwright install chromium
    node render.js test h        # cuadros de prueba en animacion/salida
    node render.js full h 0 120  # computadora
    node render.js full v 0 120  # celular
    node macro.js h && node macro.js v
    ./comprimir.sh
    node capturas.js 390x844     # capturas para revisar

`render.js full` y `macro.js` reemplazan las imágenes de `web/`.
