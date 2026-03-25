import { useAuthStore } from '@/store/authStore'
import { usePlantios } from '@/hooks/usePlantios'
import { useFichas } from '@/hooks/useFichas'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { plantios } = usePlantios()
  const { fichas } = useFichas()

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Bem-vindo, {user?.email}!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border rounded-lg p-6">
          <div className="text-muted-foreground text-sm mb-2">Plantios Ativos</div>
          <div className="text-3xl font-bold">
            {plantios.filter(p => p.status === 'active').length}
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <div className="text-muted-foreground text-sm mb-2">Total de Fichas</div>
          <div className="text-3xl font-bold">{fichas.length}</div>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <div className="text-muted-foreground text-sm mb-2">Total de Plantios</div>
          <div className="text-3xl font-bold">{plantios.length}</div>
        </div>
      </div>

      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Começar</h2>
        <ul className="space-y-3">
          <li>
            <a href="/plantios" className="text-primary hover:underline font-medium">
              • Gerenciar Plantios
            </a>
          </li>
          <li>
            <a href="/fichas" className="text-primary hover:underline font-medium">
              • Registrar Fichas
            </a>
          </li>
          <li>
            <a href="/produtos" className="text-primary hover:underline font-medium">
              • Catálogo de Produtos
            </a>
          </li>
          <li>
            <a href="/frota" className="text-primary hover:underline font-medium">
              • Gerenciar Frota
            </a>
          </li>
          <li>
            <a href="/relatorios" className="text-primary hover:underline font-medium">
              • Visualizar Relatórios
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
