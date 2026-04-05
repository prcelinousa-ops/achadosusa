'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types'
import { Star } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const mainImage = product.image1 || product.image2 || product.image3
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price)

  return (
    <Link
      href={`/product/${product.id}`}
      style={{ textDecoration: 'none' }}
    >
      <article
        className="glass-hover"
        style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px',
          overflow: 'hidden',
          cursor: 'pointer',
          position: 'relative',
        }}
      >
        {/* Image */}
        <div
          style={{
            position: 'relative',
            aspectRatio: '4/3',
            background: 'rgba(255,255,255,0.03)',
            overflow: 'hidden',
          }}
        >
          {mainImage ? (
            <Image
              src={mainImage}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              loading="lazy"
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <span style={{ fontSize: '40px', opacity: 0.3 }}>📦</span>
            </div>
          )}

          {/* Gradient overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)',
            }}
          />

          {/* Featured badge */}
          {product.featured && (
            <div
              style={{
                position: 'absolute',
                top: 12,
                left: 12,
                background: 'rgba(77,166,255,0.25)',
                border: '1px solid rgba(77,166,255,0.4)',
                borderRadius: '20px',
                padding: '4px 10px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Star size={11} color="#4DA6FF" fill="#4DA6FF" />
              <span style={{ color: '#4DA6FF', fontSize: '11px', fontWeight: 600 }}>
                Destaque
              </span>
            </div>
          )}

          {/* Condition badge */}
          <div style={{ position: 'absolute', top: 12, right: 12 }}>
            <span className={product.condition === 'new' ? 'badge-new' : 'badge-used'}>
              {product.condition === 'new' ? 'Novo' : 'Usado'}
            </span>
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: '16px' }}>
          <h3
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '15px',
              fontWeight: 600,
              marginBottom: '8px',
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              lineHeight: '1.4',
            }}
          >
            {product.title}
          </h3>

          <p
            style={{
              color: '#4DA6FF',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '-0.3px',
            }}
          >
            {formattedPrice}
          </p>
        </div>
      </article>
    </Link>
  )
}
