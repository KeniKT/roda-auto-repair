import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'
import { business } from '../data/content'
import { Phone, MapPin, Clock3, Send, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <SEOHead
        title="Contact & Bookings | Auto Repair Center of Oxon Hill"
        description="Book your appointment at Auto Repair Center of Oxon Hill. Call +1 301-839-9655 or visit 6216 Livingston Rd, Oxon Hill, MD 20745."
        path="/contact"
      />
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Get in touch"
            title="Book Your Service or Repair Slot."
            description="Have a noise, check-engine light, or need a Maryland state inspection? Reach out to our skilled team directly."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="work-order p-8 shadow-xl">
              <p className="font-mono text-xs uppercase tracking-[0.3em] font-bold" style={{ color: 'var(--steel)' }}>Direct Information</p>
              <div className="mt-6 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin size={22} className="mt-1 shrink-0" style={{ color: 'var(--rust)' }} />
                  <div>
                    <p className="font-display text-lg font-bold uppercase" style={{ color: 'var(--ink)' }}>Shop Address</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--steel)' }}>{business.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={22} className="mt-1 shrink-0" style={{ color: 'var(--rust)' }} />
                  <div>
                    <p className="font-display text-lg font-bold uppercase" style={{ color: 'var(--ink)' }}>Phone Number</p>
                    <a href={`tel:${business.phoneHref}`} className="text-sm font-bold hover:underline" style={{ color: 'var(--petrol)' }}>{business.phone}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock3 size={22} className="mt-1 shrink-0" style={{ color: 'var(--rust)' }} />
                  <div>
                    <p className="font-display text-lg font-bold uppercase" style={{ color: 'var(--ink)' }}>Working Hours</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--steel)' }}>{business.hoursFull}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-2 p-8 shadow-xl" style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--concrete-dim)' }}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] font-bold" style={{ color: 'var(--petrol)' }}>Appointment Request</p>
              <h3 className="mt-2 font-display text-2xl font-black uppercase" style={{ color: 'var(--ink)' }}>Send Us a Service Inquiry</h3>

              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 p-6 bg-[var(--concrete)] border-2 border-[var(--rust)] text-center">
                  <CheckCircle2 size={40} className="mx-auto text-[var(--rust)]" />
                  <h4 className="mt-4 font-display text-2xl font-bold uppercase">Work Order Inquiry Received</h4>
                  <p className="mt-2 text-sm text-[var(--steel)]">Thank you! We will call you back shortly at {business.phone} to confirm your appointment time.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ink)' }}>Your Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full border-2 p-3 font-mono text-sm bg-[var(--concrete)] focus:outline-none focus:border-[var(--rust)]" style={{ borderColor: 'var(--ink)' }} />
                  </div>
                  <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ink)' }}>Phone Number</label>
                    <input required type="tel" placeholder="+1 (301) 000-0000" className="w-full border-2 p-3 font-mono text-sm bg-[var(--concrete)] focus:outline-none focus:border-[var(--rust)]" style={{ borderColor: 'var(--ink)' }} />
                  </div>
                  <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ink)' }}>Vehicle Issue / Service Needed</label>
                    <textarea required rows={4} placeholder="Describe the symptom (noise, check-engine light, oil change, inspection...)" className="w-full border-2 p-3 font-mono text-sm bg-[var(--concrete)] focus:outline-none focus:border-[var(--rust)]" style={{ borderColor: 'var(--ink)' }} />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 font-mono text-sm font-bold uppercase tracking-wider shadow-lg transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: 'var(--rust)', color: 'var(--concrete)' }}
                  >
                    Submit Work Order Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}