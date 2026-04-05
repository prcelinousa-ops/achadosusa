'use client'

import { useState, useRef, ChangeEvent } from 'react'
import Image from 'next/image'
import { Upload, X, Loader } from 'lucide-react'
import imageCompression from 'browser-image-compression'
import { createClient } from '@/lib/supabase'

interface ImageUploaderProps {
  value: string | null
  onChange: (url: string | null) => void
  slot: number
}

export default function ImageUploader({ value, onChange, slot }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()

  async function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setError('')
    setUploading(true)

    try {
      const compressed = await imageCompression(file, {
        maxSizeMB: 1,
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      })

      const ext = file.name.split('.').pop() || 'jpg'
      const path = `products/${Date.now()}-${slot}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(path, compressed, { cacheControl: '3600', upsert: false })

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from('product-images').getPublicUrl(path)
      onChange(data.publicUrl)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro no upload')
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  async function handleRemove() {
    if (!value) return
    onChange(null)
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        style={{ display: 'none' }}
      />

      {value ? (
        <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden' }}>
          <div style={{ aspectRatio: '4/3', position: 'relative' }}>
            <Image
              src={value}
              alt={`Imagem ${slot}`}
              fill
              sizes="200px"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <button
            type="button"
            onClick={handleRemove}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              background: 'rgba(0,0,0,0.7)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          style={{
            width: '100%',
            aspectRatio: '4/3',
            background: 'rgba(255,255,255,0.04)',
            border: '2px dashed rgba(255,255,255,0.12)',
            borderRadius: '14px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: uploading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            color: 'rgba(255,255,255,0.35)',
          }}
          onMouseEnter={(e) => {
            if (!uploading) {
              e.currentTarget.style.borderColor = 'rgba(77,166,255,0.4)'
              e.currentTarget.style.background = 'rgba(77,166,255,0.05)'
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
            e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
          }}
        >
          {uploading ? (
            <>
              <Loader size={22} style={{ animation: 'spin 0.8s linear infinite' }} />
              <span style={{ fontSize: '12px' }}>Enviando...</span>
            </>
          ) : (
            <>
              <Upload size={22} />
              <span style={{ fontSize: '12px' }}>Imagem {slot}</span>
            </>
          )}
        </button>
      )}

      {error && (
        <p style={{ color: '#FF6B6B', fontSize: '12px', marginTop: '4px' }}>{error}</p>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
