import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const socialLinks = [
  {
    name: 'WhatsApp',
    url: 'https://wa.me/201229594919',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/nadodd_hashem?igsh=bW9oZnkyc3d1cm9h',
  },
  {
    name: 'Portfolio Drive',
    url: 'https://drive.google.com/drive/folders/1fJ6_7Q8gM1ZPX1cNOTewBxMXWSMY39rn?usp=drive_link',
  },


{
  name: 'LinkedIn',
  url: 'https://www.linkedin.com/in/nada-hashem-596395420/',
},

]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--color-bg)] px-5 pb-8 pt-16 text-[var(--color-text)] sm:px-8 lg:px-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="absolute bottom-[-160px] left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-[#ff6fae]/8 blur-[140px]" />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative z-10 mx-auto max-w-7xl"
      >
        <div className="flex flex-col gap-10 rounded-[2.2rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] p-6 shadow-[0_25px_85px_rgba(0,0,0,0.24)] backdrop-blur-2xl md:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              className="inline-flex items-center gap-3"
              href="#hero"
              aria-label="Nada designer home"
            >
              <span className="grid size-12 place-items-center rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-panel)] text-lg font-black text-[var(--color-text)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                N
              </span>
              <span className="text-3xl font-black tracking-normal text-[var(--color-text)]">
                Nada
              </span>
            </a>
            <p className="mt-4 max-w-md text-base leading-7 text-[var(--color-muted)]">
              Designed with passion and purpose for brands that want to feel
              refined, memorable, and visually clear.
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:items-end">
            <nav className="flex flex-wrap gap-x-5 gap-y-3">
              {navLinks.map((link) => (
                <a
                  className="group relative text-sm font-semibold text-[var(--color-soft)] transition duration-300 hover:text-[var(--color-text)]"
                  href={link.href}
                  key={link.label}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-[#ff6fae] to-[#ff9d63] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              {socialLinks.map((link) => (
                <a
                  className="rounded-full border border-[color:var(--color-border)] bg-[var(--color-panel)] px-4 py-2 text-sm font-semibold text-[var(--color-soft)] transition duration-300 hover:-translate-y-1 hover:border-[#ff8a79]/35 hover:bg-[var(--color-panel-hover)] hover:text-[var(--color-text)] hover:shadow-[0_18px_45px_rgba(255,111,174,0.12)]"
                  href={link.url}
                  key={link.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-sm text-[var(--color-faint)] sm:flex-row sm:items-center sm:justify-between">
        
          <p>Graphic Designer Portfolio</p>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer

