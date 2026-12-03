# AURA E&B · Sistema de diseño

Tienda de dermocosmética en Neiva. La venta se cierra por WhatsApp.
La sensación buscada es **calma clínica con calidez**: verde petróleo profundo,
crema y un dorado sobrio. La fuente de verdad son las variables de `:root`
en `site.css` (inicio) y `product.css` (ficha); las páginas usan esos nombres, nunca valores sueltos.

> Documentado a partir del sitio actual. No se comparó con otros sitios (UXKIN no está conectado).

## Color

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#0e4845` | Títulos, botón principal, filtros activos |
| `--deep` | `#103b47` | Bandas oscuras (categorías, confianza, cierre) |
| `--text` | `#344846` | Texto de lectura |
| `--muted` | `#5b6865` | Texto secundario (contraste ≥ 4.5:1 sobre crema) |
| `--gold` | `#b98b45` | **Solo adornos**: líneas, viñetas, bordes, foco |
| `--gold-text` | `#8a6326` | Texto dorado pequeño sobre fondo claro (etiquetas, "eyebrows") |
| `--gold-text` en bandas oscuras | `#d9ae6c` | Se redefine en `.quick-guide`, `.confidence`, `.technology`, `footer` |
| `--gold-text` en el cierre | `#ecca94` | `.closing` (degradado que termina más claro) |
| `--gold-text` sobre menta | `#7a5620` | `.steps`, números de `.how-it-works` |
| Precio anterior | `#6b7471` | Precio tachado (≥ 4.5:1 sobre blanco) |
| `--cream` | `#fbf8f2` | Fondo general |
| `--paper` | `#fffefa` | Hero, tarjetas y secciones claras |
| `--mint` | `#dfebe7` | Sección "Comprar es sencillo" |
| `--blush` | `#f1e6db` | Fondos cálidos puntuales |
| WhatsApp | `#25d366` | Solo el botón flotante de WhatsApp |

No hay modo oscuro.

## Tipografía

- **Playfair Display** (500–700): títulos `h1`–`h3`, precios. Interlineado ~1.0–1.1, tracking `-0.04em`.
- **DM Sans** (400–700): todo lo demás. Cuerpo de 16 px, interlineado 1.5.
- Etiquetas pequeñas ("eyebrow"): DM Sans 700, mayúsculas, tracking `0.15em`, color `--gold-text`.
- En el teléfono ningún texto baja de 11 px; los botones de compra usan 14 px o más.
- Los `button` heredan la fuente (`font: inherit`).

## Espacio y forma

- Secciones: `5.5–7rem` de alto en escritorio, `4–4.5rem` en el teléfono; márgenes laterales `5–12vw`.
- Radio: `99px` para botones y chips; tarjetas y fotos con esquinas rectas.
- Sombras suaves y verdosas solo al pasar el mouse o en elementos flotantes
  (p. ej. `0 18px 35px #1e464012`).

## Componentes

- **Botón principal**: fondo `--ink`, texto blanco, píldora. **Secundario**: borde claro, texto `--ink`.
- **Pedir por WhatsApp**: bloque `--ink` a todo el ancho de la tarjeta; agotado en `#786b62` ("Avisarme cuando llegue").
- **Filtros**: chips con `aria-pressed`; activo en `--ink`.
- **Tarjeta de producto**: foto cuadrada sobre `#f3f5f1`, marca arriba a la izquierda, beneficios con viñeta dorada,
  ficha técnica plegable, precio anterior tachado y precio actual en Playfair. El nombre es un enlace a la ficha.
- **Menú en el teléfono**: logo y fila deslizable de chips en una sola franja fija arriba (sigue visible al bajar).
- **Tarjeta en el teléfono (< 560 px)**: horizontal, foto a la izquierda y datos y precio a la derecha; la ficha técnica
  y el botón van a todo el ancho; la lista de beneficios se oculta (ya está en la ficha técnica).
- **Ficha en el teléfono**: la foto del producto va primero, luego nombre, precio y botón; encabezado fijo.
- **Toques**: chips, filtros y "Ver ficha técnica" miden al menos 44 px de alto.
- **Foco visible**: contorno del navegador o `3px solid --gold`.
- **Saltar al contenido**: primer enlace de cada página, visible solo al usar el teclado.
- **Botón flotante de WhatsApp**: se oculta (y deja de recibir foco) sobre el catálogo y las preguntas frecuentes,
  donde taparía botones propios.

## Imágenes

- **Regla principal: en la web solo van fotos sin texto dentro.** Las infografías con títulos, íconos rotulados
  o listas de beneficios se ven bien en redes, pero en la web el texto queda diminuto, no lo leen los buscadores
  ni los lectores de pantalla, y repite lo que la página ya dice en HTML. Ese contenido va escrito en la página.
- Se permiten las marcas y textos impresos en el envase del producto.
- Tarjeta del catálogo: `assets/products/<id>/card.webp`, cuadrada, fondo limpio, 600 px.
- Ficha: `gallery-N.webp` (fotos de uso y textura, 1200 px) y, en la crema CeraVe, `vertical-N.webp` (9:16, 750 px).
- Formato WebP calidad ~80; siempre con `alt` descriptivo y `loading="lazy"` fuera de la primera pantalla.
- Nada de emojis como íconos; el único ícono es el de WhatsApp (SVG).
