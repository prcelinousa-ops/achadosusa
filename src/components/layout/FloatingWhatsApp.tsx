'use client'

import { MessageCircle } from 'lucide-react'

export default function FloatingWhatsApp() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '15551234567'
  const message = encodeURIComponent('Olá! Tenho interesse em produtos do AchadosUSA.')
  const url = `https://wa.me/${phone}?text=${message}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group"
      style={{
        background: 'linear-gradient(135deg, #25D366, #1ebe5d)',
        borderRadius: '50px',
        padding: '14px 20px',
        boxShadow: '0 4px 24px rgba(37, 211, 102, 0.35)',
        textDecoration: 'none',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)'
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(37, 211, 102, 0.5)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)'
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(37, 211, 102, 0.35)'
      }}
    >
      <MessageCircle size={20} color="white" fill="white" />
      <span
        style={{
          color: 'white',
          fontWeight: 600,
          fontSize: '14px',
          whiteSpace: 'nowrap',
        }}
      >
        Fale no WhatsApp
      </span>
    </a>
  )
}
