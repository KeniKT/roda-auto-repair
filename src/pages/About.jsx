import SEOHead from '../components/SEOHead'
import SectionHeading from '../components/SectionHeading'

export default function About() {
  return (
    <>
      <SEOHead title="About Roda | Free Pickup Auto Repair" description="Learn about Roda Auto Repair’s mission to make car care effortless, transparent, and premium for every DMV client." path="/about" />
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_30px_90px_rgba(2,8,23,0.3)] lg:p-12">
          <SectionHeading eyebrow="About" title="A premium auto experience built around trust." description="Roda exists to make car care simpler, clearer, and more rewarding for busy people who value time and confidence." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Our mission</h3>
              <p className="mt-3 text-lg leading-8 text-slate-300">To make auto care effortless and transparent for every customer in the DMV through honest service, premium delivery, and exceptional craftsmanship.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Our values</h3>
              <p className="mt-3 text-lg leading-8 text-slate-300">Convenience, transparency, quality, and respect for the client’s time and budget.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
