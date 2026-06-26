import { motion } from 'framer-motion'
import GradientButton from './GradientButton'

const skills = ['Video Editing', 'Motion Graphics', 'Color Grading', 'Sound Design', 'Adobe Premiere Pro', 'CapCut']

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--color-bg)] px-5 py-24 text-[var(--color-text)] sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute left-[8%] top-[18%] size-72 rounded-full bg-[#ff6fae]/10 blur-[110px]" />
      <div className="absolute right-[10%] bottom-[12%] size-80 rounded-full bg-[#ff9d63]/10 blur-[120px]" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.92fr_1fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[2.8rem] bg-gradient-to-br from-[#ff6fae]/35 to-[#ff9d63]/25 blur-sm" />
          <div className="relative overflow-hidden rounded-[2.8rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] p-4 shadow-[0_35px_110px_rgba(0,0,0,0.48)] backdrop-blur-2xl">
            <div className="overflow-hidden rounded-[2.2rem]">
              <img
                className="aspect-[4/5] w-full object-cover object-center"
                src="/photo.jpeg"
                alt="Designer workspace showcase"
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
        >
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.42em] text-[#ffcfab]/80">
            About Me
          </p>
          <h2 className="max-w-3xl text-[clamp(2.8rem,6vw,5.8rem)] font-black leading-[0.94] tracking-normal">
            Crafting Stories{' '}
            <span className="bg-gradient-to-r from-[#ff73b5] to-[#ffb268] bg-clip-text text-transparent">
              Through
            </span>{' '}
            Video
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
           I'm a passionate Video Editor focused on creating high-quality, engaging videos that connect with audiences. From editing and color grading to motion graphics, I combine creativity and attention to detail to deliver content that stands out.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {skills.map((skill) => (
              <div
                className="rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-panel)] px-4 py-5 text-center text-sm font-semibold text-[var(--color-text)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition hover:border-[#ff8a79]/35 hover:bg-[var(--color-panel)]"
                key={skill}
              >
                {skill}
              </div>
            ))}
          </div>



          <div className="mt-10">
            <a href="#works" className="inline-block">
              <GradientButton>View My Work</GradientButton>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection

