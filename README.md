<<<<<<< HEAD
# Montech Perú — Sitio Web Oficial (HTML, CSS y JS)

Sitio web estático para **Montech Perú**, especializado en kits **Starlink**, accesorios de instalación y protección eléctrica **Forza** (estabilizadores, UPS y supresores) con precios en **Soles (`S/`)**, listo para publicarse gratis en **GitHub Pages**.

## Funcionalidades incluidas

- Catálogo filtrable por categoría, buscador en tiempo real y selector de ordenamiento por precio.
- Precios en **Soles (`S/`)**, descuentos con precio anterior tachado y estado de stock (*En stock* / *A pedido*).
- **Asistente interactivo "¿Qué Forza necesito?"** que calcula los Watts aproximados y recomienda el estabilizador o UPS Forza adecuado.
- **Carrito de cotización** con campos de nombre y ciudad/distrito que genera automáticamente el pedido por **WhatsApp**.
- Franja de **medios de pago en Perú** (Yape, Plin, BCP/BBVA/Interbank, tarjetas) y envíos (Lima 24h, Shalom y Olva).
- Sección de testimonios, mapa embebido, botón de **Modo Oscuro / Modo Claro**, animaciones al hacer scroll y etiquetas **Open Graph** para vista previa profesional en WhatsApp y redes sociales.

## Cómo personalizar tus datos y productos

Abre `js/products.js`:

1. **Cambiar número de WhatsApp y datos de contacto:** Edita `STORE_CONFIG`:
   - `whatsappNumber`: número de Perú sin `+` ni espacios (por ejemplo `51987654321`).
   - `currencySymbol`: configurado en `"S/ "`.
   - `showPrices`: cambia a `false` si prefieres mostrar `"Consultar precio"`.
2. **Editar precios o agregar productos:** Modifica el arreglo `PRODUCTS`.
3. **Actualizar mapa de tienda:** En `index.html`, reemplaza la URL del `<iframe>` dentro de `.map-card` por el enlace *Insertar un mapa* de Google Maps de tu dirección exacta.

## Cómo publicar gratis en GitHub Pages

1. Crea un repositorio público en [GitHub](https://github.com/) (por ejemplo `montech-web`).
2. Sube todos los archivos de esta carpeta al repositorio (mediante `git push` o arrastrando los archivos en **Add file → Upload files**).
3. Entra a **Settings → Pages**.
4. En **Source**, selecciona **Deploy from a branch**, rama **`main`** y carpeta **`/ (root)`**, luego haz clic en **Save**.
5. En 1 a 2 minutos tu web estará publicada en `https://TU_USUARIO.github.io/montech-web/`.
=======
# MONTECH-PROTOTIPO
>>>>>>> 2d93b080e9aa8c5795b966a730fc0e668fc82f3f
