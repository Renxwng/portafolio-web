# Portafolio Profesional — Ingeniería Civil Informática

## 1. Objetivo del Proyecto
Desarrollar un portafolio web profesional, responsivo y de alto rendimiento que presente el perfil, competencias, formación, certificaciones y proyectos de un/a Ingeniero/a Civil Informático/a. El sitio debe proyectar solidez técnica, claridad en la UX/UI, adaptarse sin errores visuales a cualquier tamaño de pantalla y facilitar el contacto directo con reclutadores y clientes.

## 2. Arquitectura y Stack Tecnológico
- **Frontend:** React 18+ con Vite y TypeScript (o JavaScript ES6+).
- **Estilos:** Tailwind CSS con enfoque **Mobile-First**.
- **Iconografía y Animaciones:** Lucide React + Framer Motion (transiciones sutiles y respetuosas con `prefers-reduced-motion`).
- **Gestión de Datos:** Archivo centralizado `src/data/portfolioData.ts` (o `.json`) para facilitar actualizaciones sin tocar la lógica de los componentes.
- **Backend / Base de Datos:** No requerido (arquitectura JAMstack / estática).
- **Formulario de Contacto:** Integración cliente-servidor mediante **Web3Forms** o **EmailJS** (con `mailto:` como respaldo) para envío directo de correos.
- **Despliegue:** **Vercel** (plan gratuito Hobby con CI/CD conectado a GitHub).

## 3. Estándares de Diseño Responsivo (Móvil, Tablet y Escritorio)
La interfaz **no debe romperse, desbordarse ni superponer elementos** en ningún dispositivo. Todas las vistas deben respetar:
- **Enfoque Mobile-First:** Diseñar primero para pantallas pequeñas (`< 640px`) y escalar progresivamente usando los *breakpoints* de Tailwind:
  - **Móvil:** `< 640px` (base) — 1 columna, menú de navegación tipo hamburguesa/drawer, padding horizontal `px-4`.
  - **Tablet:** `640px – 1024px` (`sm:` / `md:`) — grids de 2 columnas donde corresponda, espaciado equilibrado.
  - **Escritorio:** `> 1024px` (`lg:` / `xl:`) — grids de 2 a 3 columnas, navegación horizontal completa, contenedor centrado con `max-w-6xl mx-auto`.
- **Prevención de desbordes:** Aplicar `overflow-x-hidden` en el contenedor raíz cuando se usen animaciones laterales, usar `min-w-0` en hijos flex/grid, y `break-words` en textos largos o enlaces.
- **Tipografía fluida y legible:** Evitar tamaños fijos excesivos en móvil; usar escalas responsivas (ej. `text-3xl sm:text-4xl lg:text-5xl`).
- **Imágenes y multimedia:** Usar `w-full h-auto object-cover` y `aspect-video` o `aspect-square` para evitar deformaciones al redimensionar.
- **Áreas táctiles:** Botones y enlaces en móvil con tamaño mínimo cómodo para el tacto (idealmente `min-h-[44px]`).

## 4. Secciones Requeridas
1. **Hero / Inicio:** Nombre, título profesional, breve propuesta de valor, enlaces rápidos (GitHub, LinkedIn) y botón para descargar CV en PDF.
2. **Sobre Mí:** Resumen profesional enfocado en resolución de problemas, enfoque de ingeniería y objetivos de carrera.
3. **Habilidades:**
   - *Técnicas:* Agrupadas por categoría (Frontend, Backend, Datos/IA, DevOps/Cloud, Herramientas).
   - *Blandas:* Competencias clave de gestión, liderazgo y trabajo en equipo.
   - *Idiomas:* Nivel según estándar (ej. CEFR: B2, C1, Nativo).
4. **Formación Académica:** Universidad, carrera, año de egreso/titulación y menciones relevantes.
5. **Cursos y Certificaciones:** Lista con institución, año, credencial/ID y **enlace externo verificable** (`target="_blank" rel="noopener noreferrer"`).
6. **Proyectos:** Tarjetas responsivas con imagen/vista previa, descripción del problema y solución, stack tecnológico utilizado, enlace a repositorio (GitHub) y demo en vivo (si aplica).
7. **Contacto:** Formulario funcional (Nombre, Email, Asunto, Mensaje) con validación, feedback de envío y enlaces directos a redes/correo.

## 5. Directrices para la IA (Contexto de Desarrollo)
Cuando generes o modifiques código para este repositorio, sigue estas reglas:
- **Separación de responsabilidades:** Mantén todo el contenido textual, enlaces y listas en `src/data/portfolioData.ts`. Los componentes solo deben consumir esos datos.
- **Diseño limpio y adaptable:** Prioriza jerarquía tipográfica, buen contraste y que cada componente sea 100% responsivo antes de darlo por terminado.
- **Accesibilidad y SEO:** Usa HTML semántico (`<header>`, `<main>`, `<section>`, `<footer>`), etiquetas `alt` en imágenes y metadatos básicos en `index.html`.
- **Código modular:** Crea un componente independiente por cada sección dentro de `src/components/`.

## 6. Métodos de Producción y Flujo de Trabajo
1. **Inicialización:** Crear proyecto con Vite + React + Tailwind.
2. **Data Layer:** Poblar `src/data/portfolioData.ts` con la información real del CV.
3. **Desarrollo Iterativo:** Construir y validar cada sección en orden (`Navbar` -> `Hero` -> `About` -> `Skills` -> `Education` -> `Certifications` -> `Projects` -> `Contact` -> `Footer`).
4. **Integración de Contacto:** Configurar API Key / Service ID en variables de entorno (`.env`) para EmailJS o Web3Forms.
5. **Pruebas Responsivas y QA:**
   - Probar en DevTools del navegador en los anchos `375px` (móvil), `768px` (tablet), `1024px` (laptop pequeña) y `1440px` (monitor).
   - Verificar que no exista scroll horizontal inesperado.
   - Comprimir imágenes (`.webp`) y validar que todos los enlaces externos y la descarga del CV funcionen.
6. **Producción:** Push a rama `main` en GitHub -> despliegue automático en Vercel.

## 7. Instrucciones para Ejecutar Localmente

### Prerrequisitos
- Node.js (v18 o superior)
- npm o pnpm

### Instalación
```bash
# Clonar el repositorio
git clone [https://github.com/Renxwng/portafolio-web.git](https://github.com/Renxwng/portafolio-web.git)
cd portafolio-web

# Instalar dependencias
npm install