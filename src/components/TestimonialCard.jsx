import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export default function TestimonialCard({ initials, quote, name, role }) {
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="work-order relative p-7 flex flex-col justify-between shadow-lg bg-[var(--concrete-dim)] rounded-sm"
    >
      <div className="absolute top-6 right-6 opacity-10" style={{ color: 'var(--rust)' }}>
        <Quote size={48} />
      </div>
      <div>
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center font-display text-lg font-black shadow-md rounded-sm"
            style={{ backgroundColor: 'var(--rust)', color: 'var(--ink)' }}
          >
            {initials}
          </div>
          <div>
            <p className="font-display text-lg font-bold uppercase tracking-wide" style={{ color: 'var(--ink)' }}>{name}</p>
            <p className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--steel)' }}>{role}</p>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-1" style={{ color: 'var(--brass)' }}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} size={15} fill="currentColor" />
          ))}
        </div>
        <p className="mt-4 text-base italic leading-relaxed" style={{ color: 'var(--ink)' }}>
          "{quote}"
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-dashed" style={{ borderColor: 'var(--petrol)' }}>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--rust)' }}>
          Verified Local Review
        </span>
      </div>
    </motion.article>
  )
}