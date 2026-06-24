import { motion } from 'framer-motion'

type Project = {
  title: string
  description: string
  tools: string[]
  image: string
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

function createProjectImage(
  title: string,
  accent: string,
  accentSoft: string,
  background: string,
) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 680">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${accent}"/>
          <stop offset="1" stop-color="${accentSoft}"/>
        </linearGradient>
        <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="38"/>
        </filter>
      </defs>
      <rect width="900" height="680" fill="${background}"/>
      <circle cx="720" cy="110" r="190" fill="${accent}" opacity="0.18" filter="url(#blur)"/>
      <circle cx="130" cy="590" r="210" fill="${accentSoft}" opacity="0.16" filter="url(#blur)"/>
      <rect x="86" y="76" width="728" height="528" rx="58" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.16)"/>
      <rect x="132" y="126" width="270" height="350" rx="34" fill="url(#g)" opacity="0.96"/>
      <rect x="440" y="126" width="328" height="74" rx="24" fill="rgba(255,255,255,0.18)"/>
      <rect x="440" y="230" width="245" height="28" rx="14" fill="rgba(255,255,255,0.14)"/>
      <rect x="440" y="282" width="292" height="28" rx="14" fill="rgba(255,255,255,0.1)"/>
      <rect x="440" y="386" width="118" height="118" rx="32" fill="rgba(255,255,255,0.12)"/>
      <rect x="586" y="386" width="118" height="118" rx="32" fill="rgba(255,255,255,0.09)"/>
      <path d="M132 486 C240 410 305 585 402 462 L402 548 L132 548 Z" fill="rgba(5,8,22,0.24)"/>
      <text x="132" y="562" fill="rgba(255,255,255,0.82)" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="800">${title}</text>
    </svg>
  `

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const projects: Project[] = [
  {
    title: 'Lunara Identity',
    description: 'A cinematic brand system for a boutique beauty studio.',
    tools: ['Photoshop', 'Illustrator', 'Figma'],
    image: createProjectImage('Lunara', '#ff6fae', '#ff9d63', '#080a1a'),
  },
  {
    title: 'Muse Campaign',
    description: 'Editorial social campaign with bold typography and warm art direction.',
    tools: ['Photoshop', 'InDesign', 'Lightroom'],
    image: createProjectImage('Muse', '#ff8aa0', '#ffd0ac', '#070817'),
  },
  {
    title: 'Velvet Packaging',
    description: 'Premium packaging concept built around contrast, depth, and restraint.',
    tools: ['Illustrator', 'Photoshop', 'Figma'],
    image: createProjectImage('Velvet', '#e95dd1', '#ffb268', '#090b20'),
  },
  {
    title: 'Noir Studio',
    description: 'Minimal portfolio direction for a contemporary creative studio.',
    tools: ['Figma', 'Photoshop', 'After Effects'],
    image: createProjectImage('Noir', '#ff73b5', '#8d7cff', '#050816'),
  },
  {
    title: 'Aurora Posters',
    description: 'A poster series using layered gradients, motion rhythm, and scale.',
    tools: ['Photoshop', 'Illustrator', 'After Effects'],
    image: createProjectImage('Aurora', '#ff9d63', '#ff6fae', '#080a18'),
  },
  {
    title: 'Maison Socials',
    description: 'Refined templates and content system for a luxury lifestyle brand.',
    tools: ['Figma', 'Photoshop', 'InDesign'],
    image: createProjectImage('Maison', '#ffd0ac', '#ff73b5', '#06091c'),
  },
]

function ProjectsSection() {
  return (
<section
      id="works"
      className="relative overflow-hidden bg-[var(--color-bg)] px-5 py-24 text-[var(--color-text)] sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute left-[-8%] top-[10%] size-96 rounded-full bg-[#ff6fae]/10 blur-[130px]" />
      <div className="absolute right-[-10%] bottom-[8%] size-[460px] rounded-full bg-[#ff9d63]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.42em] text-[#ffcfab]/80">
              Selected Works
            </p>
            <h2 className="max-w-4xl text-[clamp(2.8rem,6vw,5.8rem)] font-black leading-[0.94] tracking-normal">
              Projects shaped with{' '}
              <span className="bg-gradient-to-r from-[#ff73b5] to-[#ffb268] bg-clip-text text-transparent">
                clarity
              </span>{' '}
              and visual impact.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-[var(--color-muted)]">
            A curated mix of identity, campaign, packaging, and digital design work
            crafted for premium, expressive brand experiences.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: 'easeOut' }}
              className="group overflow-hidden rounded-[2rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] p-3 shadow-[0_25px_85px_rgba(0,0,0,0.32)] backdrop-blur-2xl transition duration-500 hover:-translate-y-2 hover:border-[#ff8a79]/35 hover:bg-[var(--color-panel)] hover:shadow-[0_35px_110px_rgba(255,111,174,0.16)]"
              key={project.title}
            >
              <div className="relative overflow-hidden rounded-[1.55rem] bg-[var(--color-surface)]">
                <img
                  className="aspect-[1.18/1] w-full object-cover transition duration-700 group-hover:scale-110 group-hover:blur-[1px]"
                  src={project.image}
                  alt={`${project.title} project preview`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/88 via-[#050816]/8 to-transparent opacity-45 transition duration-500 group-hover:opacity-75" />
                <div className="absolute inset-x-4 bottom-4 translate-y-5 rounded-2xl border border-[color:var(--color-border)] bg-[var(--color-surface)] p-4 opacity-0 shadow-[0_22px_55px_rgba(0,0,0,0.4)] backdrop-blur-xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-medium leading-6 text-[var(--color-muted)]">
                    View case study, art direction, and final design system.
                  </p>
                </div>
              </div>

              <div className="px-2 pb-3 pt-6">
                <h3 className="text-2xl font-black tracking-normal text-[var(--color-text)]">
                  {project.title}
                </h3>
                <p className="mt-3 min-h-14 text-sm leading-6 text-[var(--color-muted)]">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      className="rounded-full border border-[color:var(--color-border)] bg-[var(--color-panel)] px-3 py-1.5 text-xs font-semibold text-[var(--color-soft)]"
                      key={tool}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection

