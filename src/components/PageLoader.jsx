import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-6 backdrop-blur-md"
          style={{ backgroundColor: 'var(--concrete)' }}
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute h-24 w-24 rounded-full border-4 border-dashed animate-spin" style={{ borderColor: 'var(--rust)', animationDuration: '6s' }} />
            <div className="flex h-16 w-16 items-center justify-center font-display text-2xl font-black shadow-lg rounded-sm" style={{ backgroundColor: 'var(--rust)', color: 'var(--ink)' }}>
              ARC
            </div>
          </div>
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.4em]" style={{ color: 'var(--brass)' }}>
              Opening work order · Oxon Hill Hub
            </p>
            <div className="mt-2 h-1 w-36 overflow-hidden rounded-full mx-auto" style={{ backgroundColor: 'var(--concrete-dim)' }}>
              <motion.div
                className="h-full"
                style={{ backgroundColor: 'var(--rust)' }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}