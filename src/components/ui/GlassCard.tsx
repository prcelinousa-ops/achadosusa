import { ReactNode, CSSProperties } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  hover?: boolean
  onClick?: () => void
}

export default function GlassCard({
  children,
  className = '',
  style,
  hover = false,
  onClick,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`glass ${hover ? 'glass-hover' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}
