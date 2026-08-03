import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'

export default function Locations() {
  return (
    <>
      <SEOHead title="Locations | Roda Auto Repair" description="Visit Roda Auto Repair at 1460 Rockville Pike in Rockville, MD and explore nearby DMV service areas." path="/locations" />
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 overflow-hidden rounded-[2rem] aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/7]">
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80&fm=jpg&crop=entropy&cs=tinysrgb" alt="Professional valet handoff in a luxury automotive setting" className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
          </div>
          <SectionHeading eyebrow="Locations" title="Serving Rockville and the surrounding DMV area." description="We make every stop feel simple, whether you need a quick detail or a full repair with pickup and delivery." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_30px_90px_rgba(2,8,23,0.3)]">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Primary shop</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">1460 Rockville Pike</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">Rockville, MD 20852</p>
              <p className="mt-3 text-slate-400">Serving Rockville, Bethesda, Silver Spring, North Potomac, and nearby areas.</p>
            </article>
            <article className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 to-slate-900/70 p-8 shadow-[0_30px_90px_rgba(2,8,23,0.3)]">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Pickup coverage</p>
              <h2 className="mt-4 text-2xl font-semibold text-white">Free valet for nearby clients</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">Our concierge pickup makes service possible even when your schedule doesn’t leave room for a stop at the shop.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
