import { motion } from 'framer-motion'

type Project = {
  title: string
  video: string
  driveUrl: string
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const projects: Project[] = [
  {
    title: 'AI Commercial Ads',
    video: '/v1.mp4',
    driveUrl: 'https://drive.google.com/drive/folders/1nqJcjswO0NNvFeMhQDp5kpZtCNg_aljj?usp=sharing',
  },
  {
    title: 'Color Grading',
    video: '/v2.mp4',
    driveUrl: 'https://drive.google.com/drive/folders/1TYd7ZdiGB3rzoQpOmdlQIyXOHhG3dMrJ?usp=sharing',
  },
  {
    title: 'Corporate Videos',
    video: '/v3.mp4',
    driveUrl: 'https://drive.google.com/drive/folders/1c5rbM247J4STobluNGL-EAKwh7zIMyat?usp=sharing',
  },
  {
    title: 'Fitness & Events',
    video: '/v4.mp4',
    driveUrl: 'https://drive.google.com/drive/folders/1bePt97SNesaJth8jFKBufPLU75Pb0e2Z?usp=sharing',
  },
  {
    title: 'Medical',
    video: '/v5.mp4',
    driveUrl: 'https://drive.google.com/drive/folders/14sqsL5UFUgDGqhBmE5hCmHG71RbrDuM4?usp=sharing',
  },

{
    title: 'Real State',
    video: '/v7.mp4',
    driveUrl: 'https://drive.google.com/drive/folders/1SSd1OSNkPf7vxNxVgG03aFXRO8nRKL8_?usp=sharing',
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
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.42em] text-[#ffcfab]/80">Selected Works</p>
            <h2 className="max-w-4xl text-[clamp(2.8rem,6vw,5.8rem)] font-black leading-[0.94] tracking-normal">
              Featured {' '}
              <span className="bg-gradient-to-r from-[#ff73b5] to-[#ffb268] bg-clip-text text-transparent">Work</span>{' '}
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-[var(--color-muted)]">
            Discover a selection of my best video editing projects, crafted to deliver engaging visuals, compelling storytelling, and professional-quality results.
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
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="aspect-[1.18/1] w-full object-cover rounded-[1.55rem]"
                >
                  <source src={project.video} type="video/mp4" />
                </video>
              </div>

              <div className="px-2 pb-3 pt-6">
                <h3 className="text-2xl font-black tracking-normal text-[var(--color-text)]">{project.title}</h3>

                <div className="mt-5">
                  <a
                    href={project.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#ff73b5] to-[#ffb268] px-5 py-2.5 text-sm font-bold text-white shadow-[0_15px_45px_rgba(255,111,174,0.25)] transition duration-500 hover:shadow-[0_25px_65px_rgba(255,111,174,0.35)]"
                  >
                    View Project
                  </a>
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

