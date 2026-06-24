type GradientButtonProps = {
  children: string
  variant?: 'primary' | 'secondary'
}

function GradientButton({ children, variant = 'primary' }: GradientButtonProps) {
  const base =
    'inline-flex h-13 items-center justify-center rounded-full px-7 text-sm font-semibold tracking-wide transition duration-300'

  const styles =
    variant === 'primary'
      ? [
          'bg-gradient-to-r from-[#ff5fa2] to-[#ffb36b]',
          'text-[var(--color-button-text)]',
          'shadow-[0_18px_48px_rgba(255,77,141,0.18)]',
          'hover:shadow-[0_24px_70px_rgba(255,138,61,0.22)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,77,141,0.35)]',
        ].join(' ')
      : [
          'border border-[color:var(--color-border)]',
          'bg-[var(--color-panel)]',
          'text-[var(--color-text)]',
          'backdrop-blur-xl',
          'hover:border-[rgba(255,138,61,0.45)]',
          'hover:bg-[var(--color-panel-hover)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,77,141,0.25)]',
        ].join(' ')

  return <button className={`${base} ${styles}`}>{children}</button>
}

export default GradientButton


