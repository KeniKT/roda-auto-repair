import { Star } from 'lucide-react'

export default function TestimonialCard({ quote, name, role }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.24)]">
      <div className="flex items-center gap-1 text-amber-400">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={16} fill="currentColor" />
        ))}
      </div>
      <p className="mt-4 text-lg leading-8 text-slate-200">“{quote}”</p>
      <div className="mt-6">
        <p className="font-semibold text-white">{name}</p>
        <p className="text-sm text-slate-400">{role}</p>
      </div>
    </article>
  )
}
