export type Project = {
  title: string
  description: string
  stack: string[]
  image: string
  repository: string
  demo: string
}

export type Certification = {
  name: string
  institution: string
  year: string
  credential: string
  url: string
}

export const portfolioData = {
  profile: {
    name: 'Renata Valentina Antequiera Rojas',
    title: 'Ingeniera Civil Informática en formación',
    tagline: 'Estudiante de quinto año de Ingeniería Civil Informática con formación en desarrollo de software y experiencia académica en aplicaciones web, APIs y bases de datos.',
    summary: 'Estudiante de quinto año de Ingeniería Civil Informática con formación en desarrollo de software y experiencia académica en aplicaciones web, APIs y bases de datos. Manejo Python, Java y TypeScript, junto con el uso inicial de Git y herramientas DevOps.',
    email: 'stg.renata@gmail.com',
    location: 'Peñalolén, Santiago',
    github: 'https://github.com/Renxwng',
    linkedin: 'https://www.linkedin.com/in/renata-antequiera-rojas/',
    cvUrl: '/Renata__Antequiera_Rojas_CV.pdf',
    phone: '+56 9 6422 3581',
  },
  about: [
    'Soy estudiante de quinto año de Ingeniería Civil Informática con formación en desarrollo de software y experiencia académica en aplicaciones web, APIs y bases de datos.',
    'Busco integrarme a un equipo tecnológico donde pueda aportar en distintas áreas del desarrollo de software y continuar fortaleciendo mis habilidades técnicas en un entorno profesional.',
  ],
  skills: [
    { category: 'Frontend', items: ['React', 'Angular', 'TypeScript', 'Vite'] },
    { category: 'Backend', items: ['Python', 'Java', 'FastAPI', 'Django'] },
    { category: 'Bases de datos', items: ['SQL', 'PostgreSQL'] },
    { category: 'DevOps y Cloud', items: ['Git', 'GitHub', 'Docker', 'Azure DevOps'] },
    { category: 'Herramientas', items: ['Microsoft 365', 'Figma', 'Linux'] },
  ],
  softSkills: ['Adaptabilidad', 'Comunicación', 'Compromiso', 'Organización', 'Responsabilidad'],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Básico' },
  ],
  education: [{
    institution: 'Universidad San Sebastián',
    degree: 'Ingeniería Civil Informática',
    period: '2022 – Actualidad (2026)',
    detail: 'Quinto año. Formación en desarrollo de software, aplicaciones web, APIs y bases de datos.',
  }, {
    institution: 'Colegio Alcántara de los Altos de Peñalolén',
    degree: 'Educación Básica y Media',
    period: '2009 – 2021',
    detail: 'Enseñanza básica y media.',
  }],
  certifications: [
    { name: 'IT Essentials: PC Hardware and Software', institution: 'Cisco', year: 'Noviembre 2024', credential: 'Finalizado', url: 'https://www.credly.com/badges/50c0340f-62bb-40cb-835e-b01ea84ed0d3/public_url' },
    { name: 'Preparándose para su trayectoria como arquitecto profesional de la nube', institution: 'Google Cloud', year: 'Abril 2025', credential: 'Finalizado', url: 'https://www.skills.google/public_profiles/954ec43f-69d4-4da0-b806-950641c1ed08/badges/14602971' },
    { name: 'Aspectos básicos de Google Cloud: Infraestructura principal', institution: 'Google Cloud', year: 'Abril 2025', credential: 'Finalizado', url: 'https://www.skills.google/public_profiles/954ec43f-69d4-4da0-b806-950641c1ed08/badges/14678654' },
    { name: 'Taller Figma', institution: 'Desafío Latam', year: 'Abril 2025', credential: 'Finalizado', url: 'https://cursos.desafiolatam.com/certificates/lcazwszl0s' },
    { name: 'CCNA: Fundamentos de Conmutación, Enrutamiento y Redes Inalámbricas', institution: 'Cisco', year: 'Noviembre 2025', credential: 'Finalizado', url: 'https://www.credly.com/badges/c4712728-2b85-4c51-bd6c-7b3955f9b5b8/public_url' },
    { name: 'Profesional en Diseño Empresarial', institution: 'IBM', year: 'Octubre 2025', credential: 'Finalizado', url: 'https://www.credly.com/badges/c942a1cc-c866-46ef-82bd-dfe258336cdf/public_url' },
    { name: 'Fundamentos de Linux', institution: 'Cisco', year: 'Mayo 2026', credential: 'Finalizado', url: 'https://www.credly.com/badges/241ed8b2-77a0-4f66-a142-19be2fa54acd/public_url' },
  ] satisfies Certification[],
  projects: [] as Project[],
}
