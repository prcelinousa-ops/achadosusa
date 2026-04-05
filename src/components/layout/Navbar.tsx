'use client'

import Link from 'next/link'
import { ShoppingBag, Shield } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className="max-w-6xl mx-auto"
        style={{
          background: 'rgba(10,10,10,0.75)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '16px',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link href="/" className="flex items-center gap-2 group">
          <div
            style={{
              background: 'linear-gradient(135deg, #4DA6FF, #2D8FE8)',
              borderRadius: '10px',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShoppingBag size={18} color="white" />
          </div>
          <span
            style={{
              fontWeight: 700,
              fontSize: '18px',
              background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.3px',
            }}
          >
            AchadosUSA
          </span>
        </Link>

        <Link
          href="/admin/login"
          className="flex items-center gap-1.5"
          style={{
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '10px',
            padding: '7px 14px',
            fontSize: '13px',
            color: 'rgba(255,255,255,0.6)',
            transition: 'all 0.2s ease',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.12)'
            e.currentTarget.style.color = 'rgba(255,255,255,0.9)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
            e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
          }}
        >
          <Shield size={14} />
          Admin
        </Link>
      </nav>
    </header>
  )
}
