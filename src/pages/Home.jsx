import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, BadgeCheck, ShieldCheck, Sparkles, MapPin, Phone, Clock3, CarFront, Wrench, PaintbrushVertical } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import { services, testimonials, steps } from '../data/content'

export default function Home() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -40])
  const y2 = useTransform(scrollY, [0, 300], [0, -80])

  return (
    <>
      <SEOHead title="Roda Auto Repair | Free Pickup Car Care in Rockville" description="Roda Auto Repair delivers concierge auto repair, maintenance, alignment, diagnostics, and detailing with free pickup and transparent pricing in Rockville, MD." />
      <section className="relative overflow-hidden px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="hero-backdrop absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C598]/30 bg-[#5A1827]/20 px-4 py-2 text-sm font-medium text-[#E5C598]">
              <BadgeCheck size={16} /> The DMV’s favorite auto shop
            </div>
            <h1 className="mt-8 max-w-3xl text-balance text-5xl font-semibold leading-[0.95] tracking-[0.02em] text-white sm:text-6xl lg:text-7xl">
              We come to you — free pickup, honest repairs, premium care.
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300">
              Roda makes car maintenance, repairs, and detailing effortless with concierge pickup, transparent pricing, and craftsmanship you can trust.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7B1F33] px-6 py-3.5 text-base font-semibold text-[#f5ecdf] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(122,31,51,0.35)]">
                Book your free pickup <ArrowRight size={18} />
              </Link>
              <a href="tel:+12402406511" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-base font-semibold text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E5C598]/40 hover:text-[#E5C598]">
                <Phone size={18} /> Call now
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-[#E5C598]" /> 4.8 stars • 1,242+ reviews</span>
              <span className="flex items-center gap-2"><MapPin size={16} className="text-[#E5C598]" /> Rockville, MD and nearby DMV</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
            <motion.div style={{ y: y1 }} className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#7B1F33]/30 to-transparent blur-3xl" />
            <motion.div style={{ y: y2 }} className="glass-panel relative overflow-hidden rounded-[2rem] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
              <div className="pattern-surface rounded-[1.5rem] border border-white/10 bg-[#101319]/90 p-6">
                <div className="overflow-hidden rounded-[1.2rem] aspect-[4/3] sm:aspect-[5/4] lg:aspect-[16/10]">
                  <img
                    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
                    alt="Luxury vehicle receiving concierge automotive care"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-[#E5C598]">How it works</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Pickup, service, return.</h2>
                  </div>
                  <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-300"><CarFront size={20} /></div>
                </div>
                <div className="mt-8 space-y-4">
                  {steps.map((step, index) => (
                    <div key={step} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5A1827]/30 text-sm font-semibold text-[#E5C598]">0{index + 1}</div>
                      <p className="text-sm leading-7 text-slate-300">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why Roda" title="Convenience, transparency, and craftsmanship in one seamless experience." description="We’ve designed every part of the visit around your schedule so you can spend less time waiting and more time moving forward." />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            { icon: Sparkles, title: 'Premium concierge', description: 'Free pickup and delivery let you book without rearranging your day.' },
            { icon: ShieldCheck, title: 'No surprises', description: 'We share clear estimates and honest next steps before work begins.' },
            { icon: Wrench, title: 'Skilled in-house team', description: 'From brake service to detailing, our technicians handle the work themselves.' },
          ].map((item) => (
            <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={item.title} className="glass-panel rounded-[1.5rem] p-8 shadow-[0_20px_70px_rgba(0,0,0,0.3)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5A1827]/20 text-[#E5C598]">
                <item.icon size={22} />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-base leading-8 text-slate-300">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Services & pricing" title="Transparent pricing for every service that matters." description="From a quick detail to a full repair, you’ll always know what the service includes and what it costs." />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => {
            const imageMap = [
              'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
              'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
              'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
              'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
              'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
              'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
            ]
            return <ServiceCard key={service.title} {...service} image={imageMap[index % imageMap.length]} />
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-[2rem] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.4)] lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#E5C598]">Trusted by busy DMV clients</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Our reviews speak louder than a sales pitch.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">With 4.8 stars across 1,242+ reviews, Roda has built its reputation on honesty, convenience, and beautiful results.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#5A1827]/30 p-3 text-[#E5C598]"><Sparkles size={18} /></div>
                <div>
                  <p className="text-4xl font-semibold text-white">4.8/5</p>
                  <p className="text-sm text-slate-400">from 1,242+ verified reviews</p>
                </div>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-300">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Pickup & drop-off</span><span className="font-semibold text-white">★★★★★</span></div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Transparent communication</span><span className="font-semibold text-white">★★★★★</span></div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"><span>Detailing results</span><span className="font-semibold text-white">★★★★★</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Client stories" title="Every booking is designed to feel calm, clear, and premium." description="From busy professionals to growing families, our clients return because the experience feels effortless." />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const imageMap = [
              'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
              'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
              'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
            ]
            return <TestimonialCard key={testimonial.name} {...testimonial} image={imageMap[index % imageMap.length]} />
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-[#0f1116]/80 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.32)] backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#E5C598]">Visit us</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Rockville location, ready when you are.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">We’re proudly serving Rockville, Bethesda, Silver Spring, North Potomac, and nearby DMV neighborhoods.</p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><MapPin size={18} className="mt-1 text-cyan-300" /><div><p className="font-semibold text-white">1460 Rockville Pike</p><p className="text-sm text-slate-400">Rockville, MD 20852</p></div></div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><Clock3 size={18} className="mt-1 text-cyan-300" /><div><p className="font-semibold text-white">Open daily</p><p className="text-sm text-slate-400">7:30 AM – 6 PM weekdays · 8 AM – 2 PM Saturday</p></div></div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><Phone size={18} className="mt-1 text-cyan-300" /><div><p className="font-semibold text-white">Call or book online</p><p className="text-sm text-slate-400">(240) 240-6511</p></div></div>
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 to-slate-950/80 p-8">
            <div className="flex items-center gap-3 text-[#E5C598]"><PaintbrushVertical size={20} /><p className="text-sm font-semibold uppercase tracking-[0.35em]">Book a service</p></div>
            <h3 className="mt-5 text-2xl font-semibold text-white">Let us handle the logistics.</h3>
            <p className="mt-3 text-lg leading-8 text-slate-300">Choose your service, share your pickup details, and we’ll take the rest from there.</p>
            <div className="mt-6 overflow-hidden rounded-[1.15rem] aspect-[4/3] sm:aspect-[5/4]">
              <img src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1000&q=80&fm=jpg&crop=entropy&cs=tinysrgb" alt="Polished luxury car in a modern workshop" className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
            </div>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#7B1F33] px-5 py-3 font-semibold text-[#f5ecdf] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(122,31,51,0.35)]">Get started <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
