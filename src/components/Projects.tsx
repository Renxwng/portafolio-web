import { Code2, ExternalLink } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export function Projects() {
  return (
    <section id="proyectos" className="border-y border-[#E3EDF7] bg-[#F7FAFD] py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">Trabajo seleccionado</p>
        <h2 className="mt-3 text-3xl font-bold text-[#17324D] sm:text-4xl">Proyectos</h2>
        {portfolioData.projects.length === 0 && (
          <p className="mt-8 rounded-xl border border-[#D8E6F3] bg-white p-6 text-sm text-[#4A6783]">
            La sección de proyectos se actualizará cuando se incorporen proyectos reales de experiencia académica o profesional.
          </p>
        )}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {portfolioData.projects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-xl border border-[#D8E6F3] bg-white">
              <img src={project.image} alt={`Vista previa de ${project.title}`} className="aspect-video w-full object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-[#17324D]">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#4A6783]">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => <span key={item} className="rounded-md bg-[#E6F0FF] px-2 py-1 text-xs text-[#315B84]">{item}</span>)}
                </div>
                <div className="mt-5 flex flex-wrap gap-4">
                  <a href={project.repository} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white"><Code2 size={17} /> Código</a>
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#2563EB]">Demo <ExternalLink size={16} /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
