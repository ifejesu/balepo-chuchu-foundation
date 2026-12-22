import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = {
  open: boolean
  onClose: () => void
  labelledBy?: string
  label?: string
  id?: string
  className: string
  children: ReactNode
}

/**
 * Built on the native <dialog>, which supplies the focus trap, the inert page behind it,
 * Escape to close and the return of focus. This adds exit animation and scroll locking.
 */
export function Dialog({ open, onClose, labelledBy, label, id, className, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [mounted, setMounted] = useState(open)
  if (open && !mounted) setMounted(true)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open) {
      dialog.removeAttribute('data-closing')
      if (!dialog.open) dialog.showModal()
      const root = document.documentElement
      root.style.paddingRight = `${window.innerWidth - root.clientWidth}px`
      root.classList.add('locked')
      return () => {
        root.classList.remove('locked')
        root.style.paddingRight = ''
      }
    }
    dialog.setAttribute('data-closing', '')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => {
      dialog.close()
      setMounted(false)
    }, still ? 0 : 280)
    return () => clearTimeout(timer)
  }, [open, mounted])

  if (!mounted) return null
  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={className}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClose={() => open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {children}
    </dialog>
  )
}

export function CloseButton({ onClick, className = '' }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={`group inline-flex min-h-11 items-center gap-3 text-[0.9375rem] font-semibold ${className}`}>
      Close
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:rotate-90">
        <path d="m4 4 12 12M16 4 4 16" />
      </svg>
    </button>
  )
}
