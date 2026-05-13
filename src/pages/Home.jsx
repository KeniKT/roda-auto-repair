import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Wrench, Shield, Clock, Star, MapPin, Phone } from 'lucide-react'
import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import { business, services, testimonials, steps, values, galleryAssets, fleetAssets, aboutAssets } from '../data/content'

export default function Home() {
  return (
    <>
      <SEOHead
        title="Auto Repair Center of Oxon Hill | 31+ Years Trusted Mechanic"
        description="Auto Repair Center of Oxon Hill at 6216 Livingston Rd provides specialized oil changes, engine work, brake jobs, tires, and state inspections with honest pricing."
        path="/"
      />

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-24 sm:px-6 lg:px-8 overflow-hidden bg-[var(--concrete)]">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 border px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] shadow-sm mb-6" style={{ borderColor: 'var(--rust)', backgroundColor: 'var(--concrete-dim)', color: 'var(--brass)' }}>
              <Star size={14} fill="currentColor" /> {business.rating}-Star Rated ({business.reviewCount} Reviews) • Over 31 Years in Business
            </div>
            <h1 className="font-display text-5xl font-black uppercase tracking-tight leading-[0.95] sm:text-6xl lg:text-7xl text-[var(--ink)]">
              Honest Diagnostics & Skilled Mechanics in <span style={{ color: 'var(--rust)' }}>Oxon Hill</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl leading-relaxed font-normal text-[var(--steel)]">
              Located at {business.address}. Built on fair pricing, transparent explanations where we show you the worn part first, and repairs done right the very first time.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider shadow-xl transition-transform hover:-translate-y-1 bg-[var(--rust)] text-[var(--ink)]"
              >
                Book Appointment <ArrowRight size={18} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border-2 px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider transition-colors hover:bg-[var(--concrete-dim)] border-[var(--steel)] text-[var(--ink)]"
              >
                Explore Services
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-4 border-t pt-6 border-[var(--petrol)]/40">
              <div>
                <p className="font-display text-3xl font-black text-[var(--brass)]">31+</p>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--steel)]">Years Experience</p>
              </div>
              <div>
                <p className="font-display text-3xl font-black text-[var(--brass)]">4.6★</p>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--steel)]">Google Rating</p>
              </div>
              <div>
                <p className="font-display text-3xl font-black text-[var(--brass)]">100%</p>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--steel)]">Transparent Work</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="work-order p-3 shadow-2xl">
              <div className="overflow-hidden aspect-[4/3] relative bg-[var(--concrete-dim)]">
                <img
                  src={galleryAssets[0].src}
                  alt="Auto Repair Center of Oxon Hill Workshop Bay"
                  className="w-full h-full object-contain rounded-sm transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--petrol-dark)] via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest px-2.5 py-1 bg-[var(--rust)] text-[var(--ink)] font-bold">
                      Active Bay Floor
                    </span>
                    <p className="mt-2 font-display text-2xl font-black uppercase text-[var(--ink)]">
                      6216 Livingston Rd, Oxon Hill, MD
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Unique 10-Asset Showcase Gallery Integration */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-[var(--concrete-dim)] border-y border-[var(--petrol)]/40">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Visual Showcase"
            title="Inside Our Cutting-Edge Workshop"
            description="Explore our fully equipped service bays, precision diagnostic gear, and professional mechanical team at work."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryAssets.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="work-order p-2 shadow-lg group overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[var(--petrol-dark)]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                      {img.alt}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Fleet / Repairs secondary assets grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {fleetAssets.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="work-order p-3 shadow-lg group overflow-hidden flex flex-col sm:flex-row items-center gap-4 bg-[var(--concrete)]"
              >
                <div className="w-full sm:w-1/2 aspect-[16/10] overflow-hidden relative">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="w-full sm:w-1/2 p-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--rust)] font-bold">Specialized Service</span>
                  <h3 className="mt-2 font-display text-2xl font-black uppercase text-[var(--ink)]">{img.alt}</h3>
                  <p className="mt-2 text-sm text-[var(--steel)]">Precision automotive servicing delivered with exact diagnostic clarity.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 py-24 sm:px-6 lg:px-8 bg-[var(--concrete)]">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Core Services"
            title="Expert Automotive Care Menu"
            description="From oil changes and brake jobs to Maryland state inspections and engine work, our skilled mechanics handle it all with fair pricing."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.code} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline & Steps Section */}
      <section className="px-4 py-24 sm:px-6 lg:px-8 border-t border-[var(--petrol)]/40 bg-[var(--concrete-dim)]">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Project Timeline & Steps"
            title="3–7 Business Days Delivery Flow"
            description="We respect your schedule with clear review periods, upfront changes approval, and rapid turnaround times."
            align="center"
          />

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="work-order p-8 relative bg-[var(--concrete)] shadow-xl"
              >
                <div className="font-display text-6xl font-black opacity-20 absolute top-4 right-6 text-[var(--brass)]">
                  {step.num}
                </div>
                <span className="inline-block px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest bg-[var(--rust)] text-[var(--ink)] mb-4">
                  Step {step.num}
                </span>
                <h3 className="font-display text-3xl font-black uppercase tracking-wide text-[var(--ink)]">
                  {step.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--steel)]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Customer Testimonials Section */}
      <section className="px-4 py-24 sm:px-6 lg:px-8 bg-[var(--concrete)]">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Real Customer Reviews"
            title="What Drivers Say About Us"
            description="Over 90+ verified reviews and a 4.6-star rating built on honest diagnostics and genuine customer care."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <TestimonialCard key={idx} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner with Guaranteed High Contrast Text Colors */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-[var(--petrol-dark)] text-[var(--ink)] border-t border-[var(--petrol)]/40">
        <div className="mx-auto max-w-5xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--brass)] font-bold">
            Book Your Appointment Today
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-wide sm:text-5xl lg:text-6xl text-[var(--ink)]">
            Ready for Honest Auto Repair in Oxon Hill?
          </h2>
          <p className="mt-6 text-lg sm:text-xl font-light max-w-2xl mx-auto text-[var(--steel)]">
            Visit our shop at <strong className="text-[var(--ink)]">{business.address}</strong> or call us directly at <strong className="text-[var(--ink)]">{business.phone}</strong> for expert diagnostics and fair pricing.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${business.phoneHref}`}
              className="inline-flex items-center gap-2 px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider shadow-2xl transition-transform hover:scale-105 bg-[var(--rust)] text-[var(--ink)] rounded-sm"
            >
              <Phone size={18} /> Call {business.phone}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border-2 px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider transition-colors hover:bg-white/10 border-[var(--steel)] text-[var(--ink)] rounded-sm"
            >
              Contact & Directions
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}