import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { usePlantio } from '@/hooks/usePlantios'
import { useFichas } from '@/hooks/useFichas'
import { formatDate } from '@/lib/utils'

export default function PlantioDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: plantio, isLoading } = usePlantio(id || '')
  const { fichas } = useFichas(id)

  if (isLoading) {
    return (
      <div className="p-4 md:p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  if (!plantio) {
    return (
      <div className="p-4 md:p-8">
        <button
          onClick={() => navigate('/plantios')}
          className="flex items-center gap-2 text-primary hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Plantio não encontrado</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-8 space-y-6">
      <button
        onClick={() => navigate('/plantios')}
        className="flex items-center gap-2 text-primary hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar aos Plantios
      </button>

      <div className="bg-card border rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">{plantio.name}</h1>
            <p className="text-muted-foreground mt-1">{plantio.crop_type}</p>
          </div>
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
            {plantio.status}
          </span>
        </div>

        {plantio.description && (
          <p className="text-foreground mb-6">{plantio.description}</p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-sm text-muted-foreground mb-1">Área</div>
            <div className="text-lg font-semibold">{plantio.area} ha</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground mb-1">Data de Plantio</div>
            <div className="text-lg font-semibold">{formatDate(plantio.planting_date)}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground mb-1">Colheita Esperada</div>
            <div className="text-lg font-semibold">
              {plantio.expected_harvest_date ? formatDate(plantio.expected_harvest_date) : 'N/A'}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground mb-1">Fichas Registradas</div>
            <div className="text-lg font-semibold">{fichas.length}</div>
          </div>
        </div>
      </div>

      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Fichas de Acompanhamento</h2>
        {fichas.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">
            Nenhuma ficha registrada para este plantio
          </p>
        ) : (
          <div className="space-y-3">
            {fichas.map((ficha) => (
              <div
                key={ficha.id}
                className="border rounded-lg p-3 hover:bg-muted transition-colors"
              >
                <div className="font-medium">{ficha.title}</div>
                <div className="text-sm text-muted-foreground">{formatDate(ficha.date)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
