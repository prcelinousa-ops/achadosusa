'use client'

import { Search, SlidersHorizontal } from 'lucide-react'
import { FilterState } from '@/types'

interface SearchFilterProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  total: number
}

export default function SearchFilter({ filters, onChange, total }: SearchFilterProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '32px',
      }}
    >
      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search
          size={16}
          style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'rgba(255,255,255,0.35)',
            pointerEvents: 'none',
          }}
        />
        <input
          type="text"
          placeholder="Buscar produtos..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="input-glass"
          style={{ paddingLeft: '40px', fontSize: '15px' }}
        />
      </div>

      {/* Filters row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginRight: '4px' }}>
          <SlidersHorizontal size={14} style={{ color: 'rgba(255,255,255,0.4)' }} />
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>Filtrar:</span>
        </div>

        {(['all', 'new', 'used'] as const).map((cond) => {
          const labels = { all: 'Todos', new: 'Novos', used: 'Usados' }
          const active = filters.condition === cond
          return (
            <button
              key={cond}
              onClick={() => onChange({ ...filters, condition: cond })}
              style={{
                padding: '7px 16px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: active ? 600 : 400,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: active
                  ? 'linear-gradient(135deg, rgba(77,166,255,0.3), rgba(77,166,255,0.15))'
                  : 'rgba(255,255,255,0.05)',
                border: active
                  ? '1px solid rgba(77,166,255,0.5)'
                  : '1px solid rgba(255,255,255,0.1)',
                color: active ? '#4DA6FF' : 'rgba(255,255,255,0.55)',
              }}
            >
              {labels[cond]}
            </button>
          )
        })}

        <span
          style={{
            marginLeft: 'auto',
            color: 'rgba(255,255,255,0.3)',
            fontSize: '13px',
          }}
        >
          {total} produto{total !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  )
}
