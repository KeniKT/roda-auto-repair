import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ title, price, description, features, accent }) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(8,15,30,0.4)] backdrop-blur transition hover:-translate-y-1 hover:border-cyan-400/50">
      <div className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${accent}`}>{title}</div>
      <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      <div className="mt-6 flex items-end justify-between">
        <div>
          <p className="text-3xl font-semibold text-white">{price}</p>
          <p className="text-sm text-slate-400">transparent pricing</p>
        </div>
        <button className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm font-medium text-slate-100 transition group-hover:border-cyan-400/50 group-hover:text-cyan-300">
          Learn more <ArrowRight size={16} />
        </button>
      </div>
      <ul className="mt-6 space-y-2 text-sm text-slate-300">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  )
}
