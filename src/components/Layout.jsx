import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MapPin, Clock3, ArrowUpRight, Wrench, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import PageLoader from './PageLoader'
import { business } from '../data/content'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/locations', label: 'Service Area' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { pathname } = useLocation()

  // Automatically scroll to top of page on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="relative min-h-screen flex flex-col selection:bg-[var(--rust)] selection:text-[var(--ink)]" style={{ backgroundColor: 'var(--concrete)', color: 'var(--ink)' }}>
      <PageLoader />

      {/* Clean, Professional Sticky Navigation Header */}
      <header className="sticky top-0 z-40 border-b bg-[var(--concrete)]/95 backdrop-blur-md shadow-sm" style={{ borderColor: 'var(--petrol)' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          
          {/* Brand Logo & Details */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <div
              className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center font-display text-xl font-black shadow-sm transition-transform group-hover:scale-105 rounded"
              style={{ backgroundColor: 'var(--rust)', color: 'var(--ink)' }}
            >
              ARC
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base sm:text-lg font-extrabold uppercase tracking-tight text-[var(--ink)] leading-none">
                {business.name}
              </span>
              <span className="font-mono text-[11px] font-medium text-[var(--steel)] mt-0.5">
                Oxon Hill, MD 20745
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `font-mono text-xs font-bold uppercase tracking-widest transition-colors relative py-1.5 ${isActive ? 'text-[var(--rust)]' : 'text-[var(--ink)] hover:text-[var(--rust)]'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--rust)]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider shadow-sm transition-all hover:opacity-90 rounded"
              style={{ backgroundColor: 'var(--rust)', color: 'var(--ink)' }}
            >
              Book Appointment <ArrowUpRight size={14} />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded transition-colors text-[var(--ink)] hover:text-[var(--rust)] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b bg-[var(--concrete-dim)] overflow-hidden shadow-xl relative z-30"
            style={{ borderColor: 'var(--petrol)' }}
          >
            <nav className="flex flex-col px-6 py-6 space-y-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `font-mono text-sm font-bold uppercase tracking-wider transition-colors py-2 border-b border-[var(--petrol)]/10 ${isActive ? 'text-[var(--rust)] pl-2' : 'text-[var(--ink)]'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-2">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 font-mono text-xs font-bold uppercase tracking-wider shadow rounded"
                  style={{ backgroundColor: 'var(--rust)', color: 'var(--ink)' }}
                >
                  Book Appointment <ArrowUpRight size={14} />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page Content */}
      <main className="flex-grow">{children}</main>

      {/* Professional Responsive Footer */}
      <footer className="diagonal-top mt-20 pt-16 pb-16" style={{ backgroundColor: 'var(--petrol-dark)', color: 'var(--concrete)' }}>
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--rust)' }}>
              <Wrench size={14} /> Professional Auto Care
            </div>
            <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-wide text-white">{business.name}</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-stone-300 font-light">
              Specialized auto-service joint providing trusted oil changes, engine diagnostics, state inspections, and honest mechanical repairs on Livingston Road.
            </p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--rust)' }}>Oxon Hill Location</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-stone-300">
              <li className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-[var(--rust)]" /> <span className="text-white">{business.address}</span></li>
              <li className="flex items-start gap-3"><Clock3 size={18} className="mt-0.5 shrink-0 text-[var(--rust)]" /> <span className="text-white">{business.hoursFull}</span></li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--rust)' }}>Local Reputation</h3>
            <div className="mt-4 flex items-baseline gap-3">
              <p className="font-display text-5xl font-black text-[var(--brass)]">{business.rating}</p>
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-wider text-[var(--brass)]">Verified Excellence</p>
                <p className="font-mono text-xs text-stone-400">{business.reviewCount} verified reviews</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-mono text-stone-400">
              Built on honest diagnostics, fair pricing, and skilled master mechanics serving Prince George's County.
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 py-6 text-center text-xs font-mono text-stone-400">
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </div>
      </footer>
    </div>
  )
}