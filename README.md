# Altavoz Medellín

Plataforma web estática (MVP) desarrollada como ejercicio académico universitario para visibilizar talento emergente, centralizar convocatorias culturales y facilitar el registro de participantes en **Medellín, Colombia**.

> **Nota académica:** Proyecto universitario desarrollado como Producto Mínimo Viable (MVP) para **Altavoz Medellín**.

---

## Objetivo General

Diseñar e implementar un Producto Mínimo Viable (MVP) moderno, responsivo y compatible con **GitHub Pages** que permita presentar la propuesta de valor de **Altavoz Medellín**, recopilar datos mínimos de inscripción de usuarios y ofrecer descarga directa de documentación de apoyo en formato PDF y CSV.

---

## Tecnologías Utilizadas

- **HTML5 Semántico**: Estructura accesible y optimizada para SEO básico.
- **CSS3 (Mobile First)**: Diseño responsivo con Flexbox, CSS Grid, variables CSS y transiciones suaves sin frameworks pesados.
- **JavaScript (Vanilla ES6+)**: Validación de formulario en cliente, persistencia temporal en `localStorage`, exportación dinámica a CSV y animaciones con `IntersectionObserver`.
- **SVG**: Gráficos vectoriales ligeros para logotipo, favicon e ilustración principal.
- **GitHub Pages**: Alojamiento estático gratuito directamente desde el repositorio.

---

## Estructura de Archivos

```text
proyecto/
├── index.html                        # Página principal con todas las secciones del MVP
├── assets/
│   ├── css/
│   │   └── styles.css                # Hoja de estilos Mobile First y diseño responsivo
│   ├── js/
│   │   └── app.js                    # Lógica de navegación, formulario y exportación CSV
│   ├── img/
│   │   ├── favicon.svg               # Ícono de pestaña del navegador
│   │   └── hero-altavoz.svg          # Ilustración vectorial principal de la sección Hero
│   └── docs/
│       ├── inscritos.csv             # Plantilla CSV con estructura oficial y 2 ejemplos
│       ├── afiche.pdf                # Afiche promocional en formato PDF
│       └── documento-simulado.pdf    # Reglamento de participación marcado como DOCUMENTO SIMULADO
└── README.md                         # Documentación técnica y académica del proyecto
```

---

## Instrucciones de Ejecución Local

1. Clona o descarga este repositorio en tu equipo.
2. Abre la carpeta del proyecto en Visual Studio Code (o tu editor preferido).
3. Abre el archivo `index.html` directamente en tu navegador, o usa la extensión **Live Server** para servirlo en `http://127.0.0.1:5500`.
4. Para probar el formulario:
   - Ingresa un nombre, teléfono y correo electrónico.
   - Haz clic en **Guardar registro** para verlo reflejado en la tabla local.
   - Haz clic en **Descargar registros (CSV)** para obtener el archivo actualizado.

---

## Capturas Sugeridas para la Sustentación

1. **Vista Hero (Desktop y Móvil)**: Evidencia del diseño Mobile First y eslogan del proyecto.
2. **Secciones Informativas**: Quiénes Somos, Problema, Misión/Visión y Ubicación en Medellín.
3. **Formulario en Funcionamiento**: Validación de campos y descarga del archivo `.csv` abierto en Excel o Google Sheets.
4. **Sección de Recursos**: Apertura del `afiche.pdf` y `documento-simulado.pdf` en el navegador.
5. **Despliegue en GitHub Pages**: URL pública activa (`https://usuario.github.io/altavoz-medellin/`).

---

## Autor

- **Estudiante / Equipo:** Equipo Altavoz Medellín (Proyecto Universitario)
- **Institución / Asignatura:** Proyecto Académico Digital
- **Ciudad:** Medellín, Antioquia, Colombia

---

## Licencia Académica

Este proyecto se distribuye exclusivamente con **fines académicos y educativos**. Se permite su consulta, adaptación y presentación dentro del contexto universitario citando la autoría correspondiente.
