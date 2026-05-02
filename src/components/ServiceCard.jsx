import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { galleryAssets } from '../data/content'

const spanClasses = {
  lg: 'lg:col-span-2',
  md: 'lg:col-span-1',
}

export default function ServiceCard({ code, title, price, description, features, span = 'md' }) {
  const imageMap = {
    'RO-01': galleryAssets[0]?.src || '',
    'RO-02': galleryAssets[1]?.src || '',
    'RO-03': galleryAssets[2]?.src || '',
    'RO-04': galleryAssets[3]?.src || '',
    'RO-05': galleryAssets[4]?.src || '',
    'RO-06': galleryAssets[5]?.src || '',
  }

  const currentImage = imageMap[code] || galleryAssets[0]?.src

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      className={`work-order flex flex-col justify-between p-7 shadow-xl rounded-none transition-all duration-300 ${spanClasses[span]}`}
      style={{ backdropFilter: 'blur(10px)', backgroundColor: 'var(--concrete-dim)' }}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-[var(--rust)] text-[var(--ink)]">
            {code}
          </span>
          <span className="font-mono text-sm font-black px-3 py-1 rounded-sm shadow-inner" style={{ backgroundColor: 'var(--petrol)', color: 'var(--ink)' }}>
            {price}
          </span>
        </div>

        {/* Service Image Preview Integration */}
        <div className="mt-5 aspect-[16/10] overflow-hidden rounded-sm bg-[var(--concrete)] relative shadow-md border border-[var(--petrol)]/40">
          <img
            src={currentImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        <h3 className="mt-5 font-display text-3xl font-black uppercase tracking-wide" style={{ color: 'var(--ink)' }}>
          {title}
        </h3>
        <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--steel)' }}>
          {description}
        </p>
      </div>

      <div>
        <div className="ticket-divider my-6" />
        <ul className="space-y-2.5 text-sm font-medium" style={{ color: 'var(--ink)' }}>
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2.5">
              <CheckCircle2 size={16} style={{ color: 'var(--rust)' }} className="shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <Link
          to="/contact"
          className="mt-6 inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider transition-all hover:translate-x-1"
          style={{ color: 'var(--brass)' }}
        >
          Book this service <ArrowRight size={16} />
        </Link>
      </div>
    </motion.article>
  )
}