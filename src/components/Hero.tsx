import { Code2, Download, Link } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export function Hero() {
  const { profile } = portfolioData

  return (
    <section id="inicio" className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-4 py-16">
      <div className="max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#2563EB]">Portafolio profesional</p>
        <h1 className="text-4xl font-bold leading-tight text-[#17324D] sm:text-5xl lg:text-6xl">
          {profile.name}
          <span className="mt-2 block text-[#2563EB]">{profile.title}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[#4A6783] sm:text-lg">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.cvUrl} download="Renata__Antequiera_Rojas_CV.pdf" className="flex min-h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]">
            <Download size={18} /> Descargar CV
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-lg border border-[#C6D9EA] px-5 text-sm font-semibold text-[#17324D] transition hover:border-[#2563EB]">
            <Code2 size={18} /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-lg border border-[#C6D9EA] px-5 text-sm font-semibold text-[#17324D] transition hover:border-[#2563EB]">
            <Link size={18} /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
