import { Section } from './common'
import LogoLoop from '@/components/LogoLoop'
import ShinyText from '@/components/ShinyText'

const base = import.meta.env.BASE_URL
const LOGOS = [
  ['logo_volvo', 'Volvo'],
  ['logo_salfa', 'Salfa'],
  ['andes_motor_logo', 'Andes Motor'],
  ['logo_polpaico', 'Polpaico'],
  ['logo_difor', 'Difor'],
  ['kaufman', 'Agrimotor'],
].map(([f, alt]) => ({ src: `${base}clientes/${f}.jpg`, alt, title: alt }))

export default function Clients() {
  return (
    <Section
      id="clientes"
      tone="white"
      eyebrow="Confían en nosotros"
      title={<ShinyText text="Empresas que atendemos" color="#0B1217" shineColor="#0ea5e9" speed={4} />}
    >
      <div className="client-logos">
        <LogoLoop logos={LOGOS} speed={50} logoHeight={64} gap={72} pauseOnHover fadeOut fadeOutColor="#ffffff" ariaLabel="Logos de empresas atendidas" />
      </div>
    </Section>
  )
}
