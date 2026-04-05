'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { Product } from '@/types'
import ImageCarousel from '@/components/products/ImageCarousel'
import PaymentModal from '@/components/products/PaymentModal'
import Button from '@/components/ui/Button'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { MessageCircle, Mail, CreditCard, ArrowLeft } from 'lucide-react'

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()
      setProduct(data)
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return <LoadingSpinner message="Carregando produto..." />

  if (!product) {
    return (
      <div
        style={{
          maxWidth: '600px',
          margin: '80px auto',
          textAlign: 'center',
          padding: '20px',
        }}
      >
        <p style={{ fontSize: '48px', marginBottom: '16px' }}>😕</p>
        <h2 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '8px' }}>
          Produto não encontrado
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '24px' }}>
          Este produto pode ter sido removido ou o link está incorreto.
        </p>
        <Button variant="secondary" onClick={() => router.push('/')}>
          Voltar ao início
        </Button>
      </div>
    )
  }

  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '15551234567'
  const waMessage = encodeURIComponent(
    `Olá! Tenho interesse nesse produto: ${product.title}`
  )
  const waUrl = `https://wa.me/${phone}?text=${waMessage}`
  const emailTo = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contato@achadosusa.com'
  const emailSubject = encodeURIComponent(`Interesse: ${product.title}`)
  const emailUrl = `mailto:${emailTo}?subject=${emailSubject}`

  const images = [product.image1, product.image2, product.image3].filter(
    (img): img is string => Boolean(img)
  )

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price)

  return (
    <>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px 20px 80px' }}>
        {/* Back */}
        <button
          onClick={() => router.back()}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.4)',
            cursor: 'pointer',
            fontSize: '14px',
            marginBottom: '28px',
            padding: '0',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.8)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
        >
          <ArrowLeft size={16} />
          Voltar
        </button>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            alignItems: 'start',
          }}
        >
          {/* Images */}
          <div>
            <ImageCarousel images={images} title={product.title} />
          </div>

          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Header */}
            <div>
              <div style={{ marginBottom: '10px' }}>
                <span className={product.condition === 'new' ? 'badge-new' : 'badge-used'}>
                  {product.condition === 'new' ? 'Novo' : 'Usado'}
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(22px, 3vw, 30px)',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.95)',
                  letterSpacing: '-0.5px',
                  lineHeight: 1.3,
                  marginBottom: '12px',
                }}
              >
                {product.title}
              </h1>

              <p
                style={{
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#4DA6FF',
                  letterSpacing: '-1px',
                }}
              >
                {formattedPrice}
              </p>
            </div>

            {/* Description */}
            {product.description && (
              <div
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '16px',
                }}
              >
                <p
                  style={{
                    color: 'rgba(255,255,255,0.4)',
                    fontSize: '12px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                    marginBottom: '8px',
                  }}
                >
                  Descrição
                </p>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '15px',
                    lineHeight: 1.7,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {product.description}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <Button
                  variant="whatsapp"
                  fullWidth
                  size="lg"
                  style={{ justifyContent: 'center' }}
                >
                  <MessageCircle size={18} />
                  Contato via WhatsApp
                </Button>
              </a>

              <a href={emailUrl} style={{ textDecoration: 'none' }}>
                <Button
                  variant="secondary"
                  fullWidth
                  size="lg"
                  style={{ justifyContent: 'center' }}
                >
                  <Mail size={18} />
                  Enviar Email
                </Button>
              </a>

              <Button
                variant="ghost"
                fullWidth
                size="lg"
                onClick={() => setPaymentOpen(true)}
                style={{ justifyContent: 'center' }}
              >
                <CreditCard size={18} />
                Ver Formas de Pagamento
              </Button>
            </div>

            {/* Trust badges */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
              }}
            >
              {['Contato direto', 'Sem taxas', 'Negociação livre'].map((badge) => (
                <span
                  key={badge}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '20px',
                    padding: '5px 12px',
                    fontSize: '12px',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {paymentOpen && <PaymentModal onClose={() => setPaymentOpen(false)} />}
    </>
  )
}
