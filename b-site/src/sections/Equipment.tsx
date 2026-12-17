import { Section, foto } from './common'
import RotatingText from '@/components/RotatingText'
import ScrollVelocity from '@/components/ScrollVelocity'
import AnimatedContent from '@/components/AnimatedContent'

const CARDS = [
  { img: '08-camion-mixer-polpaico', t: 'Camiones', d: 'Volvo, Mercedes-Benz, International, Freightliner, MAN y más.' },
  { img: '04-excavadora-doosan', t: 'Excavadoras y retroexcavadoras', d: 'Maquinaria pesada de construcción y faena.' },
  { img: '02-maquinaria-forestal-aire-techo', t: 'Maquinaria forestal', d: 'Skidder, forwarder, feller y procesadores.' },
  { img: '03-locomotora-d2304', t: 'Locomotoras', d: 'Equipos ferroviarios atendidos en taller.' },
]

export default function Equipment() {
  return (
    <Section
      id="equipos"
      eyebrow="Equipos que atendemos"
      title={
        <span className="inline-flex flex-wrap items-center justify-center gap-x-3">
          Atendemos
          <RotatingText
            texts={['camiones', 'excavadoras', 'maquinaria forestal', 'locomotoras', 'grúas horquilla']}
            rotationInterval={2400}
            mainClassName="rounded-2xl bg-[#d6ebf7] px-4 py-1 text-[#0369a1]"
            splitBy="words"
            effect="slide"
          />
        </span>
      }
      lead="Vamos donde está tu equipo: taller, faena o bodega."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map((c, i) => (
          <AnimatedContent key={c.t} distance={40} duration={0.8} delay={i * 0.08}>
            <article className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-[#0B1217]">
              <img src={foto(c.img)} alt={c.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1217]/85 via-[#0B1217]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-[Inter_Tight_Variable] text-[22px] font-bold leading-tight tracking-tight">{c.t}</h3>
                <p className="mt-2 text-[14.5px] leading-snug text-white/80">{c.d}</p>
              </div>
            </article>
          </AnimatedContent>
        ))}
      </div>
      <p className="mt-10 text-center text-[15px] text-[#55606a]">También: grúas horquilla, cargadores frontales, cosechadoras y tractores.</p>
      <div className="mt-12 overflow-hidden" aria-hidden>
        <ScrollVelocity
          texts={['VOLVO · MERCEDES-BENZ · INTERNATIONAL · FREIGHTLINER · MAN · CAT · DOOSAN ·']}
          velocity={40}
          className="font-[Inter_Tight_Variable] font-bold tracking-tight text-[#0B1217]/10"
          fontSize="clamp(40px,7vw,88px)"
        />
      </div>
    </Section>
  )
}
