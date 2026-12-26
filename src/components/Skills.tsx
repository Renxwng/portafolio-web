import { portfolioData } from '../data/portfolioData'

export function Skills() {
  return (
    <section id="habilidades" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">Competencias</p>
        <h2 className="mt-3 text-3xl font-bold text-[#17324D] sm:text-4xl">Habilidades</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((group) => (
            <article key={group.category} className="rounded-xl border border-[#D8E6F3] bg-[#F7FAFD] p-5">
              <h3 className="font-semibold text-[#17324D]">{group.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => <span key={item} className="rounded-md bg-[#E6F0FF] px-2.5 py-1.5 text-xs text-[#315B84]">{item}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-[#D8E6F3] p-5">
            <h3 className="font-semibold text-[#17324D]">Habilidades blandas</h3>
            <p className="mt-3 text-sm leading-7 text-[#4A6783]">{portfolioData.softSkills.join(' · ')}</p>
          </article>
          <article className="rounded-xl border border-[#D8E6F3] p-5">
            <h3 className="font-semibold text-[#17324D]">Idiomas</h3>
            <p className="mt-3 text-sm leading-7 text-[#4A6783]">{portfolioData.languages.map((language) => `${language.name}: ${language.level}`).join(' · ')}</p>
          </article>
        </div>
      </div>
    </section>
  )
}
