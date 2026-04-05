'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { Product } from '@/types'
import ProductForm from '@/components/admin/ProductForm'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { ArrowLeft } from 'lucide-react'

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('products').select('*').eq('id', id).single()
      setProduct(data)
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return <LoadingSpinner message="Carregando produto..." />

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <p style={{ color: 'rgba(255,255,255,0.5)' }}>Produto não encontrado.</p>
        <Link href="/admin/dashboard" style={{ color: '#4DA6FF', fontSize: '14px' }}>
          Voltar
        </Link>
      </div>
    )
  }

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
          Editar Produto
        </h1>

        <ProductForm mode="edit" product={product} />
      </div>
    </div>
  )
}
