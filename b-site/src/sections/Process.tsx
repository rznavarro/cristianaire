import { useEffect, useRef, useState } from 'react'
import { Section } from './common'
import CountUp from '@/components/CountUp'

const STEPS = [
  { t: 'Contáctanos', d: 'Llámanos o escribe por WhatsApp y cuéntanos qué le pasa a tu equipo.' },
  { t: 'Diagnóstico', d: 'Revisamos el sistema completo para encontrar la causa real de la falla.' },
  { t: 'Presupuesto sin costo', d: 'Te explicamos el trabajo necesario y su valor antes de empezar.' },
  { t: 'Reparación con garantía', d: 'Reparamos, recargamos y probamos. El trabajo queda con garantía.' },
]

export default function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Section id="proceso" tone="white" eyebrow="Cómo trabajamos" title="Cuatro pasos, sin sorpresas">
      <ol ref={ref} className="relative grid gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden className="absolute left-[27px] top-6 h-[calc(100%-48px)] w-px bg-sky-100 md:left-[12%] md:top-[27px] md:h-px md:w-[76%]">
          <span className="block size-full origin-left bg-[#0369a1] transition-transform duration-[1600ms] ease-out md:[transform:scaleX(var(--p))] max-md:origin-top max-md:[transform:scaleY(var(--p))]" style={{ ['--p' as string]: on ? 1 : 0 }} />
        </span>
        {STEPS.map((s, i) => (
          <li key={s.t} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
            <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-sky-100 bg-[#F3F8FB] font-[Inter_Tight_Variable] text-xl font-bold text-[#0369a1]">
              <CountUp to={i + 1} from={0} duration={0.8} delay={i * 0.25} />
            </span>
            <div className="md:mt-5">
              <h3 className="font-[Inter_Tight_Variable] text-xl font-bold tracking-tight">{s.t}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-[#55606a]">{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
