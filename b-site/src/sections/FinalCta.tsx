import { waLink } from './common'
import GradientText from '@/components/GradientText'
import StarBorder from '@/components/StarBorder'
import Magnet from '@/components/Magnet'
import FadeContent from '@/components/FadeContent'

export default function FinalCta() {
  return (
    <section className="bg-[#0B1217] px-5 py-24 text-white sm:px-8 md:py-32">
      <FadeContent blur duration={1}>
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className="font-[Inter_Tight_Variable] text-[clamp(38px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.035em]">
            ¿Tu aire no enfría?
            <br />
            <GradientText colors={['#7dd3fc', '#0ea5e9', '#ffffff', '#7dd3fc']} animationSpeed={8}>Cotiza sin costo</GradientText>
          </h2>
          <p className="mx-auto mt-6 max-w-[520px] text-[18px] leading-relaxed text-slate-300">Cuéntanos qué equipo es y te decimos qué necesita, antes de empezar.</p>
          <div className="mt-10 flex justify-center">
            <Magnet magnetStrength={4} padding={50}>
              <StarBorder as="a" href={waLink()} color="#7dd3fc" radius={32} theme="dark" backgroundColor="#0369a1" style={{ height: 64, padding: '0 36px', fontSize: 17, fontWeight: 600, whiteSpace: 'nowrap' }}>
                Cotizar por WhatsApp
              </StarBorder>
            </Magnet>
          </div>
        </div>
      </FadeContent>
    </section>
  )
}
