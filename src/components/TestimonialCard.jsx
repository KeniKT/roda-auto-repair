import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function TestimonialCard({ quote, name, role, image }) {
  return (
    <motion.article whileHover={{ y: -6, scale: 1.01 }} className="glass-panel rounded-[1.5rem] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.24)]">
      <div className="mb-5 overflow-hidden rounded-[1.05rem] aspect-[4/3] sm:aspect-[5/4]">
        <img src={image} alt={name} className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
      </div>
      <div className="flex items-center gap-1 text-[#E5C598]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={16} fill="currentColor" />
        ))}
      </div>
      <p className="mt-4 text-lg leading-8 text-slate-200">“{quote}”</p>
      <div className="mt-6">
        <p className="font-semibold text-white">{name}</p>
        <p className="text-sm text-slate-400">{role}</p>
      </div>
    </motion.article>
  )
}
