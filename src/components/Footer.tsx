import { Code2, Link } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-[#D8E6F3]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-[#526A82] sm:flex-row sm:items-center sm:justify-between">
        <p>© {currentYear} {portfolioData.profile.name}</p>
        <div className="flex gap-3">
          {portfolioData.profile.github && <a href={portfolioData.profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex min-h-11 min-w-11 items-center justify-center"><Code2 size={18} /></a>}
          {portfolioData.profile.linkedin && <a href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex min-h-11 min-w-11 items-center justify-center"><Link size={18} /></a>}
        </div>
      </div>
    </footer>
  )
}
