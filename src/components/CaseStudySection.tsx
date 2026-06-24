import { motion } from 'framer-motion'
import GradientButton from './GradientButton'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const story = [
  {
    eyebrow: 'Case Study 01',
    title: (
      <>
        Crafting a{' '}
        <span className="bg-gradient-to-r from-[#ff6fae] to-[#ffb268] bg-clip-text text-transparent">
          distinct
        </span>{' '}
        brand system
      </>
    ),
    description:
      'A cinematic identity direction built for clarity, rhythm, and premium restraint—where every component feels intentional.',
  },
  {
    eyebrow: 'Case Study 02',
    title: (
      <>
        Designing{' '}
        <span className="bg-gradient-to-r from-[#ff73b5] to-[#ffb268] bg-clip-text text-transparent">
          editorial
        </span>{' '}
        campaign moments
      </>
    ),
    description:
      'A warm art direction paired with a modular layout system—crafted to scale across digital platforms without losing its soul.',
  },
]

function CaseStudySection() {
  return (
    <section
      id="case-study"
      className="relative overflow-hidden bg-[var(--color-bg)] px-5 py-24 text-[var(--color-text)] sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute left-[8%] top-[18%] size-72 rounded-full bg-[#ff6fae]/10 blur-[110px]" />
      <div className="absolute right-[10%] bottom-[12%] size-80 rounded-full bg-[#ff9d63]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[2.8rem] bg-gradient-to-br from-[#ff6fae]/35 to-[#ff9d63]/25 blur-sm" />
          <div className="relative overflow-hidden rounded-[2.8rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] shadow-[0_35px_110px_rgba(0,0,0,0.48)] backdrop-blur-2xl">
            <div className="overflow-hidden rounded-[2.2rem]">
              <img
                className="aspect-[4/5] w-full object-cover object-center"
                src="/hero.jpeg"
                alt="Case study visual preview"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
          className="relative"
        >
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.42em] text-[#ffcfab]/80">
            Case Study
          </p>

          <h2 className="max-w-3xl text-[clamp(2.8rem,6vw,5.8rem)] font-black leading-[0.94] tracking-normal">
            Storytelling that turns design into{' '}
            <span className="bg-gradient-to-r from-[#ff73b5] to-[#ffb268] bg-clip-text text-transparent">
              conviction
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
            A premium process built on structure, taste, and iteration. Each case study
            showcases the same luxury DNA—tight typography, glass depth, and cinematic
            glow.
          </p>

          <div className="mt-10 space-y-5">
            {story.map((s) => (
              <motion.div
                key={s.eyebrow}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-panel)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
              >
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--color-faint)]">
                  {s.eyebrow}
                </p>
                <h3 className="mt-3 text-2xl font-black tracking-normal text-[var(--color-text)]">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  {s.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <GradientButton>Request Full PDF</GradientButton>
          </div>
        </motion.div>
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
        className="relative z-10 mx-auto mt-14 max-w-7xl"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {['Research', 'Design System', 'Launch'].map((label) => (
            <div
              key={label}
              className="rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-panel)] px-4 py-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
            >
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--color-faint)]">
                Step
              </p>
              <p className="mt-3 text-xl font-black tracking-normal text-[var(--color-text)]">
                {label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default CaseStudySection

