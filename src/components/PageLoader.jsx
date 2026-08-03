import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1100)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl"
        >
          <div className="glass-panel relative overflow-hidden rounded-full border border-cyan-400/30 px-8 py-4 text-sm font-semibold uppercase tracking-[0.4em] text-cyan-200">
            <motion.span
              animate={{ x: ['-20%', '120%'] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
            />
            <span className="relative">Loading Roda</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
