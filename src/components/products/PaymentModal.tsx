'use client'

import { X, Smartphone, DollarSign, QrCode } from 'lucide-react'
import Button from '@/components/ui/Button'

interface PaymentModalProps {
  onClose: () => void
}

const methods = [
  {
    icon: <Smartphone size={22} color="#4DA6FF" />,
    name: 'Zelle',
    description: 'Transferência instantânea via Zelle',
    color: '#4DA6FF',
  },
  {
    icon: <QrCode size={22} color="#25D366" />,
    name: 'Pix',
    description: 'Pagamento via Pix (Brasil)',
    color: '#25D366',
  },
  {
    icon: <DollarSign size={22} color="#FFB44D" />,
    name: 'Cash',
    description: 'Dinheiro em espécie (combinado)',
    color: '#FFB44D',
  },
]

export default function PaymentModal({ onClose }: PaymentModalProps) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'rgba(18,18,22,0.95)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '24px',
          padding: '28px',
          maxWidth: '420px',
          width: '100%',
          position: 'relative',
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(255,255,255,0.08)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'rgba(255,255,255,0.6)',
            transition: 'all 0.2s',
          }}
        >
          <X size={16} />
        </button>

        <h3
          style={{
            color: 'rgba(255,255,255,0.95)',
            fontSize: '18px',
            fontWeight: 700,
            marginBottom: '6px',
          }}
        >
          Formas de Pagamento
        </h3>

        <p
          style={{
            color: 'rgba(255,255,255,0.4)',
            fontSize: '13px',
            marginBottom: '24px',
            lineHeight: '1.5',
          }}
        >
          Os pagamentos são combinados diretamente com o vendedor após o contato.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {methods.map((method) => (
            <div
              key={method.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '14px 16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '14px',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: `${method.color}18`,
                  border: `1px solid ${method.color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {method.icon}
              </div>
              <div>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.9)',
                    fontWeight: 600,
                    fontSize: '15px',
                  }}
                >
                  {method.name}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>
                  {method.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: '20px',
            padding: '14px',
            background: 'rgba(77,166,255,0.08)',
            border: '1px solid rgba(77,166,255,0.2)',
            borderRadius: '12px',
            fontSize: '13px',
            color: 'rgba(77,166,255,0.9)',
            textAlign: 'center',
            lineHeight: '1.5',
          }}
        >
          💡 Entre em contato com o vendedor para combinar a forma de pagamento.
        </div>

        <Button
          variant="secondary"
          fullWidth
          onClick={onClose}
          style={{ marginTop: '16px' }}
        >
          Fechar
        </Button>
      </div>
    </div>
  )
}
