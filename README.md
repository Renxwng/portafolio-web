# Portafolio Profesional — Ingeniería Civil Informática

## 1. Objetivo del Proyecto
Desarrollar un portafolio web profesional, responsivo y de alto rendimiento que presente el perfil, competencias, formación, certificaciones y proyectos de un/a Ingeniero/a Civil Informático/a. El sitio debe proyectar solidez técnica, claridad en la UX/UI, adaptarse sin errores visuales a cualquier tamaño de pantalla y facilitar el contacto directo con reclutadores y clientes.

## 2. Arquitectura y Stack Tecnológico
- **Frontend:** React 18+ con Vite y TypeScript (o JavaScript ES6+).
- **Estilos:** Tailwind CSS con enfoque **Mobile-First**.
- **Iconografía y Animaciones:** Lucide React + Framer Motion (transiciones sutiles y respetuosas con `prefers-reduced-motion`).
- **Gestión de Datos:** Archivo centralizado `src/data/portfolioData.ts` (o `.json`) para facilitar actualizaciones sin tocar la lógica de los componentes.
- **Backend / Base de Datos:** No requerido (arquitectura JAMstack / estática).
- **Formulario de Contacto:** Usa `mailto:` para abrir un borrador en el cliente de correo de la persona visitante. El sitio no recibe ni almacena esos mensajes; la transmisión y conservación dependen del cliente y proveedor de correo. No se deben incluir datos sensibles.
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
4. **Contacto:** El formulario actual abre un borrador mediante `mailto:` y no requiere API keys. Si se reemplaza por EmailJS o Web3Forms, revisar primero el tratamiento y la retención de datos del proveedor y configurar sus credenciales según su documentación.
5. **Pruebas Responsivas y QA:**
   - Probar en DevTools del navegador en los anchos `375px` (móvil), `768px` (tablet), `1024px` (laptop pequeña) y `1440px` (monitor).
   - Verificar que no exista scroll horizontal inesperado.
   - Comprimir imágenes (`.webp`) y validar que todos los enlaces externos y la descarga del CV funcionen.
6. **Producción:** Push a rama `main` en GitHub -> despliegue automático en Vercel.

## 7. Instrucciones para Ejecutar Localmente

### Prerrequisitos
- Node.js (`20.19.0` o superior; `22.12.0` o superior)
- npm o pnpm

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/Renxwng/portafolio-web.git
cd portafolio-web

# Instalar dependencias
npm install
```

### Ejecutar en desarrollo
```bash
npm run dev
```

Vite mostrará una URL local, normalmente `http://localhost:5173`. El servidor se reiniciará automáticamente al guardar cambios.

### Validar y crear una compilación de producción
```bash
# Ejecutar el linter
npm run lint

# Crear la versión optimizada
npm run build

# Previsualizar la compilación localmente
npm run preview
```

La compilación se genera en la carpeta `dist/`. Para abrirla en el navegador, usa la URL que muestra `npm run preview`, normalmente `http://localhost:4173`.

> Nota: si instalas una dependencia nueva con `npm install`, vuelve a ejecutar `npm run build` antes de desplegar.

## 8. Despliegue en Vercel

### Despliegue desde GitHub

1. Crea una cuenta o inicia sesión en [Vercel](https://vercel.com).
2. Haz clic en **Add New... > Project**.
3. Conecta tu cuenta de GitHub y selecciona `Renxwng/portafolio-web`.
4. Deja activada la detección automática de Vite o configura manualmente:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Haz clic en **Deploy**.

Vercel generará una URL de producción al finalizar el despliegue. Cada `git push` a la rama configurada iniciará automáticamente un despliegue nuevo.

### Despliegue manual desde la terminal

```bash
npm install -g vercel
vercel login
vercel
```

Sigue las preguntas de Vercel para asociar el proyecto. Para subir directamente una versión de producción:

```bash
npm run build
vercel --prod
```

### Variables de entorno

Si después integras Web3Forms o EmailJS, agrega las claves necesarias desde:

**Vercel Dashboard > Proyecto > Settings > Environment Variables**

Luego selecciona los entornos correspondientes (`Production`, `Preview` y/o `Development`) y vuelve a desplegar el proyecto. Nunca subas claves privadas ni archivos `.env` con secretos a GitHub.


## Calidad, Estándares y Seguridad

El desarrollo de este portafolio se alinea de forma práctica con los siguientes estándares internacionales y medidas de mitigación de vulnerabilidades:

### Estándares de Calidad Aplicados
- **ISO/IEC 25010 (Calidad del producto de software):**
  - *Usabilidad y responsividad:* Diseño *mobile-first* adaptable a móvil, tablet y escritorio sin scroll horizontal ni desbordes.
  - *Eficiencia de desempeño:* Carga optimizada, uso de assets livianos (`.svg`, `.webp`) y mínimo JavaScript innecesario.
  - *Mantenibilidad:* Código modular en `src/components/` y datos centralizados en `src/data/`, verificado con `oxlint` (`.oxlintrc.json`) y TypeScript (`tsconfig.json`).
- **ISO/IEC 40500 / WCAG (Accesibilidad web):**
  - HTML semántico (`<header>`, `<main>`, `<section>`, `<footer>`), buen contraste de color, atributos `alt` descriptivos en imágenes y navegación por teclado.
- **IEEE 29119 / IEEE 29148 (Requisitos y QA):**
  - Uso de este `README.md` como especificación base del proyecto y ejecución de checklist de pruebas (vistas responsivas, enlaces externos, descarga del CV y formulario) antes de publicar en Vercel.

### Seguridad y Prevención de Vulnerabilidades
- **Enlaces externos seguros (*Reverse Tabnabbing*):** Todo enlace externo con `target="_blank"` (cursos, certificaciones, repositorios) debe incluir `rel="noopener noreferrer"`.
- **Prevención de XSS:** Evitar el uso de `dangerouslySetInnerHTML` y validar que las URLs externas comiencen con `https://`.
- **Protección del formulario de contacto (Spam y Bots):**
  - Incluir un campo oculto *honeypot* (o captcha ligero como Cloudflare Turnstile) para filtrar envíos automatizados.
  - Validar los campos en el cliente antes del envío.
- **Gestión de credenciales y variables de entorno:**
  - Mantener el archivo `.env` incluido en `.gitignore` para evitar filtraciones en GitHub.
  - En Vite, toda variable con prefijo `VITE_` es pública en el build final (`dist/`); **nunca** almacenar contraseñas ni claves privadas de servidor en el frontend.
- **Privacidad de datos personales:**
  - En la web y en `public/Renata_Antequiera_Rojas_cv.pdf`, publicar únicamente información profesional (ciudad/país, correo de contacto, LinkedIn/GitHub), evitando exponer RUT, dirección exacta o fecha de nacimiento completa.
- **Auditoría de dependencias y transporte:**
  - Revisar vulnerabilidades conocidas periódicamente ejecutando `npm audit`.
  - Vercel sirve el sitio bajo **HTTPS**, protegiendo la conexión entre el navegador y el sitio. Esto no garantiza la seguridad ni la privacidad del correo enviado después mediante `mailto:`.

### Checklist de Calidad antes de hacer `git push` a `main`
- [ ] Probar visualización en `375px` (móvil), `768px` (tablet), `1024px` y `1440px` (escritorio) sin scroll horizontal.
- [ ] Verificar que todos los enlaces externos abran correctamente con `rel="noopener noreferrer"`.
- [ ] Confirmar la descarga de `public/Renata_Antequiera_Rojas_cv.pdf`.
- [ ] Ejecutar `npm run build` y `npm audit` sin errores críticos.
> El directorio `dist/` y los archivos `.env` se excluyen de Git. Vercel genera `dist/` durante la compilación; puedes compartir una plantilla sin secretos mediante `.env.example`.