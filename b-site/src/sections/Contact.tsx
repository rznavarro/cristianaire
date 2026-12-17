import { useState } from 'react'
import { Check, Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Section, TEL, waLink } from './common'
import TextType from '@/components/TextType'
import ClickSpark from '@/components/ClickSpark'
import SpotlightCard from '@/components/SpotlightCard'
import AnimatedContent from '@/components/AnimatedContent'

const input = 'w-full rounded-2xl border border-sky-100 bg-[#F3F8FB] px-4 py-3.5 text-[16px] outline-none transition focus:border-[#0369a1] focus:bg-white focus:ring-4 focus:ring-sky-100'

export default function Contact() {
  const [err, setErr] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('website')) return // honeypot
    const name = String(f.get('name') ?? '').trim()
    const email = String(f.get('email') ?? '').trim()
    const subject = String(f.get('subject') ?? '').trim()
    const message = String(f.get('message') ?? '').trim()
    const errors: Record<string, string> = {}
    if (name.length < 2) errors.name = 'Escribe tu nombre.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Escribe un correo válido.'
    if (message.length < 5) errors.message = 'El mensaje debe tener al menos 5 caracteres.'
    setErr(errors)
    if (Object.keys(errors).length) return
    // Sin claves de EmailJS aún: el mensaje se envía por WhatsApp con los datos precargados.
    const text = `Hola, soy ${name} (${email}).${subject ? ` Asunto: ${subject}.` : ''} ${message}`
    window.open(waLink(text), '_blank', 'noopener')
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <Section id="contacto" eyebrow="Habla con nosotros" title={<TextType text="Cotiza sin costo" typingSpeed={70} showCursor cursorCharacter="|" startOnVisible />}>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <AnimatedContent distance={40} duration={0.8}>
          <form onSubmit={submit} noValidate className="rounded-3xl border border-sky-100 bg-white p-7 md:p-9">
            <h3 className="font-[Inter_Tight_Variable] text-2xl font-bold tracking-tight">Envíanos un mensaje</h3>
            <p className="mt-1 text-[15px] text-[#55606a]">Completa los campos y te respondemos a la brevedad.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Nombre</span>
                <input name="name" autoComplete="name" className={input} placeholder="Tu nombre" aria-invalid={!!err.name} />
                {err.name && <span className="mt-1 block text-sm text-red-600">{err.name}</span>}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Correo</span>
                <input name="email" type="email" autoComplete="email" className={input} placeholder="tu@correo.cl" aria-invalid={!!err.email} />
                {err.email && <span className="mt-1 block text-sm text-red-600">{err.email}</span>}
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-medium">Asunto <span className="font-normal text-[#55606a]">(opcional)</span></span>
                <input name="subject" className={input} placeholder="Ej: aire de camión sin frío" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-medium">Mensaje</span>
                <textarea name="message" rows={4} className={input} placeholder="Cuéntanos qué equipo es y qué le pasa" aria-invalid={!!err.message} />
                {err.message && <span className="mt-1 block text-sm text-red-600">{err.message}</span>}
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            </div>
            <ClickSpark sparkColor="#38bdf8" sparkCount={10}>
              <button type="submit" className="mt-6 inline-flex h-14 items-center justify-center rounded-full bg-[#0369a1] px-8 text-[16px] font-semibold text-white transition hover:bg-[#075985] active:scale-[0.98]">
                Enviar mensaje
              </button>
            </ClickSpark>
            <div aria-live="polite" className="mt-4 text-[15px] text-[#0369a1]">
              {sent && 'Listo: se abrió WhatsApp con tu mensaje para enviarlo.'}
            </div>
          </form>
        </AnimatedContent>

        <div className="grid gap-4 content-start">
          <AnimatedContent distance={40} duration={0.8} delay={0.1}>
            <SpotlightCard theme="light" spotlightColor="rgba(14,165,233,0.16)" className="rounded-3xl border border-sky-100 bg-white p-7">
              <h3 className="font-[Inter_Tight_Variable] text-xl font-bold tracking-tight">Escríbenos o llámanos</h3>
              <div className="mt-5 grid gap-3">
                <a href={waLink()} className="flex items-center gap-3 rounded-2xl bg-[#0369a1] px-5 py-4 font-semibold text-white transition hover:bg-[#075985]">
                  <MessageCircle className="size-5" aria-hidden /> WhatsApp +56 9 5667 2657
                </a>
                <a href={TEL} className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-[#F3F8FB] px-5 py-4 font-semibold transition hover:bg-sky-50">
                  <Phone className="size-5 text-[#0369a1]" aria-hidden /> Llamar ahora
                </a>
              </div>
              <ul className="mt-6 grid gap-3 text-[15.5px] text-[#55606a]">
                <li className="flex gap-3"><Clock className="size-5 shrink-0 text-[#0369a1]" aria-hidden /> Lunes a sábado, 9:00 a 18:00 hrs</li>
                <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-[#0369a1]" aria-hidden /> Los Ángeles, región del Biobío</li>
              </ul>
            </SpotlightCard>
          </AnimatedContent>
          <AnimatedContent distance={40} duration={0.8} delay={0.2}>
            <div className="rounded-3xl border border-sky-100 bg-white p-7">
              <h3 className="font-[Inter_Tight_Variable] text-xl font-bold tracking-tight">¿Por qué elegirnos?</h3>
              <ul className="mt-4 grid gap-3 text-[15.5px] text-[#55606a]">
                {['Más de 10 años de experiencia', 'Diagnóstico preciso y presupuesto sin costo', 'Atención en taller y en terreno', 'Garantía en nuestros trabajos'].map((t) => (
                  <li key={t} className="flex gap-3"><Check className="size-5 shrink-0 text-[#0369a1]" aria-hidden /> {t}</li>
                ))}
              </ul>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </Section>
  )
}
