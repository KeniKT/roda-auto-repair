import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'
import { values, business, aboutAssets } from '../data/content'
import { motion } from 'framer-motion'
import { ShieldCheck, Wrench, Award, CheckCircle } from 'lucide-react'

export default function About() {
  return (
    <>
      <SEOHead
        title="About | Auto Repair Center of Oxon Hill"
        description="Auto Repair Center of Oxon Hill is a Livingston Road auto shop with over 31 years in business, built on honest diagnostics, fair pricing, and skilled mechanics."
        path="/about"
      />
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="About the shop"
            title="31 Years of Trust on Livingston Road."
            description="We're a single-location, full-service auto shop at 6216 Livingston Rd — not a franchise counter or impersonal chain. Every technician who touches your car works right out of this building."
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {aboutAssets.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="work-order p-3 shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </div>
                <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[var(--steel)] px-2">{img.alt}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            <div className="border-2 p-8 shadow-md" style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--concrete-dim)' }}>
              <div className="flex items-center gap-3">
                <Award size={24} style={{ color: 'var(--rust)' }} />
                <p className="font-mono text-xs uppercase tracking-[0.3em] font-bold" style={{ color: 'var(--petrol)' }}>Why customers come back</p>
              </div>
              <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--ink)' }}>
                {business.rating}-star rating across {business.reviewCount} reviews ({business.totalContextRating}), built over {business.yearsInBusiness} on honest diagnostics, fair pricing, and master mechanics who show you the worn part first.
              </p>
            </div>
            <div className="work-order p-8 shadow-md">
              <div className="flex items-center gap-3">
                <Wrench size={24} style={{ color: 'var(--rust)' }} />
                <p className="font-mono text-xs uppercase tracking-[0.3em] font-bold" style={{ color: 'var(--steel)' }}>What we work on</p>
              </div>
              <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--ink)' }}>
                Specialized auto-services including oil changes, expert repairs, Maryland state inspections, engine work, tire services, and comprehensive brake jobs.
              </p>
            </div>
          </div>

          <div className="mt-20">
            <h3 className="font-display text-3xl font-black uppercase tracking-wide" style={{ color: 'var(--ink)' }}>How we run the shop</h3>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {values.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-t-4 pt-6 work-order p-6 shadow-lg bg-[var(--concrete)]"
                  style={{ borderColor: 'var(--rust)' }}
                >
                  <h4 className="font-display text-2xl font-bold uppercase" style={{ color: 'var(--ink)' }}>{item.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--steel)' }}>{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}