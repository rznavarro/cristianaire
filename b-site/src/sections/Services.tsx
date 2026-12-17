import { useCallback, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { Section, waLink } from './common'
import ConcaveCarousel from '@/components/ConcaveCarousel'
import GradientText from '@/components/GradientText'
import FadeContent from '@/components/FadeContent'

const base = import.meta.env.BASE_URL

const SERVICES = [
  { f: 'diagnostico', t: 'Diagnóstico de AC', d: 'Revisión completa: compresor, condensador, evaporador, termostato y circuito de refrigeración. Encontramos la falla de raíz.', tag: 'Todos los vehículos', alt: 'Técnico conectando un escáner de diagnóstico a un vehículo con el capó abierto' },
  { f: 'carga-gas', t: 'Carga de gas refrigerante', d: 'Recarga con gas R134a o R1234yf según el modelo. Verificamos presiones y revisamos posibles pérdidas antes de cargar.', tag: 'Rápido y preciso', alt: 'Manómetros conectados al sistema de aire acondicionado de un vehículo' },
  { f: 'fugas', t: 'Reparación de fugas', d: 'Detección y sellado de fugas en mangueras, empalmes, válvulas y conexiones del circuito.', tag: 'Garantía incluida', alt: 'Técnico buscando una fuga en una conexión del circuito con una linterna especial' },
  { f: 'mantencion', t: 'Mantención preventiva', d: 'Cambio de filtro de cabina, revisión del compresor, lubricación del sistema y control de temperaturas.', tag: 'Recomendada anual', alt: 'Técnico cambiando el filtro de cabina de un vehículo' },
  { f: 'instalacion', t: 'Instalación de sistemas', d: 'Instalamos equipos de climatización en vehículos sin aire de fábrica o en maquinaria de trabajo.', tag: 'Presupuesto sin costo', alt: 'Técnico instalando un evaporador en el tablero de un vehículo' },
  { f: 'maquinaria', t: 'Maquinaria pesada y forestal', d: 'Servicio para cosechadoras, tractores, grúas y equipos de tala. Alta exigencia, mayor experiencia.', tag: 'Nuestra especialidad', alt: 'Técnico revisando el sistema de aire acondicionado de un tractor' },
]

const ITEMS = SERVICES.map((s, i) => ({
  key: s.f,
  src: `${base}servicios/${s.f}.webp`,
  alt: s.alt,
  node: (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
      <span className="font-mono text-xs tracking-widest text-sky-300">{String(i + 1).padStart(2, '0')}</span>
      <p className="mt-1 font-[Inter_Tight_Variable] text-[clamp(18px,2.1vw,24px)] font-bold leading-tight tracking-tight">{s.t}</p>
    </div>
  ),
}))

export default function Services() {
  const [active, setActive] = useState(0)
  const api = useRef<{ step: (d: number) => void; go: (i: number) => void } | null>(null)
  const onActive = useCallback((i: number) => setActive(i), [])
  const s = SERVICES[active]

  return (
    <Section
      id="servicios"
      tone="dark"
      className="relative overflow-hidden"
      eyebrow="Lo que hacemos"
      title={<>Nuestros <GradientText colors={['#7dd3fc', '#0ea5e9', '#ffffff', '#7dd3fc']} animationSpeed={8}>servicios</GradientText></>}
      lead="Equipamiento técnico y experiencia para resolver cualquier falla en el sistema de climatización de tu vehículo o maquinaria."
    >
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[48%] size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/15 blur-[120px]" />
      <FadeContent blur duration={0.9}>
        <div className="relative -mx-5 sm:-mx-8">
          <ConcaveCarousel items={ITEMS} onActive={onActive} api={api} className="h-[clamp(340px,44vw,520px)] w-full" />
        </div>

        <div className="relative mx-auto mt-8 max-w-[640px] text-center">
          <div key={active} className="animate-[svc-in_0.6s_cubic-bezier(0.22,1,0.36,1)_both]">
            <span className="inline-block rounded-full bg-sky-400/15 px-3 py-1 text-[13px] font-medium text-sky-200">{s.tag}</span>
            <h3 className="mt-4 font-[Inter_Tight_Variable] text-[clamp(26px,3.4vw,36px)] font-bold tracking-tight">{s.t}</h3>
            <p className="mx-auto mt-3 max-w-[52ch] text-[16.5px] leading-relaxed text-slate-300">{s.d}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => api.current?.step(-1)} aria-label="Servicio anterior" className="grid size-12 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/10 active:scale-95">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <a href={waLink(`Hola, quiero consultar por: ${s.t}.`)} className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0369a1] px-6 text-[15.5px] font-semibold text-white transition hover:bg-[#0284c7] active:scale-[0.98]">
              <MessageCircle className="size-5" aria-hidden /> Consultar este servicio
            </a>
            <button onClick={() => api.current?.step(1)} aria-label="Servicio siguiente" className="grid size-12 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:bg-white/10 active:scale-95">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>

          <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Elegir servicio">
            {SERVICES.map((x, i) => (
              <button
                key={x.f}
                role="tab"
                aria-selected={i === active}
                aria-label={x.t}
                onClick={() => api.current?.go(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-sky-400' : 'w-2 bg-white/25 hover:bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      </FadeContent>
      <style>{`@keyframes svc-in{from{opacity:0;transform:translateY(10px)}}`}</style>
    </Section>
  )
}
