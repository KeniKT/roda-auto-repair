import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/content'

export default function Services() {
  return (
    <>
      <SEOHead title="Services & Pricing | Roda Auto Repair" description="Explore Roda Auto Repair services including maintenance, repair, alignment, diagnostics, and detailing with transparent pricing." path="/services" />
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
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
