import { useEffect, useRef, useState } from 'react'
import CurvedCarousel, { type Photo } from './CurvedCarousel'
import SplitText from '@/components/SplitText'
import GradientText from '@/components/GradientText'
import ShinyText from '@/components/ShinyText'
import Magnet from '@/components/Magnet'
import StarBorder from '@/components/StarBorder'

const WA = 'https://wa.me/56956672657?text=Hola,%20quiero%20cotizar%20el%20aire%20acondicionado%20de%20mi%20equipo.'
const TEL = 'tel:+56956672657'
const base = import.meta.env.BASE_URL

const PHOTOS: Photo[] = [
  { f: '01-camion-man-castro-85', label: 'Camión MAN', alt: 'Camión MAN con el capó abierto durante una carga de gas de aire acondicionado' },
  { f: '05-excavadora-cat-servicio', label: 'Excavadora', alt: 'Técnico atendiendo el aire acondicionado de una excavadora CAT en terreno' },
  { f: '08-camion-mixer-polpaico', label: 'Camión mixer', alt: 'Camión mixer en servicio de climatización' },
  { f: '02-maquinaria-forestal-aire-techo', label: 'Forestal', alt: 'Equipo de aire acondicionado instalado en el techo de una máquina forestal' },
  { f: '06-camion-mercedes-manometros', label: 'Diagnóstico', alt: 'Camión Mercedes con manómetros conectados para diagnosticar el sistema de aire' },
  { f: '03-locomotora-d2304', label: 'Locomotora', alt: 'Locomotora en taller' },
  { f: '09-camion-man-castro-100', label: 'Flotas', alt: 'Camión MAN en taller con cilindro de gas refrigerante' },
  { f: '04-excavadora-doosan', label: 'Excavadora', alt: 'Excavadora Doosan en faena forestal' },
  { f: '07-camion-blanco-taller', label: 'Carga de gas', alt: 'Camión blanco en taller durante una recarga de gas refrigerante' },
  { f: '10-camion-verde-cabina-abatida', label: 'Camión tractor', alt: 'Camión tractor con la cabina abatida para acceder al sistema de aire' },
].map(({ f, label, alt }) => ({ src: `${base}fotos/${f}.jpg`, label, alt }))

const NAV = [
  ['Servicios', '#servicios'],
  ['Equipos', '#equipos'],
  ['Clientes', '#clientes'],
  ['Galería', '#galeria'],
  ['Contacto', '#contacto'],
] as const

const u = (n: number) => `calc(${n} * var(--u))`
const box = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({
  left: u(x),
  top: u(y),
  ...(w ? { width: u(w) } : {}),
  ...(h ? { height: u(h) } : {}),
})

function useMobile() {
  const [m, setM] = useState(() => window.matchMedia('(max-width: 820px)').matches)
  useEffect(() => {
    const q = window.matchMedia('(max-width: 820px)')
    const f = () => setM(q.matches)
    q.addEventListener('change', f)
    return () => q.removeEventListener('change', f)
  }, [])
  return m
}

function Logo() {
  return (
    <a href="#inicio" className="hero-logo" aria-label="Cristian Aire, inicio">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" />
      </svg>
      cristianaire
    </a>
  )
}

function Arrow({ d, head, className, style }: { d: string; head: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={`hero-draw ${className ?? ''}`} style={style} viewBox="0 0 200 220" fill="none" aria-hidden="true">
      <path d={d} pathLength={1} />
      <path d={head} pathLength={1} />
    </svg>
  )
}

export default function Hero() {
  const mobile = useMobile()
  const stage = useRef<HTMLElement>(null)

  // Entrada única con Web Animations (sin entrada si el usuario pide menos movimiento)
  useEffect(() => {
    const root = stage.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-enter]'))
    if (reduce) {
      els.forEach((e) => (e.style.opacity = '1'))
      root.querySelectorAll<SVGPathElement>('.hero-draw path').forEach((p) => (p.style.strokeDashoffset = '0'))
      return
    }
    const ease = 'cubic-bezier(.22,1,.36,1)'
    const anims: Animation[] = []
    const kf: Record<string, Keyframe[]> = {
      nav: [{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'none' }],
      pop: [{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }],
      rise: [{ opacity: 0, transform: 'translateY(28px)', filter: 'blur(12px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
      cards: [{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }],
      fade: [{ opacity: 0 }, { opacity: 1 }],
    }
    els.forEach((el) => {
      const [type, delay] = (el.dataset.enter ?? 'fade:0').split(':')
      const a = el.animate(kf[type] ?? kf.fade, { duration: type === 'fade' ? 700 : 900, delay: Number(delay), easing: ease, fill: 'both' })
      anims.push(a)
    })
    root.querySelectorAll<SVGPathElement>('.hero-draw path').forEach((p) => {
      const delay = Number((p.closest('[data-draw]') as HTMLElement | null)?.dataset.draw ?? 1400)
      anims.push(p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1100, delay, easing: 'ease-out', fill: 'both' }))
    })
    return () => anims.forEach((a) => a.cancel())
  }, [mobile])

  if (mobile) {
    return (
      <section id="inicio" ref={stage} className="hero hero-m">
        <header className="hm-top">
          <Logo />
          <a href={WA} className="pill pill-accent hm-pill">Cotizar</a>
        </header>
        <div className="hm-copy">
          <span className="badge" data-enter="pop:100">
            <ShinyText text="Más de 10 años en Los Ángeles" color="#075985" shineColor="#38bdf8" speed={3} />
          </span>
          <h1 data-enter="rise:250">
            Aire acondicionado
            <br />
            <span className="grad">para vehículos y maquinaria</span>
          </h1>
          <p data-enter="rise:450">
            Diagnóstico, recarga de gas y reparación para camiones, flotas y maquinaria pesada, en Los Ángeles y toda la región del Biobío.
          </p>
        </div>
        <div data-enter="cards:600" className="hm-band">
          <CurvedCarousel photos={PHOTOS} variant="mobile" style={{ width: '100%', height: '100%' }} />
        </div>
        <div className="hm-bottom">
          <a href={WA} className="cta-m">Cotizar por WhatsApp</a>
          <span className="note-m">Presupuesto sin costo</span>
        </div>
      </section>
    )
  }

  return (
    <section id="inicio" ref={stage} className="hero">
      <div className="frame">
        {/* Barra superior */}
        <div data-enter="nav:0" className="abs" style={box(37, 36)}>
          <Logo />
        </div>
        <nav data-enter="nav:80" className="abs hero-nav" style={{ ...box(505, 40), gap: u(31) }} aria-label="Principal">
          {NAV.map(([t, h]) => (
            <a key={t} href={h}>{t}</a>
          ))}
        </nav>
        <a data-enter="nav:140" href={TEL} className="abs pill pill-white" style={box(1211, 29, 92, 40)}>Llámanos</a>
        <a data-enter="nav:200" href={WA} className="abs pill pill-accent" style={box(1304, 29, 97, 40)}>WhatsApp</a>

        {/* Insignia */}
        <div data-enter="pop:250" className="abs badge" style={box(575, 115, 292, 37)}>
          <ShinyText text="Más de 10 años en Los Ángeles" color="#075985" shineColor="#38bdf8" speed={3} />
        </div>

        {/* Titular */}
        <h1 className="abs hero-h1" style={box(0, 176, 1440)}>
          <SplitText
            tag="span"
            text="Aire acondicionado"
            className="h1-line l1"
            splitType="lines"
            effect="blur"
            trigger="load"
            delay={60}
            duration={0.9}
            textAlign="center"
          />
          <span data-enter="rise:520" className="h1-line l2">
            <GradientText colors={['#0B1217', '#0369a1', '#0ea5e9', '#0B1217']} animationSpeed={9}>
              para vehículos y maquinaria
            </GradientText>
          </span>
        </h1>

        <p data-enter="rise:760" className="abs hero-sub" style={box(0, 394, 1440)}>
          Diagnóstico, recarga de gas y reparación de aire
          <br />
          acondicionado para camiones, flotas y maquinaria
          <br />
          pesada, en Los Ángeles y toda la región del Biobío.
        </p>

        {/* Notas manuscritas */}
        <svg data-draw="1500" className="abs hero-draw" style={box(263, 377, 60, 60)} viewBox="0 0 60 60" fill="none" aria-hidden="true">
          <path d="M22 8 L8 52" pathLength={1} />
          <path d="M42 8 L28 52" pathLength={1} />
        </svg>

        <div data-enter="fade:1700" className="abs note" style={{ ...box(1262, 384), transform: 'rotate(14deg)', fontSize: u(34) }}>
          Garantía
          <br />
          100 %
        </div>
        <div data-draw="1900" className="abs" style={box(1300, 462, 150, 100)}>
          <Arrow d="M40 6 C 10 40 60 70 70 96" head="M54 84 L70 106 L86 80" style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Carrusel curvo */}
        <div data-enter="cards:900" className="abs" style={box(0, 0, 1440, 1080)}>
          <CurvedCarousel photos={PHOTOS} variant="desktop" style={{ width: '100%', height: '100%' }} />
        </div>

        {/* CTA */}
        <div data-enter="pop:1500" className="abs cta-ring" style={box(626, 901, 190, 74)}>
          <Magnet magnetStrength={4} padding={40}>
            <StarBorder
              as="a"
              href={WA}
              color="#7dd3fc"
              radius={29}
              theme="dark"
              backgroundColor="#0369a1"
              className="cta"
              style={{ width: u(172), height: u(58), fontSize: u(14.5), padding: 0, whiteSpace: 'nowrap' }}
            >
              Cotizar por WhatsApp
            </StarBorder>
          </Magnet>
        </div>
        <div data-enter="fade:2100" className="abs note" style={{ ...box(430, 938), transform: 'rotate(-8deg)', fontSize: u(32) }}>
          Presupuesto
          <br />
          sin costo
        </div>
        <div data-draw="2300" className="abs" style={box(578, 948, 52, 40)}>
          <svg className="hero-draw" viewBox="0 0 70 50" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
            <path d="M2 12 C 18 6 32 16 46 26" pathLength={1} />
            <path d="M32 30 L48 28 L44 14" pathLength={1} />
          </svg>
        </div>
      </div>
    </section>
  )
}
