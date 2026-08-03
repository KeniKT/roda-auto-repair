import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { ArrowRight, Clock3, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import SEOHead from '../components/SEOHead'

const schema = z.object({
  name: z.string().min(2, 'Please add your name.'),
  phone: z.string().min(7, 'Please add a valid phone number.'),
  vehicle: z.string().min(2, 'Please share your vehicle info.'),
  service: z.string().min(2, 'Tell us what you need.'),
  address: z.string().min(5, 'Please add a pickup address.'),
  time: z.string().min(2, 'Please share your preferred time.'),
})

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 900))
    setSubmitted(true)
  }

  return (
    <>
      <SEOHead title="Book Pickup | Roda Auto Repair" description="Book your free pickup and schedule auto repair, maintenance, or detailing with Roda Auto Repair in Rockville, MD." path="/contact" />
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_30px_90px_rgba(2,8,23,0.3)]">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Book free pickup</p>
            <h1 className="mt-4 text-3xl font-semibold text-white">We’ll handle the pickup and keep you updated.</h1>
            <p className="mt-4 text-lg leading-8 text-slate-300">Share a few details and we’ll confirm your service plan and pickup window.</p>
            <div className="mt-8 overflow-hidden rounded-[1.25rem] aspect-[4/3] sm:aspect-[5/4]">
              <img src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80&fm=jpg&crop=entropy&cs=tinysrgb" alt="Valet pickup and delivery at a premium service location" className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
            </div>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><MapPin size={18} className="mt-1 text-cyan-300" /><div><p className="font-semibold text-white">Location</p><p className="text-sm text-slate-400">1460 Rockville Pike, Rockville, MD 20852</p></div></div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><Clock3 size={18} className="mt-1 text-cyan-300" /><div><p className="font-semibold text-white">Hours</p><p className="text-sm text-slate-400">Mon-Fri 7:30 AM – 6 PM · Sat 8 AM – 2 PM</p></div></div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"><Phone size={18} className="mt-1 text-cyan-300" /><div><p className="font-semibold text-white">Call</p><p className="text-sm text-slate-400">(240) 240-6511</p></div></div>
            </div>
          </div>

          <motion.form onSubmit={handleSubmit(onSubmit)} className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_30px_90px_rgba(2,8,23,0.3)] backdrop-blur-xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm text-slate-300">
                <span className="mb-2 block font-medium text-white">Name</span>
                <input {...register('name')} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20" />
                {errors.name && <p className="mt-2 text-sm text-rose-300">{errors.name.message}</p>}
              </label>
              <label className="text-sm text-slate-300">
                <span className="mb-2 block font-medium text-white">Phone</span>
                <input {...register('phone')} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20" />
                {errors.phone && <p className="mt-2 text-sm text-rose-300">{errors.phone.message}</p>}
              </label>
              <label className="text-sm text-slate-300">
                <span className="mb-2 block font-medium text-white">Vehicle</span>
                <input {...register('vehicle')} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20" placeholder="2018 Honda Civic" />
                {errors.vehicle && <p className="mt-2 text-sm text-rose-300">{errors.vehicle.message}</p>}
              </label>
              <label className="text-sm text-slate-300">
                <span className="mb-2 block font-medium text-white">Service needed</span>
                <input {...register('service')} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20" placeholder="Brake pads + inspection" />
                {errors.service && <p className="mt-2 text-sm text-rose-300">{errors.service.message}</p>}
              </label>
              <label className="sm:col-span-2 text-sm text-slate-300">
                <span className="mb-2 block font-medium text-white">Pickup address</span>
                <input {...register('address')} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20" placeholder="Where should we collect your car?" />
                {errors.address && <p className="mt-2 text-sm text-rose-300">{errors.address.message}</p>}
              </label>
              <label className="sm:col-span-2 text-sm text-slate-300">
                <span className="mb-2 block font-medium text-white">Preferred time</span>
                <input {...register('time')} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20" placeholder="Tomorrow morning" />
                {errors.time && <p className="mt-2 text-sm text-rose-300">{errors.time.message}</p>}
              </label>
            </div>
            <button type="submit" disabled={isSubmitting} className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70">
              {isSubmitting ? 'Submitting…' : 'Request pickup'} <Send size={16} />
            </button>
            {submitted && <p className="mt-4 text-sm text-emerald-300">Thanks — we’ll contact you shortly to confirm the pickup.</p>}
          </motion.form>
        </div>
      </section>
    </>
  )
}
