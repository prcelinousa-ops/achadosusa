import Link from 'next/link'
import ProductForm from '@/components/admin/ProductForm'
import { ArrowLeft } from 'lucide-react'

export default function NewProductPage() {
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '32px 20px 80px' }}>
      <Link
        href="/admin/dashboard"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '14px',
          textDecoration: 'none',
          marginBottom: '28px',
          transition: 'color 0.2s',
        }}
      >
        <ArrowLeft size={16} />
        Voltar ao painel
      </Link>

      <div
        style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '24px',
          padding: '32px',
        }}
      >
        <h1
          style={{
            color: 'rgba(255,255,255,0.95)',
            fontSize: '20px',
            fontWeight: 700,
            marginBottom: '24px',
          }}
        >
          Novo Produto
        </h1>

        <ProductForm mode="create" />
      </div>
    </div>
  )
}
