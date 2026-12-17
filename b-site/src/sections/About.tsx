import { Section, foto } from './common'
import GradientText from '@/components/GradientText'
import ScrollReveal from '@/components/ScrollReveal'
import AnimatedContent from '@/components/AnimatedContent'

const CARDS = [
  { img: '09-camion-man-castro-100', t: 'Camiones y transporte', d: 'Servicio técnico para flotas de transporte, camiones de carga y vehículos de trabajo pesado.' },
  { img: '02-maquinaria-forestal-aire-techo', t: 'Maquinaria agrícola y forestal', d: 'Mantención de sistemas de climatización en maquinaria de alta exigencia.' },
  { img: '05-excavadora-cat-servicio', t: 'Maquinaria de construcción', d: 'Excavadoras y retroexcavadoras atendidas directamente en terreno.' },
  { img: '06-camion-mercedes-manometros', t: 'Gas y diagnóstico', d: 'Gases certificados y equipos para una recarga correcta y segura.' },
]

export default function About() {
  return (
    <Section id="nosotros" tone="white" eyebrow="Sobre nosotros" title={<>¿Quiénes <GradientText colors={['#0369a1', '#0ea5e9', '#0369a1']}>somos</GradientText>?</>}>
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <ScrollReveal containerClassName="!my-0" textClassName="!text-[clamp(22px,2.4vw,30px)] !leading-[1.35] !font-semibold text-[#0B1217]">
            Somos especialistas en aire acondicionado automotriz en Los Ángeles. Con más de una década de experiencia, hemos atendido todo tipo de vehículos y maquinaria.
          </ScrollReveal>
          <p className="mt-6 text-[17px] leading-relaxed text-[#55606a]">
            Nuestro compromiso es entregar un servicio técnico de calidad, con <strong className="text-[#0B1217]">diagnóstico preciso</strong> y soluciones duraderas, tanto para autos particulares como para camiones, maquinaria agrícola y equipos forestales.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-[#55606a]">
            Atendemos <strong className="text-[#0B1217]">lunes a sábado de 9:00 a 18:00 hrs</strong>. Pide tu hora por teléfono o WhatsApp.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {CARDS.map((c, i) => (
            <AnimatedContent key={c.t} distance={40} duration={0.8} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-3xl border border-sky-100 bg-[#F3F8FB]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={foto(c.img)} alt={c.t} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="font-[Inter_Tight_Variable] text-xl font-bold tracking-tight">{c.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#55606a]">{c.d}</p>
                </div>
              </article>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </Section>
  )
}
