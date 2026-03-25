import { Plus, Truck } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'

export default function FrotaPage() {
  const { addNotification } = useUIStore()

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Frota</h1>
          <p className="text-muted-foreground">Gerencie veículos e equipamentos</p>
        </div>
        <button
          onClick={() => addNotification('Funcionalidade em desenvolvimento', 'info')}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          <Plus className="w-5 h-5" />
          Adicionar Veículo
        </button>
      </div>

      <div className="text-center py-12 bg-card border rounded-lg">
        <Truck className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
      </div>
    </div>
  )
}
