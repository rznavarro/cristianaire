import { MessageCircle, Phone } from 'lucide-react'
import { TEL, waLink } from './common'

const LINKS = [
  ['Servicios', '#servicios'],
  ['Equipos', '#equipos'],
  ['Clientes', '#clientes'],
  ['Galería', '#galeria'],
  ['Contacto', '#contacto'],
]

export default function Footer() {
  return (
    <footer className="bg-[#0B1217] px-5 pb-28 pt-4 text-slate-300 sm:px-8 md:pb-10">
      <div className="mx-auto max-w-[1200px] border-t border-white/10 pt-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-[Inter_Tight_Variable] text-[clamp(40px,7vw,84px)] font-bold leading-none tracking-[-0.04em] text-white">
              cristian<span className="text-[#38bdf8]">aire</span>
            </p>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed">Aire acondicionado para vehículos y maquinaria en Los Ángeles, región del Biobío.</p>
          </div>
          <nav aria-label="Pie de página">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white">Navegación</p>
            <ul className="grid gap-2.5 text-[15px]">
              {LINKS.map(([t, h]) => (
                <li key={t}><a href={h} className="transition hover:text-white">{t}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white">Contacto</p>
            <ul className="grid gap-2.5 text-[15px]">
              <li><a href={TEL} className="inline-flex items-center gap-2 transition hover:text-white"><Phone className="size-4" aria-hidden /> +56 9 5667 2657</a></li>
              <li><a href={waLink()} className="inline-flex items-center gap-2 transition hover:text-white"><MessageCircle className="size-4" aria-hidden /> WhatsApp</a></li>
              <li>Lun–Sáb · 9:00 a 18:00 hrs</li>
            </ul>
          </div>
        </div>
        <p className="mt-12 text-[13px] text-slate-500">© 2026 cristianaire · Los Ángeles, Chile</p>
      </div>
    </footer>
  )
}
