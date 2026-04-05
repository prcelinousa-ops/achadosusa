import { PackageSearch } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  message?: string
}

export default function EmptyState({
  title = 'Nenhum produto encontrado',
  message = 'Tente ajustar sua busca ou filtros.',
}: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        gap: '16px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        gridColumn: '1 / -1',
      }}
    >
      <div
        style={{
          background: 'rgba(77,166,255,0.1)',
          borderRadius: '50%',
          padding: '20px',
        }}
      >
        <PackageSearch size={36} color="#4DA6FF" />
      </div>
      <div style={{ textAlign: 'center' }}>
        <p
          style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: '16px',
            fontWeight: 600,
            marginBottom: '6px',
          }}
        >
          {title}
        </p>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>{message}</p>
      </div>
    </div>
  )
}
