import { useState } from 'react'
import { Plus } from 'lucide-react'
import PlantioCard from './PlantioCard'
import PlantioForm from './PlantioForm'
import { usePlantios } from '@/hooks/usePlantios'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import type { PlantioForm as PlantioFormType } from '@/schemas'

export default function PlantiosPage() {
  const [showForm, setShowForm] = useState(false)
  const { plantios, create, isLoading } = usePlantios()
  const { user } = useAuthStore()
  const { addNotification } = useUIStore()

  const handleSubmit = async (data: PlantioFormType) => {
    try {
      await create.mutateAsync({
        ...data,
        user_id: user?.id || '',
      })
      setShowForm(false)
      addNotification('Plantio criado com sucesso!', 'success')
    } catch (error) {
      addNotification('Erro ao criar plantio', 'error')
    }
  }

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Plantios</h1>
          <p className="text-muted-foreground">Gerencie seus plantios</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          <Plus className="w-5 h-5" />
          Novo Plantio
        </button>
      </div>

      {showForm && (
        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Novo Plantio</h2>
          <PlantioForm onSubmit={handleSubmit} loading={create.isPending} />
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Carregando plantios...</p>
        </div>
      ) : plantios.length === 0 ? (
        <div className="text-center py-12 bg-card border rounded-lg">
          <p className="text-muted-foreground">Nenhum plantio registrado</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Criar Primeiro Plantio
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {plantios.map((plantio) => (
            <PlantioCard key={plantio.id} plantio={plantio} />
          ))}
        </div>
      )}
    </div>
  )
}
