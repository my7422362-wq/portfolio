import React from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.42em] text-[#ffcfab]/80">
        {eyebrow}
      </p>

      <h2 className="text-[clamp(2.8rem,6vw,5.8rem)] font-black leading-[0.94] tracking-normal">
        {title}
      </h2>
      {description ? (
        <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  )
}



