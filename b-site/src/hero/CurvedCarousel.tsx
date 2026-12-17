import { useEffect, useRef } from 'react'

export type Photo = { src: string; label: string; alt: string }

type Geo = {
  W: number // ancho de referencia (unidades)
  R: number // semiancho de la curva
  pitch: number
  w0: number
  dw: number
  h0: number
  dh: number
  push: number
  ycd: number
  corner: number
}

const DESKTOP: Geo = { W: 1440, R: 706, pitch: 196, w0: 170, dw: 48, h0: 280, dh: 92, push: 0.083, ycd: 12, corner: 15 }
const MOBILE: Geo = { W: 640, R: 316, pitch: 170, w0: 150, dw: 40, h0: 290, dh: 90, push: 0.083, ycd: 8, corner: 14 }

const AUTO_SPEED = 50 // unidades por segundo, derecha -> izquierda
const FLING_DECAY = 0.05 // fracción de velocidad que queda tras 1 s (pierde ~95 %)

type Pt = [number, number]

function roundedPath(p: Pt[], r: number) {
  const n = p.length
  let d = ''
  for (let i = 0; i < n; i++) {
    const prev = p[(i + n - 1) % n]
    const cur = p[i]
    const next = p[(i + 1) % n]
    const l1 = Math.hypot(prev[0] - cur[0], prev[1] - cur[1])
    const l2 = Math.hypot(next[0] - cur[0], next[1] - cur[1])
    const rr = Math.min(r, l1 / 2, l2 / 2)
    const ax = cur[0] + ((prev[0] - cur[0]) / l1) * rr
    const ay = cur[1] + ((prev[1] - cur[1]) / l1) * rr
    const bx = cur[0] + ((next[0] - cur[0]) / l2) * rr
    const by = cur[1] + ((next[1] - cur[1]) / l2) * rr
    d += `${i === 0 ? 'M' : 'L'}${ax.toFixed(1)} ${ay.toFixed(1)}Q${cur[0].toFixed(1)} ${cur[1].toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`
  }
  return d + 'Z'
}

type Props = {
  photos: Photo[]
  variant: 'desktop' | 'mobile'
  className?: string
  style?: React.CSSProperties
}

/**
 * Carrusel curvo: cada tarjeta se calcula desde su posición respecto al centro,
 * como el interior de un cilindro. Auto-scroll, arrastre 1:1 e inercia.
 */
export default function CurvedCarousel({ photos, variant, className, style }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const g = variant === 'desktop' ? DESKTOP : MOBILE
    const n = photos.length
    const loop = n * g.pitch
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let s = 0 // desplazamiento del carrusel (unidades)
    let fling = 0 // velocidad de inercia (u/s)
    let dragging = false
    let lastX = 0
    let lastT = 0
    let u = 1
    let H = 0

    const measure = () => {
      u = root.clientWidth / g.W
      H = root.clientHeight / u
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)

    const ycBase = variant === 'desktop' ? 687 : 0 // en móvil se centra en la banda

    const render = () => {
      const cy = variant === 'desktop' ? ycBase : H / 2
      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        const raw = (((i * g.pitch + s) % loop) + loop) % loop
        const t = raw - loop / 2
        const x = g.W / 2 + t * (1 + g.push * (t / g.R) ** 2)
        const d = Math.abs(x - g.W / 2) / g.R
        const w = g.w0 + g.dw * d * d
        const xl = x - w / 2
        const xr = x + w / 2
        const hOf = (e: number) => g.h0 + g.dh * Math.min(Math.abs(e - g.W / 2) / g.R, 1.6) ** 2.6
        const hl = hOf(xl)
        const hr = hOf(xr)
        const yc = cy - g.ycd * d * d
        const tl: Pt = [xl, yc - hl / 2]
        const tr: Pt = [xr, yc - hr / 2]
        const br: Pt = [xr, yc + hr / 2]
        const bl: Pt = [xl, yc + hl / 2]
        const minY = Math.min(tl[1], tr[1])
        const maxY = Math.max(bl[1], br[1])
        const bw = w * u
        const bh = (maxY - minY) * u
        const rel = [tl, tr, br, bl].map(([px, py]) => [(px - xl) * u, (py - minY) * u] as Pt)
        el.style.transform = `translate(${xl * u}px, ${minY * u}px)`
        el.style.width = `${bw}px`
        el.style.height = `${bh}px`
        el.style.clipPath = `path('${roundedPath(rel, g.corner * u)}')`
        el.style.zIndex = String(100 - Math.round(d * 50))
        el.style.visibility = xr < -20 || xl > g.W + 20 ? 'hidden' : 'visible'
      }
    }

    // Reloj de larga duración: el scroll depende del tiempo, no de los frames.
    const clock = document.documentElement.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1e9 })
    let prev = Number(clock.currentTime ?? 0)
    let raf = 0
    const tick = () => {
      const now = Number(clock.currentTime ?? 0)
      const dt = Math.min((now - prev) / 1000, 0.05)
      prev = now
      if (!dragging) {
        s += ((reduce ? 0 : -AUTO_SPEED) + fling) * dt
        fling *= Math.pow(FLING_DECAY, dt)
        if (Math.abs(fling) < 0.5) fling = 0
      }
      render()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const down = (e: PointerEvent) => {
      dragging = true
      fling = 0
      lastX = e.clientX
      lastT = performance.now()
      root.setPointerCapture(e.pointerId)
      root.style.cursor = 'grabbing'
    }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      const dx = (e.clientX - lastX) / u
      const nowT = performance.now()
      const dtm = Math.max((nowT - lastT) / 1000, 0.001)
      s += dx // sigue el puntero 1:1
      fling = fling * 0.6 + (dx / dtm) * 0.4
      lastX = e.clientX
      lastT = nowT
    }
    const up = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      if (performance.now() - lastT > 80) fling = 0
      root.releasePointerCapture(e.pointerId)
      root.style.cursor = 'grab'
    }
    root.addEventListener('pointerdown', down)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerup', up)
    root.addEventListener('pointercancel', up)

    return () => {
      cancelAnimationFrame(raf)
      clock.cancel()
      ro.disconnect()
      root.removeEventListener('pointerdown', down)
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerup', up)
      root.removeEventListener('pointercancel', up)
    }
  }, [photos, variant])

  return (
    <div
      ref={rootRef}
      className={className}
      style={{ cursor: 'grab', touchAction: 'pan-y', userSelect: 'none', overflow: 'hidden', ...style }}
      role="region"
      aria-label="Galería de trabajos realizados. Arrastra para recorrerla"
    >
      {photos.map((p, i) => (
        <div
          key={p.src}
          ref={(el) => {
            cardRefs.current[i] = el
          }}
          className="cc-card"
        >
          <img src={p.src} alt={p.alt} draggable={false} loading={i < 6 ? 'eager' : 'lazy'} decoding="async" />
          <span className="cc-label">{p.label}</span>
        </div>
      ))}
    </div>
  )
}
