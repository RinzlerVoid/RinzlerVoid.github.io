# NEKRONEX — auditoría de localización

Fecha: 2 de diciembre de 2026

## Alcance comprobado

- Idiomas configurados: español (`es`), inglés (`en`), portugués brasileño (`pt`), alemán (`de`), francés (`fr`) e indonesio (`id`).
- Catálogo central después de los cambios: 817 claves por idioma.
- Claves `data-i18n` encontradas en las páginas HTML: 463 claves distintas.
- Las páginas de colaboradores utilizan un catálogo independiente (`js/partner-translations.js`) y atributos `data-partner-i18n`.

## Cambios incluidos en esta entrega

- Rediseño completo de `/premium/` como catálogo editorial de planes: se eliminó el hero publicitario y el monograma ornamental; los planes se muestran como filas de servicio con precio, duración y consulta.
- Se retiraron los textos «Hazlo tuyo» y «Elige el plan que mejor se adapta a tu comunidad» de la página Premium.
- Se conservaron los importes y periodos: Custom — USD 3.99 / 30 días; Pro — USD 7.99 / 90 días; Elite — USD 24.99 / 365 días.
- Se dejó explícito que esta página no procesa pagos ni activa licencias.
- VELTRIX aparece como «Desactivado temporalmente» en la ficha y en la tarjeta de inicio.
- SYNVEX conserva el estado «En desarrollo».
- Se añadieron traducciones específicas de Premium y de las secciones principales de inicio en los seis idiomas.
- Se corrigió el orden de fallback del traductor: ahora un texto ausente en un idioma adicional toma el español como respaldo, en lugar de heredar inglés por encima del español.
- Se actualizaron las versiones de caché de los scripts compartidos.

## Revisión automatizada pendiente de revisión humana

Se compararon los valores de las 463 claves HTML con el catálogo inglés. Tras excluir nombres de marca y términos técnicos habituales, estas claves siguen coincidiendo exactamente con inglés y requieren revisión para confirmar si deben traducirse o conservarse como términos propios:

| Idioma | Claves señaladas |
|---|---:|
| Español | 7 |
| Portugués brasileño | 11 |
| Alemán | 17 |
| Francés | 16 |
| Indonesio | 189 |

La cifra de indonesio se concentra especialmente en documentación de productos, comandos, textos legales y soporte. Los comandos, nombres de producto y términos técnicos pueden ser correctos en inglés; los párrafos explicativos y legales no deben considerarse traducidos por el solo hecho de tener una clave.

## Pendiente para declarar la web completamente localizada

1. Completar y revisar la documentación de Dashboard, KRYVEX, NEXORA, VELTRIX y Community Manager en indonesio.
2. Traducir y someter a revisión humana las páginas de privacidad y términos en indonesio antes de publicarlas como textos legales definitivos.
3. Revisar textos incrustados directamente en HTML/JavaScript que no usan `data-i18n`, incluidos accesibilidad, etiquetas de galería y algunos enlaces de navegación.
4. Hacer una pasada visual real en navegador por cada ruta e idioma, en escritorio y móvil.

## Validaciones realizadas

- `node --check js/app.js` — correcto.
- `node --check js/translations.js` — correcto.
- `node --check js/partner-translations.js` — correcto.
- Comprobación de presencia de las claves nuevas de Premium en los seis idiomas — correcta.
- No se pudo completar una captura automatizada de Chromium en este entorno; el renderizado visual final debe comprobarse localmente antes de publicar.
