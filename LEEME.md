# Guía de campo — Parque del Bicentenario

Revista HTML con estética A2 y lectura como libro anillado de doble página.

## Abrir la guía

Abrí `index.html` con Chrome o Edge. Para que las fotografías, la taxonomía y los sonidos se consulten correctamente, conviene usar un servidor local:

```powershell
cd "D:\Documentos\Parques\Bicentenario\Guia_Campo_HTML"
python -m http.server 4173
```

Después, visitá `http://127.0.0.1:4173`.

## Controles

- Flechas laterales, teclado ←/→ o gesto horizontal: cambiar de doble página.
- **Índice**: saltar a cualquier sección.
- **Contenido**: abre el índice y la referencia de estados de conservación.

## Archivos editables

- `species-data.js`: especies, nombres, tamaños, procedencia y observaciones taxonómicas para mantenimiento técnico.
- `app.js`: orden de páginas, matriz estacional, comportamiento y consultas a iNaturalist.
- `styles.css`: identidad visual, formato del libro, anillado y animaciones.
- `index.html`: estructura general, barra de herramientas y plantillas.

## Datos externos y pendientes

Las fotografías se consultan en iNaturalist al abrir la guía. El botón de sonido solo aparece cuando se encuentra una grabación real asociada; no se muestra en reptiles. El mapa, las rutas y los sectores son las láminas demostrativas aprobadas hasta incorporar el relevamiento real. Los tamaños, la presencia local y los estados de conservación deberán validarse antes de publicar.
