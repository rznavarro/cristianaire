import type { ReactNode } from 'react'

export const WA_NUMBER = '56956672657'
export const waLink = (msg = 'Hola, quiero cotizar el aire acondicionado de mi equipo.') =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
export const TEL = 'tel:+56956672657'
export const foto = (n: string) => `${import.meta.env.BASE_URL}fotos/${n}.jpg`

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  tone = 'ice',
  className = '',
}: {
  id?: string
  eyebrow?: string
  title?: ReactNode
  lead?: ReactNode
  children?: ReactNode
  tone?: 'ice' | 'white' | 'dark'
  className?: string
}) {
  const bg = tone === 'white' ? 'bg-white' : tone === 'dark' ? 'bg-[#0B1217] text-white' : 'bg-[#F3F8FB]'
  return (
    <section id={id} className={`${bg} scroll-mt-20 px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px]">
        {(eyebrow || title || lead) && (
          <header className="mx-auto mb-12 max-w-[760px] text-center md:mb-16">
            {eyebrow && (
              <p className={`mb-4 text-sm font-semibold uppercase tracking-[0.14em] ${tone === 'dark' ? 'text-sky-300' : 'text-[#0369a1]'}`}>{eyebrow}</p>
            )}
            {title && (
              <h2 className="font-[Inter_Tight_Variable] text-[clamp(34px,5vw,56px)] font-bold leading-[1.04] tracking-[-0.03em]">{title}</h2>
            )}
            {lead && <p className={`mt-5 text-[17px] leading-relaxed ${tone === 'dark' ? 'text-slate-300' : 'text-[#55606a]'}`}>{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
