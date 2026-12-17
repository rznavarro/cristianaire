import { Plus } from 'lucide-react'
import { Section } from './common'
import FadeContent from '@/components/FadeContent'

export const FAQS = [
  ['¿Cada cuánto debo revisar el aire acondicionado?', 'Recomendamos una mantención preventiva al año. Si notas que el aire enfría menos, hace ruidos o huele mal, conviene revisarlo antes de que la falla crezca.'],
  ['¿Qué diferencia hay entre el gas R134a y el R1234yf?', 'Son dos refrigerantes distintos y cada vehículo usa el que indica su fabricante. Revisamos tu equipo y cargamos el gas que corresponde, con presiones verificadas.'],
  ['¿Atienden flotas, camiones y maquinaria pesada?', 'Sí. Atendemos camiones, flotas de empresas, excavadoras, grúas horquilla y maquinaria agrícola y forestal, y también locomotoras.'],
  ['¿Cuánto cuesta y cuánto demora el trabajo?', 'Depende del diagnóstico. Antes de empezar te entregamos un presupuesto sin costo con el valor y el tiempo estimado.'],
  ['¿El trabajo tiene garantía?', 'Sí, todos nuestros trabajos quedan con garantía.'],
] as const

export default function Faq() {
  return (
    <Section id="preguntas" tone="white" eyebrow="Preguntas frecuentes" title="Lo que más nos preguntan">
      <FadeContent blur duration={0.8}>
        <div className="mx-auto max-w-[800px] divide-y divide-sky-100 rounded-3xl border border-sky-100 bg-[#F3F8FB]">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-[Inter_Tight_Variable] text-[19px] font-semibold tracking-tight">
                {q}
                <Plus className="size-5 shrink-0 text-[#0369a1] transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-3 pr-8 text-[16px] leading-relaxed text-[#55606a]">{a}</p>
            </details>
          ))}
        </div>
      </FadeContent>
    </Section>
  )
}
