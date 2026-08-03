import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/content'

export default function Services() {
  return (
    <>
      <SEOHead title="Services & Pricing | Roda Auto Repair" description="Explore Roda Auto Repair services including maintenance, repair, alignment, diagnostics, and detailing with transparent pricing." path="/services" />
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 overflow-hidden rounded-[2rem] aspect-[16/9] sm:aspect-[21/9] lg:aspect-[16/7]">
            <img src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1400&q=80&fm=jpg&crop=entropy&cs=tinysrgb" alt="Detailing studio and polished luxury vehicle" className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
          </div>
          <SectionHeading eyebrow="Services" title="A modern garage built around clarity and convenience." description="Everything is priced clearly and explained simply so you can decide with confidence." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
