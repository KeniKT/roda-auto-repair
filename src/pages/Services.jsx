import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { services, business, serviceAssets } from '../data/content'
import { Phone, Wrench } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Services() {
  return (
    <>
      <SEOHead
        title="Services & Pricing | Auto Repair Center of Oxon Hill"
        description="Oil changes, brake service, engine work, tires, MD state inspections, and general repair at Auto Repair Center of Oxon Hill (301-839-9655)."
        path="/services"
      />
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Full service menu"
            title="Every ticket starts with a real inspection."
            description="Prices marked “quote on inspection” vary by vehicle and damage—we never guess at a number and bill you for the difference. Over 31 years of trusted fair pricing."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.code} {...service} />
            ))}
          </div>

          {/* Service Assets Showcase */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {serviceAssets.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="work-order p-3 shadow-xl"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </div>
                <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[var(--steel)] px-2">{img.alt}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start gap-6 border-2 p-8 sm:flex-row sm:items-center sm:justify-between shadow-xl" style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--concrete-dim)' }}>
            <div>
              <h3 className="font-display text-3xl font-black uppercase" style={{ color: 'var(--ink)' }}>Not seeing your issue on the list?</h3>
              <p className="mt-2 text-base text-[var(--steel)]">Call our skilled mechanics at the Oxon Hill shop and describe your symptom—most custom repairs fall outside fixed menus anyway.</p>
            </div>
            <a
              href={`tel:${business.phoneHref}`}
              className="inline-flex shrink-0 items-center gap-2 px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider shadow-lg transition-transform hover:scale-105"
              style={{ backgroundColor: 'var(--rust)', color: 'var(--concrete)' }}
            >
              <Phone size={18} /> {business.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}