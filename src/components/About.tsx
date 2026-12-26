import { portfolioData } from '../data/portfolioData'

export function About() {
  return (
    <section id="sobre-mi" className="border-y border-[#E3EDF7] bg-[#F7FAFD] py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">Sobre mí</p>
        <div className="mt-5 grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-3xl font-bold text-[#17324D] sm:text-4xl">Ingeniería con enfoque práctico y humano.</h2>
          <div className="space-y-4 text-[#4A6783] leading-7">
            {portfolioData.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </div>
    </section>
  )
}
