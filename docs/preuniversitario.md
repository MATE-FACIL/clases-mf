# Matemática preuniversitaria

La página https://pre.matefacilacademy.org (ruta `/preuniversitario` del proyecto) integra MF-A-Nivelacion.docx y MF-B-Academia.docx. El primer recorrido parte de operaciones, porcentajes y planteamiento. El segundo usa guías y simulacros. Comparten los planes de 8, 10 y 16 horas o más, la información para familias, universidades y preguntas frecuentes. La distribución de horas se coordina con el estudiante.

De MF-Pre.zip se conservan los seis motivos de consulta de los bocetos A y B, el reto interactivo y el video servido por separado. Los enlaces de WhatsApp incluyen el objetivo del plan. El usuario adjunta sus archivos en el chat.

Cada clic en un enlace de WhatsApp y cada envío válido del formulario emite el evento local `mf:whatsapp` en `window` con los campos `pagina`, `boton` y `recorrido`. No incluye datos de contacto. La página no envía el evento a un proveedor de analítica. El clic no confirma que se haya enviado un mensaje.

## Fotografías ilustrativas

El generador de imágenes integrado de Codex creó una cuadrícula de cuatro escenas ficticias. Los encuadres se exportaron como WebP de 620 × 620 en `public/preuniversitario/` en este orden: `postulante.webp`, `base.webp`, `academia.webp` y `familia.webp`. La imagen para redes se genera con `pnpm og` sobre la página compilada.

### Instrucción de generación

Create one high-resolution square photographic contact sheet, a strict 2 by 2 grid, four equal square photos edge to edge, NO borders, no gutters, no captions. Professional editorial campaign for a Peruvian online university entrance exam math tutoring service. Photorealistic, candid, charming Peruvian Latin American people with dark hair, real skin texture, soft natural window light, cozy modern study spaces. Consistent art direction in EVERY frame: deep royal purple #452778 clothing, violet #6c32d9 details, warm gold #ffca29 books and school supplies, soft lavender accents, neutral off-white furnishings. Eye-level 50mm photography. Subjects are university applicants age 18-20, NOT children. All faces fully inside their own frame, with headroom. Keep faces in upper middle, suitable for responsive website crops. No logos, visible text, watermarks, banners or writing on walls. Four distinct moments.
TOP LEFT: main hero shot. An 18 year old smiling Peruvian woman with long dark wavy hair and modern over-ear lavender headphones in a violet knitted pullover at home, actively watching a live class on laptop while writing with a pencil on her math notebook. Seen front three quarter view. The back of the open laptop is visible in bottom left, stack of golden yellow books beside it. Her happy attentive face at center. 
TOP RIGHT: Peruvian 19 year old young man with wavy black hair wearing a deep purple hoodie working on paper at an exam prep study desk, leaning forward concentrating, notebook with fractions, yellow pencil and books. His eyes a third from top.
BOTTOM LEFT: Two 19 year old Peruvian university applicants in a bright academy library reviewing a printed multiple choice mock exam, foreground a young woman with glasses, ponytail and lavender sweater in focus pointing with a yellow pencil at the practice sheet, her male classmate in navy at the side. Frame both faces close together near center, not looking at camera.
BOTTOM RIGHT: A middle aged mother in a violet blouse and her 18 year old son in a golden mustard sweatshirt reviewing his university application preparation together on a laptop, sitting side by side at kitchen table, proud supportive smiles, faces close to each other, slightly above center. Candid and natural.
