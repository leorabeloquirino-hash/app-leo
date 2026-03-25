import { useState } from 'react'
import { Plus } from 'lucide-react'
import FichaForm from './FichaForm'
import { useFichas } from '@/hooks/useFichas'
import { useUIStore } from '@/store/uiStore'
import { formatDate } from '@/lib/utils'
import type { FichaForm as FichaFormType } from '@/schemas'

export default function FichasPage() {
  const [showForm, setShowForm] = useState(false)
  const { fichas, create, isLoading } = useFichas()
  const { addNotification } = useUIStore()

  const handleSubmit = async (data: FichaFormType) => {
    try {
      await create.mutateAsync(data)
      setShowForm(false)
      addNotification('Ficha criada com sucesso!', 'success')
    } catch (error) {
      addNotification('Erro ao criar ficha', 'error')
    }
  }

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Fichas de Acompanhamento</h1>
          <p className="text-muted-foreground">Registre ações e observações dos plantios</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          <Plus className="w-5 h-5" />
          Nova Ficha
        </button>
      </div>

      {showForm && (
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Nova Ficha</h2>
          <FichaForm onSubmit={handleSubmit} loading={create.isPending} />
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Carregando fichas...</p>
        </div>
      ) : fichas.length === 0 ? (
        <div className="text-center py-12 bg-card border rounded-lg">
          <p className="text-muted-foreground">Nenhuma ficha registrada</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Registrar Primeira Ficha
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {fichas.map((ficha) => (
            <div key={ficha.id} className="bg-card border rounded-lg p-4 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-lg font-semibold">{ficha.title}</h3>
                  <p className="text-sm text-muted-foreground">{formatDate(ficha.date)}</p>
                </div>
              </div>
              <p className="text-foreground mb-3">{ficha.description}</p>
              {ficha.observations && (
                <p className="text-sm text-muted-foreground border-l-2 border-primary pl-3">
                  {ficha.observations}
                </p>
              )}
              {(ficha.weather_condition || ficha.temperature || ficha.humidity) && (
                <div className="mt-3 pt-3 border-t grid grid-cols-3 gap-2 text-sm">
                  {ficha.weather_condition && (
                    <div>
                      <span className="text-muted-foreground">Clima:</span> {ficha.weather_condition}
                    </div>
                  )}
                  {ficha.temperature && (
                    <div>
                      <span className="text-muted-foreground">Temp:</span> {ficha.temperature}°C
                    </div>
                  )}
                  {ficha.humidity && (
                    <div>
                      <span className="text-muted-foreground">Umidade:</span> {ficha.humidity}%
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
