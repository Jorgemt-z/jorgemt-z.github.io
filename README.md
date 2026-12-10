# Portafolio · Jorge Andrés Martínez

🔗 **En vivo:** [jorgemt-z.github.io](https://jorgemt-z.github.io)

Mi portafolio personal: proyectos, forma de trabajo, stack y contacto. Me enfoco en automatización e integraciones con PHP, Laravel y JavaScript.

![Vista previa del portafolio](assets/img/og.png)

## Detalles

- HTML, CSS y JavaScript sin frameworks ni proceso de compilación. Se publica tal cual con GitHub Pages.
- Diseño responsivo, navegación accesible con teclado y animaciones que respetan `prefers-reduced-motion`.
- Diagrama animado en SVG que muestra un flujo de integración (formulario → webhook → n8n → WhatsApp, CRM y reporte).
- Metadatos Open Graph y datos estructurados `Person` (JSON-LD) para que el enlace se vea bien en LinkedIn y WhatsApp.

## Estructura

```
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js        Menú móvil y animaciones al hacer scroll
│   └── img/              Capturas de proyectos, favicon e imagen para redes
└── .nojekyll             Le indica a GitHub Pages que sirva los archivos sin procesarlos
```

## Correr en local

```bash
python -m http.server 8000
# o abre index.html directamente en el navegador
```
