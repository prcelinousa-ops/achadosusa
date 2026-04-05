import { ReactNode, ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'whatsapp'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  fullWidth?: boolean
}

const variants = {
  primary: {
    background: 'linear-gradient(135deg, #4DA6FF, #2D8FE8)',
    border: 'none',
    color: 'white',
    boxShadow: '0 4px 20px rgba(77,166,255,0.3)',
  },
  secondary: {
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: 'rgba(255,255,255,0.9)',
    boxShadow: 'none',
  },
  ghost: {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.12)',
    color: 'rgba(255,255,255,0.6)',
    boxShadow: 'none',
  },
  danger: {
    background: 'rgba(255,70,70,0.12)',
    border: '1px solid rgba(255,70,70,0.25)',
    color: '#FF6B6B',
    boxShadow: 'none',
  },
  whatsapp: {
    background: 'linear-gradient(135deg, #25D366, #1ebe5d)',
    border: 'none',
    color: 'white',
    boxShadow: '0 4px 20px rgba(37,211,102,0.3)',
  },
}

const sizes = {
  sm: { padding: '8px 14px', fontSize: '13px', borderRadius: '10px' },
  md: { padding: '12px 20px', fontSize: '14px', borderRadius: '12px' },
  lg: { padding: '15px 28px', fontSize: '16px', borderRadius: '14px' },
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const v = variants[variant]
  const s = sizes[size]
  const isDisabled = disabled || loading

  return (
    <button
      disabled={isDisabled}
      style={{
        ...v,
        ...s,
        width: fullWidth ? '100%' : 'auto',
        fontWeight: 600,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.5 : 1,
        transition: 'all 0.2s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.transform = 'translateY(-1px)'
          e.currentTarget.style.filter = 'brightness(1.1)'
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.filter = 'brightness(1)'
      }}
      {...props}
    >
      {loading ? (
        <>
          <span
            style={{
              width: 14,
              height: 14,
              border: '2px solid currentColor',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              display: 'inline-block',
              animation: 'spin 0.7s linear infinite',
            }}
          />
          Aguarde...
        </>
      ) : (
        children
      )}
    </button>
  )
}
