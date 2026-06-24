import React from 'react'

type GlassCardProps = {
  className?: string
  children: React.ReactNode
}

export default function GlassCard({ className = '', children }: GlassCardProps) {
  return (
    <div
      className={`rounded-[2rem] border border-[color:var(--color-border)] bg-[var(--color-panel)] p-4 shadow-[0_35px_110px_rgba(0,0,0,0.48)] backdrop-blur-2xl ${className}`}
    >
      {children}
    </div>
  )
}

