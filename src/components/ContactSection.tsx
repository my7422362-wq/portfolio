import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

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
]


function ContactSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    const missingName = name.length === 0
    const missingEmail = email.length === 0
    const missingMessage = message.length === 0

    // Simple validation feedback using native constraint UI
    const nameInput = form.elements.namedItem('name') as HTMLInputElement | null
    const emailInput = form.elements.namedItem('email') as HTMLInputElement | null
    const messageInput = form.elements.namedItem('message') as HTMLTextAreaElement | null

    if (missingName && nameInput) nameInput.setCustomValidity('Name is required')
    if (!missingName && nameInput) nameInput.setCustomValidity('')

    if (missingEmail && emailInput) emailInput.setCustomValidity('Email is required')
    if (!missingEmail && emailInput) emailInput.setCustomValidity('')

    if (missingMessage && messageInput)
      messageInput.setCustomValidity('Message is required')
    if (!missingMessage && messageInput) messageInput.setCustomValidity('')

    if (missingName || missingEmail || missingMessage) {
      // Trigger browser validation UI
      if (nameInput && missingName) {
        nameInput.reportValidity()
        nameInput.focus()
        return
      }
      if (emailInput && missingEmail) {
        emailInput.reportValidity()
        emailInput.focus()
        return
      }
      if (messageInput && missingMessage) {
        messageInput.reportValidity()
        messageInput.focus()
        return
      }
      return
    }

    const waNumber = '201229594919'
    const text = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`

    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--color-bg)] px-5 py-24 text-[var(--color-text)] sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute left-[-10%] top-[8%] size-[430px] rounded-full bg-[#ff6fae]/12 blur-[140px]" />
      <div className="absolute bottom-[-12%] right-[-8%] size-[520px] rounded-full bg-[#ff9d63]/12 blur-[150px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.42em] text-[#ffcfab]/80">
            Contact Me
          </p>
          <h2 className="max-w-3xl text-[clamp(2.8rem,6vw,5.8rem)] font-black leading-[0.94] tracking-normal">
            Let&apos;s Work{' '}
            <span className="bg-gradient-to-r from-[#ff73b5] to-[#ffb268] bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
            Have a brand, campaign, or visual identity idea in mind? Send a
            message and let&apos;s shape it into something polished and memorable.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a
                className="rounded-full border border-[color:var(--color-border)] bg-[var(--color-panel)] px-4 py-2.5 text-sm font-semibold text-[var(--color-soft)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#ff8a79]/40 hover:bg-[var(--color-panel-hover)] hover:text-[var(--color-text)] hover:shadow-[0_18px_45px_rgba(255,111,174,0.14)]"
                href={link.url}
                key={link.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
          className="rounded-[2.4rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] p-4 shadow-[0_35px_110px_rgba(0,0,0,0.42)] backdrop-blur-2xl sm:p-6 lg:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="group block">
              <span className="mb-3 block text-sm font-bold text-[var(--color-soft)]">
                Name
              </span>
              <input
                className="h-14 w-full rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-surface)] px-5 text-base font-medium text-[var(--color-text)] outline-none transition duration-300 placeholder:text-[var(--color-faint)] focus:border-[#ff8a79]/55 focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_4px_rgba(255,111,174,0.1)]"
                name="name"
                placeholder="Your name"
                type="text"
              />
            </label>

            <label className="group block">
              <span className="mb-3 block text-sm font-bold text-[var(--color-soft)]">
                Email
              </span>
              <input
                className="h-14 w-full rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-surface)] px-5 text-base font-medium text-[var(--color-text)] outline-none transition duration-300 placeholder:text-[var(--color-faint)] focus:border-[#ff8a79]/55 focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_4px_rgba(255,111,174,0.1)]"
                name="email"
                placeholder="you@email.com"
                type="email"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="mb-3 block text-sm font-bold text-[var(--color-soft)]">
              Message
            </span>
            <textarea
              className="min-h-44 w-full resize-none rounded-[1.35rem] border border-[color:var(--color-border)] bg-[var(--color-surface)] px-5 py-4 text-base font-medium leading-7 text-[var(--color-text)] outline-none transition duration-300 placeholder:text-[var(--color-faint)] focus:border-[#ff8a79]/55 focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_4px_rgba(255,111,174,0.1)]"
              name="message"
              placeholder="Tell me about your project, timeline, and creative direction..."
            />
          </label>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
           
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#ff6fae] to-[#ff9d63] px-8 text-sm font-black tracking-wide text-[#140612] shadow-[0_18px_48px_rgba(255,111,174,0.34)] transition duration-300 hover:shadow-[0_20px_60px_rgba(255,157,99,0.42)]"
              type="submit"
            >
              Send Message
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  )
}

export default ContactSection

