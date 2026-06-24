import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#works' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const

const mobileNavLinks = [
  { label: 'About', href: '#about' },
  { label: 'Works', href: '#works' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const


function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return

  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}



function lockBodyScroll(locked: boolean) {
  if (typeof document === 'undefined') return

  const body = document.body

  if (locked) {
    body.style.overflow = 'hidden'
  } else {
    body.style.overflow = ''
  }
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    lockBodyScroll(isOpen)
    return () => lockBodyScroll(false)
  }, [isOpen])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsOpen(false)
    }

    if (isOpen) window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="absolute left-0 right-0 top-0 z-30"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
        {/* Logo LEFT (unchanged) */}
        <a className="flex items-center gap-3" href="#hero" aria-label="Nada designer home">
          <span className="grid size-11 place-items-center rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-panel)] text-lg font-black text-[var(--color-text)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
            N
          </span>
          <span className="hidden text-sm font-semibold uppercase tracking-[0.34em] text-[var(--color-soft)] sm:block">
            Nada
          </span>
        </a>

        {/* Desktop middle links (unchanged) */}
        <div className="hidden rounded-full border border-[color:var(--color-border)] bg-[var(--color-panel)] px-3 py-2 shadow-[0_18px_55px_rgba(0,0,0,0.3)] backdrop-blur-2xl md:flex">
          {navLinks.map((link) => (
            <a
              className="rounded-full px-5 py-2 text-sm font-medium text-[var(--color-soft)] transition hover:bg-[var(--color-panel-hover)] hover:text-[var(--color-text)]"
              href={link.href}
              key={link.href}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(link.href.slice(1))
              }}
            >
              {link.label}
            </a>
          ))}
        </div>


        {/* Desktop CTA (unchanged) */}
     
        {/* Mobile/tablet: Hamburger RIGHT */}
        <button
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
          className="ml-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-[var(--color-panel)] text-[var(--color-text)] shadow-[0_18px_45px_rgba(255,111,174,0.14)] backdrop-blur-xl transition hover:bg-[var(--color-panel-hover)] md:hidden"
        >
          <motion.span
            className="relative block size-5"
            animate={isOpen ? 'open' : 'closed'}
            variants={{
              closed: { rotate: 0 },
              open: { rotate: 0 },
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <motion.span
              className="absolute left-0 top-0 h-[2px] w-5 origin-left rounded-full bg-gradient-to-r from-[#ff6fae] to-[#ff9d63]"
              variants={{
                closed: { y: 0, rotate: 0, opacity: 1 },
                open: { y: 2.5, rotate: 45, opacity: 1 },
              }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
            <motion.span
              className="absolute left-0 top-2 h-[2px] w-5 origin-left rounded-full bg-gradient-to-r from-[#ff6fae] to-[#ff9d63]"
              variants={{
                closed: { y: 0, rotate: 0, opacity: 1 },
                open: { y: 2.5, rotate: -45, opacity: 1 },
              }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          </motion.span>

          <span className="sr-only">Menu</span>
        </button>
      </nav>

      {/* Mobile Drawer (right-side) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-nav-drawer"
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-[rgba(5,8,22,0.64)] backdrop-blur-[10px]"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            />

            {/* Drawer */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              className="absolute right-0 top-0 w-[75vw] max-w-[320px]"
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReducedMotion
                  ? { x: 0 }
                  : { x: '100%', opacity: 0 }
              }
              animate={
                prefersReducedMotion
                  ? { x: 0 }
                  : { x: 0, opacity: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { x: 0 }
                  : { x: '100%', opacity: 0 }
              }
              transition={{ duration: 0.32, ease: 'easeOut' }}
            >
              <div className="relative overflow-hidden rounded-l-[2rem] border border-[rgba(255,255,255,0.12)] bg-[rgba(8,11,29,0.78)] shadow-[0_35px_110px_rgba(0,0,0,0.48)] backdrop-blur-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,111,174,0.20),transparent_45%),radial-gradient(circle_at_90%_30%,rgba(255,157,99,0.16),transparent_40%)]" />

                {/* Drawer header */}
                <div className="relative flex items-start justify-between gap-4 p-5">
                  <a
                    className="flex items-center gap-3"
                    href="#hero"
                    onClick={() => setIsOpen(false)}
                    aria-label="Nada designer home"
                  >
                    <span className="grid size-11 place-items-center rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-panel)] text-lg font-black text-[var(--color-text)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                      N
                    </span>
                    <span className="text-sm font-semibold uppercase tracking-[0.34em] text-[var(--color-soft)] hidden sm:block">
                      N
                    </span>
                  </a>

                  <motion.button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setIsOpen(false)}
                    whileHover={{ scale: 1.04, boxShadow: '0 0 0 6px rgba(255,111,174,0.10)' }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.06)] text-[var(--color-text)] shadow-[0_18px_45px_rgba(255,111,174,0.10)] backdrop-blur-xl transition hover:bg-[rgba(255,255,255,0.10)]"
                  >
                    <span className="sr-only">Close</span>
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{ rotate: isOpen ? 0 : 0 }}
                      className="relative block h-[16px] w-[16px]"
                    >
                      {/* X icon (two crossing lines) */}
                      <span className="absolute left-1/2 top-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#ff6fae] to-[#ff9d63] rotate-45 origin-center" />
                      <span className="absolute left-1/2 top-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#ff6fae] to-[#ff9d63] -rotate-45 origin-center" />
                    </motion.span>
                  </motion.button>
                </div>

                {/* Drawer content */}
                <div className="relative px-5 pb-8">
                  <motion.nav
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={{
                      closed: {},
                      open: {
                        transition: {
                          staggerChildren: 0.06,
                          delayChildren: 0.10,
                        },
                      },
                    }}
                    className="pt-2"
                  >
                    <ul className="space-y-4">
                      {mobileNavLinks.map((link) => (
                        <motion.li
                          key={link.label}
                          variants={{
                            closed: { opacity: 0, y: 10 },
                            open: { opacity: 1, y: 0 },
                          }}
                        >
                          <a
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between rounded-[1.6rem] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.055)] px-5 py-[18px] text-[1.05rem] font-bold tracking-normal text-[var(--color-text)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition hover:-translate-y-[1px] hover:border-[#ff8a79]/35 hover:bg-[rgba(255,255,255,0.085)]"
                          >
                            <span className="leading-none">{link.label}</span>
                            <span className="text-sm font-black text-transparent bg-gradient-to-r from-[#ff6fae] to-[#ff9d63] bg-clip-text">
                              →
                            </span>
                          </a>
                        </motion.li>
                      ))}
                    </ul>


                  </motion.nav>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar


