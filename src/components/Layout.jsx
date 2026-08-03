import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Clock3, MapPin, Phone, MessageCircleMore, Sparkles, Globe2 } from 'lucide-react'
import { motion } from 'framer-motion'
import PageLoader from './PageLoader'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/locations', label: 'Locations' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden text-slate-100">
      <PageLoader />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0C10]/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3 transition-transform duration-300 hover:-translate-y-0.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5C598]/40 bg-[#5A1827]/20 text-lg font-semibold text-[#E5C598] shadow-[0_0_30px_rgba(122,31,51,0.24)]">
              R
            </div>
            <div>
              <p className="text-lg font-semibold text-white">Roda Auto Repair</p>
              <p className="text-sm text-slate-400">Concierge care, real expertise</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-all duration-300 ${isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className="hidden rounded-full border border-[#7B1F33]/50 bg-[#5A1827]/20 px-4 py-2 text-sm font-semibold text-[#E5C598] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7B1F33]/30 md:inline-flex">
            Book pickup
          </Link>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 bg-[#0B0C10]/90">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Roda Auto Repair</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Premium care, effortless booking.</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
              Free valet pickup, honest pricing, and tech-forward service designed for busy DMV professionals and families.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="tel:+12402406511" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"><Phone size={16} /> (240) 240-6511</a>
              <a href="https://instagram.com/rodacarrepair" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"><Sparkles size={16} /> Instagram</a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Visit us</h3>
            <ul className="mt-4 space-y-3 text-slate-300">
              <li className="flex items-start gap-2"><MapPin size={16} className="mt-1 text-cyan-300" /> 1460 Rockville Pike, Rockville, MD 20852</li>
              <li className="flex items-start gap-2"><Clock3 size={16} className="mt-1 text-cyan-300" /> Mon-Fri 7:30 AM – 6 PM • Sat 8 AM – 2 PM</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Follow</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="https://facebook.com/tryroda" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-cyan-300"><Globe2 size={18} /></a>
              <a href="https://youtube.com/@rodacarrepair" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-cyan-300"><Globe2 size={18} /></a>
              <a href="https://instagram.com/rodacarrepair" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-cyan-300"><Sparkles size={18} /></a>
              <a href="https://tiktok.com/@rodacarrepair" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-cyan-300"><MessageCircleMore size={18} /></a>
            </div>
          </div>
        </div>
      </footer>

      <motion.div
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#7B1F33]/40 bg-[#12141A]/95 p-3 backdrop-blur-xl md:hidden"
      >
        <Link to="/contact" className="flex items-center justify-center gap-2 rounded-full bg-[#7B1F33] px-4 py-3 text-sm font-semibold text-[#f5ecdf] transition-transform duration-300 hover:scale-[1.01]">
          <ArrowRight size={16} /> Book free pickup
        </Link>
      </motion.div>
    </div>
  )
}
