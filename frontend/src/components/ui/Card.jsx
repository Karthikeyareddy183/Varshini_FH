import { Link } from 'react-router-dom'
import clsx from 'clsx'

export default function Card({
  children,
  className,
  to,
  hover = true,
  padding = true,
  ...props
}) {
  const baseStyles = clsx(
    'bg-white rounded-2xl shadow-lg overflow-hidden',
    hover && 'transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl',
    className
  )

  const content = padding ? <div className="p-6">{children}</div> : children

  if (to) {
    return (
      <Link to={to} className={baseStyles} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <div className={baseStyles} {...props}>
      {content}
    </div>
  )
}

export function CardImage({ src, alt, className }) {
  return (
    <div className={clsx('aspect-video overflow-hidden', className)}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
    </div>
  )
}

export function CardHeader({ children, className }) {
  return <div className={clsx('mb-4', className)}>{children}</div>
}

export function CardTitle({ children, className }) {
  return (
    <h3 className={clsx('font-serif font-semibold text-xl text-gray-900', className)}>
      {children}
    </h3>
  )
}

export function CardDescription({ children, className }) {
  return (
    <p className={clsx('text-gray-600 text-sm leading-relaxed', className)}>
      {children}
    </p>
  )
}
