'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { Product } from '@/types'
import Button from '@/components/ui/Button'
import ImageUploader from './ImageUploader'
import { CheckCircle } from 'lucide-react'

interface ProductFormProps {
  product?: Product
  mode: 'create' | 'edit'
}

export default function ProductForm({ product, mode }: ProductFormProps) {
  const router = useRouter()
  const supabase = createClient()

  const [form, setForm] = useState({
    title: product?.title || '',
    price: product?.price?.toString() || '',
    description: product?.description || '',
    condition: product?.condition || 'used',
    featured: product?.featured || false,
    image1: product?.image1 || null,
    image2: product?.image2 || null,
    image3: product?.image3 || null,
  })

  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  function update(field: string, value: string | boolean | null) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setError('')
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) return setError('Título é obrigatório.')
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
      return setError('Preço inválido.')

    setSaving(true)
    setError('')

    const payload = {
      title: form.title.trim(),
      price: parseFloat(form.price),
      description: form.description.trim(),
      condition: form.condition,
      featured: form.featured,
      image1: form.image1,
      image2: form.image2,
      image3: form.image3,
    }

    try {
      if (mode === 'create') {
        const { error: err } = await supabase.from('products').insert([payload])
        if (err) throw err
      } else {
        const { error: err } = await supabase
          .from('products')
          .update(payload)
          .eq('id', product!.id)
        if (err) throw err
      }

      setSuccess(true)
      setTimeout(() => router.push('/admin/dashboard'), 1500)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar.')
    } finally {
      setSaving(false)
    }
  }

  if (success) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          gap: '16px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            background: 'rgba(77,200,120,0.1)',
            borderRadius: '50%',
            padding: '20px',
          }}
        >
          <CheckCircle size={40} color="#4DC878" />
        </div>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px', fontWeight: 600 }}>
          {mode === 'create' ? 'Produto adicionado!' : 'Produto atualizado!'}
        </p>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>
          Redirecionando...
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Images */}
      <div>
        <label
          style={{
            display: 'block',
            color: 'rgba(255,255,255,0.6)',
            fontSize: '13px',
            marginBottom: '10px',
            fontWeight: 500,
          }}
        >
          Imagens (até 3)
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          <ImageUploader
            value={form.image1}
            onChange={(url) => update('image1', url)}
            slot={1}
          />
          <ImageUploader
            value={form.image2}
            onChange={(url) => update('image2', url)}
            slot={2}
          />
          <ImageUploader
            value={form.image3}
            onChange={(url) => update('image3', url)}
            slot={3}
          />
        </div>
      </div>

      {/* Title */}
      <div>
        <label style={labelStyle}>Título *</label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          placeholder="Ex: iPhone 14 Pro 256GB Space Black"
          className="input-glass"
          required
        />
      </div>

      {/* Price + Condition */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div>
          <label style={labelStyle}>Preço (USD) *</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => update('price', e.target.value)}
            placeholder="0.00"
            className="input-glass"
            required
          />
        </div>
        <div>
          <label style={labelStyle}>Condição *</label>
          <select
            value={form.condition}
            onChange={(e) => update('condition', e.target.value)}
            className="input-glass"
          >
            <option value="new">Novo</option>
            <option value="used">Usado</option>
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label style={labelStyle}>Descrição</label>
        <textarea
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          placeholder="Descreva o produto, estado de conservação, acessórios incluídos..."
          className="input-glass"
          rows={4}
        />
      </div>

      {/* Featured */}
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <input
          type="checkbox"
          checked={form.featured}
          onChange={(e) => update('featured', e.target.checked)}
          style={{ width: '16px', height: '16px', accentColor: '#4DA6FF' }}
        />
        <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
          Produto em destaque
        </span>
      </label>

      {error && (
        <div
          style={{
            background: 'rgba(255,70,70,0.1)',
            border: '1px solid rgba(255,70,70,0.25)',
            borderRadius: '12px',
            padding: '12px 16px',
            color: '#FF6B6B',
            fontSize: '14px',
          }}
        >
          {error}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', paddingTop: '4px' }}>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push('/admin/dashboard')}
        >
          Cancelar
        </Button>
        <Button type="submit" variant="primary" loading={saving}>
          {mode === 'create' ? 'Adicionar Produto' : 'Salvar Alterações'}
        </Button>
      </div>
    </form>
  )
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  color: 'rgba(255,255,255,0.55)',
  fontSize: '13px',
  marginBottom: '8px',
  fontWeight: 500,
}
