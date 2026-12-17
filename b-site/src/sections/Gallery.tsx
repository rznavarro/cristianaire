import { foto } from './common'
import { SmearCarousel, type SmearItem } from '@/components/ui/smear-carousel'
import FadeContent from '@/components/FadeContent'

const ITEMS: SmearItem[] = [
  { f: '01-camion-man-castro-85', title: 'Carga de gas en terreno', caption: 'Camiones', alt: 'Camión MAN con el capó abierto durante una carga de gas' },
  { f: '04-excavadora-doosan', title: 'Excavadora en faena', caption: 'Maquinaria forestal', alt: 'Excavadora Doosan en faena forestal' },
  { f: '06-camion-mercedes-manometros', title: 'Diagnóstico con manómetros', caption: 'Camiones', alt: 'Camión Mercedes con manómetros conectados' },
  { f: '02-maquinaria-forestal-aire-techo', title: 'Aire instalado en el techo', caption: 'Instalación', alt: 'Equipo de aire acondicionado instalado en el techo de una máquina forestal' },
  { f: '08-camion-mixer-polpaico', title: 'Camión mixer', caption: 'Flotas', alt: 'Camión mixer en servicio de climatización' },
  { f: '05-excavadora-cat-servicio', title: 'Servicio en la obra', caption: 'Maquinaria de construcción', alt: 'Excavadora CAT atendida en terreno' },
  { f: '07-camion-blanco-taller', title: 'Recarga en taller', caption: 'Camiones', alt: 'Camión blanco en taller durante una recarga de gas refrigerante' },
  { f: '03-locomotora-d2304', title: 'Locomotora en taller', caption: 'Equipos ferroviarios', alt: 'Locomotora en taller' },
  { f: '09-camion-man-castro-100', title: 'Diagnóstico en taller', caption: 'Flotas de transporte', alt: 'Camión MAN en taller con cilindro de gas refrigerante' },
  { f: '10-camion-verde-cabina-abatida', title: 'Cabina abatida', caption: 'Camión tractor', alt: 'Camión tractor con la cabina abatida para acceder al sistema de aire' },
].map(({ f, ...rest }) => ({ src: foto(f), ...rest }))

export default function Gallery() {
  return (
    <section id="galeria" className="scroll-mt-20 overflow-hidden bg-[#F3F8FB] pt-20 text-[#0B1217] md:pt-28">
      <header className="mx-auto mb-4 max-w-[760px] px-5 text-center sm:px-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#0369a1]">Nuestros trabajos</p>
        <h2 className="font-[Inter_Tight_Variable] text-[clamp(34px,5vw,56px)] font-bold leading-[1.04] tracking-[-0.03em]">Trabajos reales, en terreno y en taller</h2>
        <p className="mt-5 text-[17px] leading-relaxed text-[#55606a]">Arrastra, desliza o usa las flechas del teclado para recorrer la galería.</p>
      </header>
      <FadeContent blur duration={0.9}>
        <SmearCarousel items={ITEMS} smear={0.35} flare={0.4} depth={0.3} spacing={1.1} radius={16} className="-mt-10 h-[max(640px,86svh)] w-full" />
      </FadeContent>
    </section>
  )
}
