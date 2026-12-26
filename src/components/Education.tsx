import { GraduationCap } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export function Education() {
  return (
    <section id="formacion" className="border-y border-[#E3EDF7] bg-[#F7FAFD] py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">Trayectoria académica</p>
        <h2 className="mt-3 text-3xl font-bold text-[#17324D] sm:text-4xl">Formación</h2>
        <div className="mt-8">
          {portfolioData.education.map((item) => (
            <article key={item.degree} className="flex gap-4 rounded-xl border border-[#D8E6F3] bg-white p-5 sm:p-6">
              <GraduationCap className="mt-1 shrink-0 text-[#2563EB]" size={24} />
              <div>
                <h3 className="font-semibold text-[#17324D]">{item.degree}</h3>
                <p className="mt-1 text-sm text-[#2563EB]">{item.institution} · {item.period}</p>
                <p className="mt-3 text-sm leading-6 text-[#4A6783]">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
