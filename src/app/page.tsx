'use client'

import { useState, useEffect, useMemo } from 'react'
import { createClient, isSupabaseConfigured } from '@/lib/supabase'
import { Product, FilterState } from '@/types'
import ProductCard from '@/components/products/ProductCard'
import SearchFilter from '@/components/products/SearchFilter'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import EmptyState from '@/components/ui/EmptyState'
import { Star, Clock, TrendingUp } from 'lucide-react'

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<FilterState>({ search: '', condition: 'all' })
  const [configured, setConfigured] = useState(true)

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setConfigured(false)
      setLoading(false)
      return
    }
    const supabase = createClient()
    async function load() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })
      setProducts(data || [])
      setLoading(false)
    }
    load()
  }, [])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        !filters.search ||
        p.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.description?.toLowerCase().includes(filters.search.toLowerCase())
      const matchCondition =
        filters.condition === 'all' || p.condition === filters.condition
      return matchSearch && matchCondition
    })
  }, [products, filters])

  const featured = useMemo(() => filtered.filter((p) => p.featured), [filtered])
  const latest = useMemo(() => filtered.filter((p) => !p.featured), [filtered])

  if (loading) return <LoadingSpinner message="Carregando produtos..." />

  if (!configured) return <SetupBanner />

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px 80px' }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(77,166,255,0.12)',
            border: '1px solid rgba(77,166,255,0.25)',
            borderRadius: '20px',
            padding: '5px 14px',
            marginBottom: '20px',
          }}
        >
          <TrendingUp size={13} color="#4DA6FF" />
          <span style={{ color: '#4DA6FF', fontSize: '12px', fontWeight: 600 }}>
            Marketplace #1 da Comunidade
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(32px, 6vw, 56px)',
            fontWeight: 800,
            letterSpacing: '-1.5px',
            lineHeight: 1.1,
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #fff 30%, rgba(255,255,255,0.5) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Achados incríveis
          <br />
          nos EUA
        </h1>

        <p
          style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: '17px',
            maxWidth: '500px',
            margin: '0 auto 36px',
            lineHeight: 1.6,
          }}
        >
          Compre e venda produtos novos e usados com contato direto e seguro.
        </p>

        {/* Search */}
        <div style={{ maxWidth: '560px', margin: '0 auto' }}>
          <SearchFilter filters={filters} onChange={setFilters} total={filtered.length} />
        </div>
      </div>

      {/* Featured */}
      {featured.length > 0 && (
        <section style={{ marginBottom: '48px' }}>
          <SectionTitle icon={<Star size={16} color="#4DA6FF" fill="#4DA6FF" />} label="Destaques" />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '16px',
            }}
          >
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Latest / All */}
      <section>
        <SectionTitle icon={<Clock size={16} color="rgba(255,255,255,0.5)" />} label="Últimos Anúncios" />

        {filtered.length === 0 ? (
          <EmptyState
            title="Nenhum produto encontrado"
            message="Tente uma busca diferente ou remova os filtros."
          />
        ) : latest.length === 0 && featured.length > 0 ? (
          <div
            style={{
              padding: '32px',
              textAlign: 'center',
              color: 'rgba(255,255,255,0.3)',
              fontSize: '14px',
            }}
          >
            Todos os produtos estão em destaque acima.
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '16px',
            }}
          >
            {(latest.length > 0 ? latest : filtered).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function SetupBanner() {
  return (
    <div style={{ maxWidth: '600px', margin: '60px auto', padding: '0 20px' }}>
      <div
        style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '24px',
          padding: '40px 36px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>🚀</div>
        <h2
          style={{
            color: 'rgba(255,255,255,0.95)',
            fontSize: '22px',
            fontWeight: 700,
            marginBottom: '10px',
          }}
        >
          Configure o Supabase para começar
        </h2>
        <p
          style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: '15px',
            lineHeight: 1.7,
            marginBottom: '28px',
          }}
        >
          O app está funcionando! Agora conecte seu banco de dados.
        </p>

        <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { n: '1', text: 'Crie um projeto em app.supabase.com' },
            { n: '2', text: 'Copie: cp .env.local.example .env.local' },
            { n: '3', text: 'Preencha NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY' },
            { n: '4', text: 'Execute o supabase-setup.sql no SQL Editor' },
            { n: '5', text: 'Reinicie: npm run dev' },
          ].map((step) => (
            <div
              key={step.n}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '12px',
              }}
            >
              <span
                style={{
                  background: 'rgba(77,166,255,0.2)',
                  color: '#4DA6FF',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {step.n}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', paddingTop: '2px' }}>
                {step.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SectionTitle({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '20px',
      }}
    >
      {icon}
      <h2
        style={{
          color: 'rgba(255,255,255,0.8)',
          fontSize: '17px',
          fontWeight: 700,
          letterSpacing: '-0.2px',
        }}
      >
        {label}
      </h2>
    </div>
  )
}
