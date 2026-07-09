import { motion } from 'framer-motion'

import capcutLogo from '../assets/skills/capcut.svg'


type Skill = {
  name: string
  logo: 'photoshop' | 'illustrator' | 'capcut' | 'figma' | 'after-effects' | 'premiere'
  level: number
  focus: string
}

const skills: Skill[] = [
  {
    name: 'Adobe Photoshop',
    logo: 'photoshop',
    level: 94,
    focus: 'Retouching, campaigns, and visual compositing',
  },
  {
    name: 'Adobe Illustrator',
    logo: 'illustrator',
    level: 91,
    focus: 'Logos, vector systems, and brand assets',
  },
  {
    name: 'CapCut',
    logo: 'capcut',
    level: 86,
    focus: 'professional video editing, transitions, and social media content',
  },
  {
    name: 'Figma',
    logo: 'figma',
    level: 89,
    focus: 'Digital interfaces, prototypes, and design systems',
  },
  {
    name: 'Adobe After Effects',
    logo: 'after-effects',
    level: 82,
    focus: 'Motion graphics, reveals, and visual rhythm',
  },
  {
    name: 'Adobe Premiere Pro',
    logo: 'premiere',
    level: 80,
    focus: 'Short-form edits, reels, and campaign cuts',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const adobeLogos = {
  photoshop: {
    label: 'Photoshop logo',
    letters: 'Ps',
    border: '#31a8ff',
    fill: '#001e36',
    text: '#31a8ff',
  },
  illustrator: {
    label: 'Illustrator logo',
    letters: 'Ai',
    border: '#ff9a00',
    fill: '#330000',
    text: '#ff9a00',
  },
  capcut: {
    label: 'CapCut',
    letters: 'CC',
    border: '#ff3366',
    fill: '#2e001f',
    text: '#ff6aa4',
  },
  'after-effects': {
    label: 'After Effects logo',
    letters: 'Ae',
    border: '#9999ff',
    fill: '#1f1646',
    text: '#c9c8ff',
  },
  premiere: {
    label: 'Premiere Pro logo',
    letters: 'Pr',
    border: '#9999ff',
    fill: '#1f123f',
    text: '#d2c8ff',
  },
}

function AppLogo({ type }: { type: Skill['logo'] }) {
  if (type === 'figma') {
    return (
      <svg
        aria-label="Figma logo"
        className="size-9"
        role="img"
        viewBox="0 0 38 56"
      >
        <circle cx="14" cy="14" r="14" fill="#f24e1e" />
        <circle cx="14" cy="28" r="14" fill="#a259ff" />
        <circle cx="14" cy="42" r="14" fill="#0acf83" />
        <circle cx="28" cy="14" r="14" fill="#ff7262" />
        <circle cx="28" cy="28" r="14" fill="#1abcfe" />
      </svg>
    )
  }

  if (type === 'capcut') {
    return (
      <img
        src="/capcut.svg"
        alt="CapCut logo"
        className="size-11"
        aria-label="CapCut logo"
      />
    )
  }

  const logo = adobeLogos[type]

  return (
    <svg
      aria-label={logo.label}
      className="size-11"
      role="img"
      viewBox="0 0 64 64"
    >
      <rect
        width="56"
        height="56"
        x="4"
        y="4"
        rx="13"
        fill={logo.fill}
        stroke={logo.border}
        strokeWidth="3"
      />
      <text
        fill={logo.text}
        fontFamily="Inter, Arial, sans-serif"
        fontSize="24"
        fontWeight="800"
        x="32"
        y="40"
        textAnchor="middle"
      >
        {logo.letters}
      </text>
    </svg>
  )
}

function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[var(--color-bg)] px-5 py-24 text-[var(--color-text)] sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute left-[12%] top-[18%] size-72 rounded-full bg-[#ff6fae]/10 blur-[120px]" />
      <div className="absolute bottom-[8%] right-[4%] size-96 rounded-full bg-[#ff9d63]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="mx-auto mb-12 max-w-4xl text-center lg:mb-16"
        >
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.42em] text-[#ffcfab]/80">
            My Skills
          </p>
          <h2 className="text-[clamp(2.8rem,6vw,5.8rem)] font-black leading-[0.94] tracking-normal">
            Skills {' '}
            <span className="bg-gradient-to-r from-[#ff73b5] to-[#ffb268] bg-clip-text text-transparent">
              & 
            </span>{' '}
            Expertise
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
            A focused creative toolkit for identity design, digital campaigns,
            editorial systems, and refined motion-led brand moments.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: 'easeOut' }}
              whileHover={{ y: -8, scale: 1.015 }}
              className="group rounded-[2rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] p-5 shadow-[0_25px_85px_rgba(0,0,0,0.3)] backdrop-blur-2xl transition duration-500 hover:border-[#ff8a79]/35 hover:bg-[var(--color-panel)] hover:shadow-[0_35px_110px_rgba(255,111,174,0.16)]"
              key={skill.name}
            >
              <div className="mb-7 flex items-start justify-between gap-4">
                <div className="grid size-16 place-items-center rounded-2xl border border-[color:var(--color-border)] bg-gradient-to-br from-[#ff6fae]/22 to-[#ff9d63]/14 text-xl font-black text-[var(--color-text)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_48px_rgba(255,111,174,0.12)] transition duration-500 group-hover:border-[#ff8a79]/35 group-hover:shadow-[0_0_45px_rgba(255,111,174,0.2)]">
                  <AppLogo type={skill.logo} />
                </div>
                <span className="rounded-full border border-[color:var(--color-border)] bg-[var(--color-panel)] px-3 py-1.5 text-xs font-bold text-[#ffcfab]/80">
                  {skill.level}%
                </span>
              </div>

              <h3 className="overflow-hidden text-ellipsis whitespace-nowrap text-2xl font-black tracking-normal text-[var(--color-text)]">
                {skill.name}
              </h3>
              <p className="mt-3 min-h-12 overflow-hidden text-ellipsis whitespace-nowrap text-sm leading-6 text-[var(--color-muted)]">
                {skill.focus}
              </p>


              <div className="mt-7 h-2 overflow-hidden rounded-full bg-[var(--color-panel)]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1, delay: 0.15 + index * 0.05, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#ff6fae] to-[#ff9d63] shadow-[0_0_28px_rgba(255,111,174,0.42)]"
                />
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: 0.18, ease: 'easeOut' }}
          className="mt-8 flex flex-wrap justify-center gap-3 rounded-[2rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] p-4 backdrop-blur-2xl"
        >
          {skills.map((skill) => (
            <span
              className="rounded-full border border-[color:var(--color-border)] bg-[var(--color-panel)] px-4 py-2 text-sm font-semibold text-[var(--color-soft)] transition duration-300 hover:border-[#ff8a79]/35 hover:bg-[var(--color-panel-hover)] hover:text-[var(--color-text)]"
              key={skill.name}
            >
              {skill.name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsSection

