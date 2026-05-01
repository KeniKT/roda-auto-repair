import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      <p
        className="inline-block border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.25em] shadow-sm rounded-sm"
        style={{ borderColor: 'var(--rust)', color: 'var(--brass)', backgroundColor: 'var(--concrete-dim)' }}
      >
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight leading-[0.95] sm:text-5xl lg:text-6xl" style={{ color: 'var(--ink)' }}>
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-lg leading-relaxed sm:text-xl" style={{ color: 'var(--steel)' }}>
          {description}
        </p>
      )}
    </motion.div>
  )
}