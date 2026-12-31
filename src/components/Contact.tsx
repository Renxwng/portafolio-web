import { useState } from 'react'
import type { FormEvent } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

export function Contact() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '')
    const email = String(form.get('email') ?? '')
    const subject = String(form.get('subject') ?? '')
    const message = String(form.get('message') ?? '')
    const body = `Nombre: ${name}%0AEmail: ${email}%0A%0A${encodeURIComponent(message)}`
    setStatus('Abriendo tu cliente de correo...')
    window.location.href = `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent(subject)}&body=${body}`
  }

  return (
    <section id="contacto" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">Contacto</p>
        <h2 className="mt-3 text-3xl font-bold text-[#17324D] sm:text-4xl">Hablemos</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
          <div className="space-y-4 text-sm text-[#4A6783]">
            <a href={`mailto:${portfolioData.profile.email}`} className="flex min-h-11 items-center gap-3"><Mail size={18} className="text-[#2563EB]" /> {portfolioData.profile.email}</a>
            <a href={`tel:${portfolioData.profile.phone.replaceAll(' ', '')}`} className="flex min-h-11 items-center gap-3"><Phone size={18} className="text-[#2563EB]" /> {portfolioData.profile.phone}</a>
            <p className="flex min-h-11 items-center gap-3"><MapPin size={18} className="text-[#2563EB]" /> {portfolioData.profile.location}</p>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input required name="name" placeholder="Nombre" aria-label="Nombre" className="min-h-11 w-full rounded-lg border border-[#C6D9EA] bg-white px-4 text-sm text-[#17324D] placeholder:text-[#7B92A8] focus:border-[#2563EB]" />
              <input required type="email" name="email" placeholder="Email" aria-label="Email" className="min-h-11 w-full rounded-lg border border-[#C6D9EA] bg-white px-4 text-sm text-[#17324D] placeholder:text-[#7B92A8] focus:border-[#2563EB]" />
            </div>
            <input required name="subject" placeholder="Asunto" aria-label="Asunto" className="min-h-11 w-full rounded-lg border border-[#C6D9EA] bg-white px-4 text-sm text-[#17324D] placeholder:text-[#7B92A8] focus:border-[#2563EB]" />
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Mensaje"
              aria-label="Mensaje"
              onInput={(event) => {
                const textarea = event.currentTarget
                textarea.style.height = 'auto'
                textarea.style.height = `${textarea.scrollHeight}px`
              }}
              className="min-h-32 w-full resize-none overflow-hidden rounded-lg border border-[#C6D9EA] bg-white px-4 py-3 text-sm text-[#17324D] placeholder:text-[#7B92A8] focus:border-[#2563EB]"
            />
            <button type="submit" className="min-h-11 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]">Enviar mensaje</button>
            <p className="text-sm text-[#526A82]">
              Se abrirá un borrador en tu cliente de correo. El envío y la conservación del mensaje dependen de tu proveedor; evita incluir datos sensibles.
            </p>
            {status && <p className="text-sm text-[#2563EB]" role="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
