'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { Product } from '@/types'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ShoppingBag,
  Package,
  Star,
  TrendingUp,
} from 'lucide-react'

export default function AdminDashboard() {
  const router = useRouter()
  const supabase = createClient()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    setProducts(data || [])
    setLoading(false)
  }

  async function handleDelete(id: string) {
    setDeleting(id)
    await supabase.from('products').delete().eq('id', id)
    setProducts((prev) => prev.filter((p) => p.id !== id))
    setConfirmDelete(null)
    setDeleting(null)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  const stats = [
    { label: 'Total de Produtos', value: products.length, icon: <Package size={18} color="#4DA6FF" /> },
    { label: 'Em Destaque', value: products.filter((p) => p.featured).length, icon: <Star size={18} color="#FFB44D" /> },
    { label: 'Novos', value: products.filter((p) => p.condition === 'new').length, icon: <TrendingUp size={18} color="#4DC878" /> },
    { label: 'Usados', value: products.filter((p) => p.condition === 'used').length, icon: <ShoppingBag size={18} color="#C878FF" /> },
  ]

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px 80px' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '32px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <h1
            style={{
              color: 'rgba(255,255,255,0.95)',
              fontSize: '24px',
              fontWeight: 700,
              marginBottom: '4px',
            }}
          >
            Painel Admin
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '14px' }}>
            Gerencie todos os produtos do marketplace
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link href="/admin/dashboard/products/new" style={{ textDecoration: 'none' }}>
            <Button variant="primary" size="md">
              <Plus size={16} />
              Novo Produto
            </Button>
          </Link>
          <Button variant="ghost" size="md" onClick={handleLogout}>
            <LogOut size={16} />
            Sair
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '12px',
          marginBottom: '32px',
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              padding: '18px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '10px',
                padding: '8px',
              }}
            >
              {stat.icon}
            </div>
            <div>
              <p
                style={{
                  color: 'rgba(255,255,255,0.95)',
                  fontSize: '24px',
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', marginTop: '2px' }}>
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Products list */}
      {loading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <EmptyState
          title="Nenhum produto cadastrado"
          message="Clique em 'Novo Produto' para adicionar seu primeiro anúncio."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                transition: 'background 0.2s',
              }}
            >
              {/* Thumbnail */}
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  background: 'rgba(255,255,255,0.06)',
                  flexShrink: 0,
                  position: 'relative',
                }}
              >
                {product.image1 ? (
                  <Image
                    src={product.image1}
                    alt={product.title}
                    fill
                    sizes="56px"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px',
                    }}
                  >
                    📦
                  </div>
                )}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '3px',
                    flexWrap: 'wrap',
                  }}
                >
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.9)',
                      fontWeight: 600,
                      fontSize: '14px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {product.title}
                  </p>
                  <span className={product.condition === 'new' ? 'badge-new' : 'badge-used'}>
                    {product.condition === 'new' ? 'Novo' : 'Usado'}
                  </span>
                  {product.featured && (
                    <span
                      style={{
                        background: 'rgba(77,166,255,0.15)',
                        border: '1px solid rgba(77,166,255,0.3)',
                        color: '#4DA6FF',
                        padding: '2px 8px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        fontWeight: 600,
                      }}
                    >
                      ★ Destaque
                    </span>
                  )}
                </div>
                <p style={{ color: '#4DA6FF', fontWeight: 700, fontSize: '15px' }}>
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
                    product.price
                  )}
                </p>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                <Link
                  href={`/admin/dashboard/products/${product.id}/edit`}
                  style={{ textDecoration: 'none' }}
                >
                  <Button variant="secondary" size="sm">
                    <Pencil size={13} />
                    Editar
                  </Button>
                </Link>

                {confirmDelete === product.id ? (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <Button
                      variant="danger"
                      size="sm"
                      loading={deleting === product.id}
                      onClick={() => handleDelete(product.id)}
                    >
                      Confirmar
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setConfirmDelete(null)}
                    >
                      Cancelar
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setConfirmDelete(product.id)}
                  >
                    <Trash2 size={13} />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
