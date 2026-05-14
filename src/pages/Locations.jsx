import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'
import { business, nearbyAreas } from '../data/content'
import { MapPin, Clock3, Phone, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Locations() {
  return (
    <>
      <SEOHead
        title="Service Area | Auto Repair Center of Oxon Hill"
        description="Auto Repair Center of Oxon Hill is located at 6216 Livingston Rd, Oxon Hill, MD 20745, serving National Harbor, Fort Washington, Temple Hills, and Prince George's County."
        path="/locations"
      />
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="One shop, one address"
            title="Livingston Road, Oxon Hill."
            description="We maintain a single dedicated location so the same skilled mechanics examine and service your car every single visit."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="work-order p-8 shadow-xl">
              <p className="font-mono text-xs uppercase tracking-[0.3em] font-bold" style={{ color: 'var(--steel)' }}>Shop details</p>
              <div className="mt-6 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="mt-1 shrink-0" style={{ color: 'var(--rust)' }} />
                  <div>
                    <p className="font-display text-lg font-bold uppercase" style={{ color: 'var(--ink)' }}>Address</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--steel)' }}>{business.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock3 size={20} className="mt-1 shrink-0" style={{ color: 'var(--rust)' }} />
                  <div>
                    <p className="font-display text-lg font-bold uppercase" style={{ color: 'var(--ink)' }}>Hours</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--steel)' }}>{business.hoursFull}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={20} className="mt-1 shrink-0" style={{ color: 'var(--rust)' }} />
                  <div>
                    <p className="font-display text-lg font-bold uppercase" style={{ color: 'var(--ink)' }}>Call Ahead</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--steel)' }}>{business.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between border-2 p-8 shadow-xl" style={{ borderColor: 'var(--ink)', backgroundColor: 'var(--concrete-dim)' }}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] font-bold" style={{ color: 'var(--petrol)' }}>Coverage Radius</p>
                <h3 className="mt-3 font-display text-3xl font-black uppercase" style={{ color: 'var(--ink)' }}>Also Serving Prince George's County</h3>
              </div>
              <div className="my-8 flex justify-center">
                <svg width="220" height="220" viewBox="0 0 220 220" aria-hidden="true">
                  <circle cx="110" cy="110" r="95" fill="none" stroke="var(--steel)" strokeWidth="1" strokeDasharray="3 6" />
                  <circle cx="110" cy="110" r="65" fill="none" stroke="var(--steel)" strokeWidth="1" strokeDasharray="3 6" />
                  <circle cx="110" cy="110" r="35" fill="none" stroke="var(--steel)" strokeWidth="1" strokeDasharray="3 6" />
                  <circle cx="110" cy="110" r="7" fill="var(--rust)" />
                  <text x="110" y="138" textAnchor="middle" className="font-mono text-[10px] font-bold" fill="var(--ink)">6216 Livingston Rd</text>
                </svg>
              </div>
              <div className="flex flex-wrap gap-2">
                {nearbyAreas.map((area) => (
                  <span
                    key={area}
                    className="border-2 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide bg-[var(--concrete)] shadow-sm"
                    style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}