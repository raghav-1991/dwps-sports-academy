import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 focus-visible:outline-2'

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[15px]',
  lg: 'px-8 py-4 text-base',
}

const variants = {
  primary:
    'bg-pitch-500 text-white hover:bg-pitch-600 shadow-[0_10px_30px_-12px_rgba(0,99,53,0.6)] hover:shadow-[0_16px_40px_-12px_rgba(0,99,53,0.7)] hover:-translate-y-0.5',
  volt:
    'bg-volt text-pitch-800 hover:bg-volt-light shadow-[0_10px_30px_-12px_rgba(126,224,31,0.6)] hover:-translate-y-0.5',
  outline:
    'border border-pitch-500/30 text-pitch-700 hover:border-pitch-500 hover:bg-pitch-50',
  ghost: 'text-pitch-700 hover:bg-pitch-50',
  dark: 'bg-ink text-white hover:bg-pitch-800 hover:-translate-y-0.5',
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className = '',
  ...props
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  )

  if (to) return <Link to={to} className={cls} {...props}>{inner}</Link>
  if (href)
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cls} {...props}>
        {inner}
      </a>
    )
  return <button className={cls} {...props}>{inner}</button>
}
