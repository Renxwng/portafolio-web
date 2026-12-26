import { ExternalLink } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export function Certifications() {
  return (
    <section id="certificaciones" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">Aprendizaje continuo</p>
        <h2 className="mt-3 text-3xl font-bold text-[#17324D] sm:text-4xl">Cursos y certificaciones</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {portfolioData.certifications.map((item) => (
            <article key={item.name} className="rounded-xl border border-[#D8E6F3] bg-[#F7FAFD] p-5">
              <h3 className="font-semibold text-[#17324D]">{item.name}</h3>
              <p className="mt-2 text-sm text-[#4A6783]">{item.institution} · {item.year}</p>
              <p className="mt-2 text-xs text-[#718BA3]">Estado: {item.credential}</p>
              {item.url ? (
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]">
                  Ver credencial <ExternalLink size={16} />
                </a>
              ) : (
                <p className="mt-4 text-sm text-[#526A82]">Enlace de credencial no proporcionado</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
