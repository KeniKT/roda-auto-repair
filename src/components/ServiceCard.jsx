import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ title, price, description, features, accent, image }) {
  return (
    <motion.article
      whileHover={{ y: -8, rotateX: 3, rotateY: -3, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 180, damping: 18 }}
      className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_rgba(2,8,23,0.35)] backdrop-blur-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      <div className="mb-5 overflow-hidden rounded-[1.1rem] aspect-[4/3] sm:aspect-[5/3]">
        <img src={image} alt={title} className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
      </div>
      <div className={`inline-flex rounded-full border border-white/10 px-3 py-1 text-sm font-medium ${accent}`}>{title}</div>
      <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      <div className="mt-6 flex items-end justify-between">
        <div>
          <p className="text-3xl font-semibold text-white">{price}</p>
          <p className="text-sm text-slate-400">transparent pricing</p>
        </div>
        <button className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm font-medium text-slate-100 transition duration-300 group-hover:border-[#E5C598]/40 group-hover:text-[#E5C598]">
          Learn more <ArrowRight size={16} />
        </button>
      </div>
      <ul className="mt-6 space-y-2 text-sm text-slate-300">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E5C598]" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.article>
  )
}
