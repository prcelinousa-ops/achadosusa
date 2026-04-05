'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ImageCarouselProps {
  images: string[]
  title: string
}

export default function ImageCarousel({ images, title }: ImageCarouselProps) {
  const [current, setCurrent] = useState(0)
  const validImages = images.filter(Boolean)

  if (validImages.length === 0) {
    return (
      <div
        style={{
          aspectRatio: '4/3',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: '60px', opacity: 0.25 }}>📦</span>
      </div>
    )
  }

  const prev = () => setCurrent((c) => (c - 1 + validImages.length) % validImages.length)
  const next = () => setCurrent((c) => (c + 1) % validImages.length)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Main image */}
      <div
        style={{
          position: 'relative',
          aspectRatio: '4/3',
          borderRadius: '20px',
          overflow: 'hidden',
          background: 'rgba(255,255,255,0.04)',
        }}
      >
        <Image
          src={validImages[current]}
          alt={`${title} - imagem ${current + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          style={{ objectFit: 'contain' }}
          priority
        />

        {/* Arrow buttons */}
        {validImages.length > 1 && (
          <>
            <button
              onClick={prev}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'white',
                transition: 'all 0.2s ease',
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'white',
                transition: 'all 0.2s ease',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Dots */}
        {validImages.length > 1 && (
          <div
            style={{
              position: 'absolute',
              bottom: '14px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '6px',
              alignItems: 'center',
            }}
          >
            {validImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`carousel-dot ${i === current ? 'active' : ''}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {validImages.length > 1 && (
        <div style={{ display: 'flex', gap: '8px' }}>
          {validImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                position: 'relative',
                width: '72px',
                height: '72px',
                borderRadius: '12px',
                overflow: 'hidden',
                border: i === current
                  ? '2px solid #4DA6FF'
                  : '2px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flexShrink: 0,
                background: 'rgba(255,255,255,0.04)',
              }}
            >
              <Image
                src={img}
                alt={`thumb ${i + 1}`}
                fill
                sizes="72px"
                style={{ objectFit: 'cover' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
