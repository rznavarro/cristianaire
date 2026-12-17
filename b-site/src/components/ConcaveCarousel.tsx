import { useEffect, useRef, useState, type ReactNode } from 'react'

export type ConcaveItem = { key: string; src: string; alt: string; node?: ReactNode }

type Props = {
  items: ConcaveItem[]
  /** Se llama cuando cambia la tarjeta central */
  onActive?: (index: number) => void
  /** Grados entre tarjetas contiguas */
  step?: number
  /** Proporción alto/ancho de la tarjeta */
  ratio?: number
  className?: string
  api?: React.MutableRefObject<{ step: (d: number) => void; go: (i: number) => void } | null>
}

const mod = (n: number, m: number) => ((n % m) + m) % m

/**
 * Pared de tarjetas que se curva alrededor del espectador (interior de un cilindro).
 * La tarjeta central queda de frente; las laterales giran hacia el centro y se acercan.
 * Arrastre, rueda horizontal, flechas del teclado y clic en una tarjeta lateral.
 */
export default function ConcaveCarousel({ items, onActive, step = 26, ratio = 0.8, className = '', api }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const [cardW, setCardW] = useState(440)
  const engine = useRef<{ step: (d: number) => void; go: (i: number) => void } | null>(null)
  const n = items.length

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => setCardW(Math.round(Math.min(460, el.clientWidth * 0.76))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el || !n) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const R = cardW * 2.5
    const rad = (step * Math.PI) / 180
    const pitch = R * Math.sin(rad)
    const s = { pos: 0, target: 0, vel: 0 }
    let drag: { x: number; t: number; moved: number; id: number } | null = null
    let wheelSnap = 0
    let raf = 0
    let last = 0
    let shown = -1

    const render = () => {
      for (let i = 0; i < n; i++) {
        const c = cards.current[i]
        if (!c) continue
        const off = mod(i - s.pos + n / 2, n) - n / 2
        const a = Math.abs(off)
        const th = off * rad
        const x = R * Math.sin(th)
        const z = R * (1 - Math.cos(th))
        c.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${((-th * 180) / Math.PI).toFixed(2)}deg)`
        c.style.zIndex = String(100 - Math.round(a * 10))
        c.style.opacity = String(Math.max(0, 1 - Math.max(0, a - 0.6) * 0.34))
        c.style.visibility = a > 2.7 ? 'hidden' : 'visible'
        c.style.setProperty('--dim', String(Math.min(0.62, a * 0.34)))
        c.style.pointerEvents = a > 2.7 ? 'none' : 'auto'
      }
      const idx = mod(Math.round(s.pos), n)
      if (idx !== shown) {
        shown = idx
        onActive?.(idx)
      }
    }

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      if (wheelSnap && now > wheelSnap) {
        s.target = Math.round(s.target)
        wheelSnap = 0
      }
      if (!drag) {
        const k = 90 // resorte críticamente amortiguado: rápido y sin rebote
        s.vel += (k * (s.target - s.pos) - 2 * Math.sqrt(k) * s.vel) * dt
        s.pos += s.vel * dt
      }
      const settled = !drag && !wheelSnap && Math.abs(s.target - s.pos) < 0.0006 && Math.abs(s.vel) < 0.002
      if (settled) {
        s.pos = s.target
        s.vel = 0
      }
      render()
      if (settled) {
        raf = 0
        last = 0
      } else raf = requestAnimationFrame(tick)
    }
    const wake = () => {
      if (reduce) {
        s.pos = s.target
        render()
        return
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }

    engine.current = {
      step: (d) => {
        s.target = Math.round(s.target) + d
        wake()
      },
      go: (i) => {
        const here = Math.round(s.target)
        s.target = here + (mod(i - here + n / 2, n) - n / 2)
        wake()
      },
    }
    if (api) api.current = engine.current

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return
      try {
        el.setPointerCapture(e.pointerId)
      } catch {}
      drag = { x: e.clientX, t: performance.now(), moved: 0, id: e.pointerId }
      s.vel = 0
      wake()
    }
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const now = performance.now()
      const dt = Math.max(1, now - drag.t) / 1000
      const dx = e.clientX - drag.x
      const d = -dx / pitch
      s.pos += d
      s.target = s.pos
      s.vel = s.vel * 0.5 + (d / dt) * 0.5
      drag.moved += Math.abs(dx)
      drag.x = e.clientX
      drag.t = now
      wake()
    }
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const click = drag.moved < 6
      if (performance.now() - drag.t > 90) s.vel = 0
      drag = null
      if (click) {
        const hit = (e.target as HTMLElement).closest<HTMLElement>('[data-i]')
        if (hit) s.target = Math.round(s.pos) + Math.round(mod(Number(hit.dataset.i) - s.pos + n / 2, n) - n / 2)
      } else s.target = Math.round(s.pos + Math.max(-2.5, Math.min(2.5, s.vel * 0.3)))
      wake()
    }
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return // el scroll vertical sigue moviendo la página
      e.preventDefault()
      s.target += e.deltaX / pitch
      wheelSnap = performance.now() + 160
      wake()
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('wheel', wheel, { passive: false })
    wake()
    render()
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('wheel', wheel)
      engine.current = null
    }
  }, [n, cardW, step, onActive, api])

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Servicios"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') engine.current?.step(1)
        if (e.key === 'ArrowLeft') engine.current?.step(-1)
      }}
      className={`relative cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing ${className}`}
      style={{ perspective: `${Math.round(cardW * 3.4)}px`, perspectiveOrigin: '50% 45%' }}
    >
      <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
        {items.map((it, i) => (
          <div
            key={it.key}
            data-i={i}
            ref={(el) => {
              cards.current[i] = el
            }}
            className="absolute left-1/2 top-1/2 overflow-hidden rounded-[22px] bg-slate-800 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] will-change-transform"
            style={{ width: cardW, height: Math.round(cardW * ratio), backfaceVisibility: 'hidden' }}
          >
            <img src={it.src} alt={it.alt} draggable={false} loading="lazy" decoding="async" className="pointer-events-none h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1217]/85 via-transparent to-transparent" />
            {it.node}
            <div className="pointer-events-none absolute inset-0 bg-[#0B1217]" style={{ opacity: 'var(--dim, 0)' }} />
          </div>
        ))}
      </div>
    </div>
  )
}
