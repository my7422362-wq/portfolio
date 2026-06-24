import { motion } from 'framer-motion'
import GradientButton from './GradientButton'
import Navbar from './Navbar'

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Completed' },
  { value: '80+', label: 'Happy Clients' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}




function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen overflow-hidden bg-[var(--color-bg)] px-5 pt-28 text-[var(--color-text)] sm:px-8 lg:px-10"
    >
      <div className="absolute left-[-12%] top-[-18%] size-[520px] rounded-full bg-[#ff6fae]/18 blur-[130px]" />
      <div className="absolute bottom-[-20%] right-[-10%] size-[560px] rounded-full bg-[#ff9d63]/14 blur-[140px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_34%),linear-gradient(135deg,rgba(255,111,174,0.06),transparent_32%,rgba(255,157,99,0.07))]" />
      <Navbar />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center pb-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl pt-10 lg:pt-0 text-center"
        >
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.42em] text-[#ffcfab]/80">
            Hello, I am Nada Hashem
          </p>
          <h1 className="text-[clamp(4.6rem,11vw,9.4rem)] font-black leading-[0.82] tracking-normal">
            <span className="block bg-gradient-to-r from-[#ff5fa2] to-[#ffb36b] bg-clip-text text-transparent">
              Graphic
            </span>
            <span className="block bg-gradient-to-r from-[#ff5fa2] to-[#ffb36b] bg-clip-text text-transparent">
              Designer
            </span>

          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
            A creative Graphic Designer specializing in visual identity,
             branding, and digital experiences. I craft clean,
              impactful designs that tell stories and connect with people.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#works" className="inline-block">
              <GradientButton>View My Work</GradientButton>
            </a>
            <a
              href="https://drive.google.com/drive/folders/1fJ6_7Q8gM1ZPX1cNOTewBxMXWSMY39rn?usp=drive_link"
              className="inline-block"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GradientButton variant="secondary">View Drive</GradientButton>
            </a>
          </div>

          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-3 rounded-[2rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] p-3 shadow-[0_25px_85px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:gap-5 sm:p-5">
            {stats.map((item) => (
              <div className="px-2 py-3 text-center sm:text-left" key={item.label}>
                <strong className="block text-3xl font-black text-[var(--color-text)] sm:text-4xl">
                  {item.value}
                </strong>
                <span className="mt-2 block text-xs font-medium leading-5 text-[var(--color-soft)] sm:text-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default HeroSection

