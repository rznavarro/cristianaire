import { useEffect, useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { TEL, waLink } from './common'

/** Barra superior compacta (tras el hero) + WhatsApp flotante + barra de llamada en móvil */
export default function Floating() {
  const [past, setPast] = useState(false)
  useEffect(() => {
    const f = () => setPast(window.scrollY > window.innerHeight * 0.85)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[150] hidden border-b border-sky-100 bg-white/80 backdrop-blur-xl transition-transform duration-500 md:block ${past ? 'translate-y-0' : '-translate-y-full'}`}
        aria-hidden={!past}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-8">
          <a href="#inicio" className="font-[Inter_Tight_Variable] text-xl font-bold tracking-tight" tabIndex={past ? 0 : -1}>cristianaire</a>
          <nav className="flex gap-7 text-[15px] font-medium text-[#0B1217]/80">
            {[['Servicios', '#servicios'], ['Equipos', '#equipos'], ['Galería', '#galeria'], ['Contacto', '#contacto']].map(([t, h]) => (
              <a key={t} href={h} tabIndex={past ? 0 : -1} className="transition hover:text-[#0369a1]">{t}</a>
            ))}
          </nav>
          <a href={waLink()} tabIndex={past ? 0 : -1} className="rounded-full bg-[#0369a1] px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#075985]">Cotizar</a>
        </div>
      </header>

      <a href={waLink()} aria-label="Escríbenos por WhatsApp" className="fixed bottom-24 right-5 z-[140] grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/20 transition hover:scale-105 md:bottom-6">
        <MessageCircle className="size-7" aria-hidden />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-[130] flex gap-3 border-t border-sky-100 bg-white/90 p-3 backdrop-blur-xl md:hidden">
        <a href={TEL} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-sky-100 bg-white font-semibold"><Phone className="size-5 text-[#0369a1]" aria-hidden /> Llamar</a>
        <a href={waLink()} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0369a1] font-semibold text-white">Cotizar</a>
      </div>
    </>
  )
}
