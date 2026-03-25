import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useFicha } from '@/hooks/useFichas'
import { formatDate, formatDateTime } from '@/lib/utils'

export default function FichaDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: ficha, isLoading } = useFicha(id || '')

  if (isLoading) {
    return (
      <div className="p-4 md:p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  if (!ficha) {
    return (
      <div className="p-4 md:p-8">
        <button
          onClick={() => navigate('/fichas')}
          className="flex items-center gap-2 text-primary hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Ficha não encontrada</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-8 space-y-6">
      <button
        onClick={() => navigate('/fichas')}
        className="flex items-center gap-2 text-primary hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar às Fichas
      </button>

      <div className="bg-card border rounded-lg p-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{ficha.title}</h1>
          <p className="text-muted-foreground">{formatDate(ficha.date)}</p>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-2">Descrição</h2>
            <p className="text-foreground">{ficha.description}</p>
          </div>

          {ficha.observations && (
            <div>
              <h2 className="text-sm font-semibold text-muted-foreground mb-2">Observações</h2>
              <p className="text-foreground border-l-2 border-primary pl-3">
                {ficha.observations}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t">
            {ficha.weather_condition && (
              <div>
                <div className="text-sm text-muted-foreground">Condição Climática</div>
                <div className="font-medium">{ficha.weather_condition}</div>
              </div>
            )}
            {ficha.temperature && (
              <div>
                <div className="text-sm text-muted-foreground">Temperatura</div>
                <div className="font-medium">{ficha.temperature}°C</div>
              </div>
            )}
            {ficha.humidity && (
              <div>
                <div className="text-sm text-muted-foreground">Umidade</div>
                <div className="font-medium">{ficha.humidity}%</div>
              </div>
            )}
          </div>

          <div className="text-xs text-muted-foreground pt-4 border-t">
            Criado em: {formatDateTime(ficha.created_at)}
            {ficha.updated_at !== ficha.created_at && (
              <>
                <br />
                Atualizado em: {formatDateTime(ficha.updated_at)}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
