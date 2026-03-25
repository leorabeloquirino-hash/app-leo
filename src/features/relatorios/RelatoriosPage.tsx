import { BarChart3, Download } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'

export default function RelatoriosPage() {
  const { addNotification } = useUIStore()

  const reportTypes = [
    { id: 1, name: 'Relatório de Plantios', description: 'Resumo de todos os plantios' },
    { id: 2, name: 'Relatório de Fichas', description: 'Acompanhamento das fichas registradas' },
    { id: 3, name: 'Relatório de Produtos', description: 'Inventário de produtos' },
    { id: 4, name: 'Relatório de Frota', description: 'Situação dos veículos' },
  ]

  const handleGenerateReport = () => {
    addNotification('Relatório em geração...', 'info')
  }

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Relatórios</h1>
        <p className="text-muted-foreground">Gere e analise relatórios da sua propriedade</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportTypes.map((report) => (
          <div
            key={report.id}
            className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold">{report.name}</h3>
                <p className="text-sm text-muted-foreground">{report.description}</p>
              </div>
              <BarChart3 className="w-5 h-5 text-muted-foreground" />
            </div>
            <button
              onClick={handleGenerateReport}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              Gerar Relatório
            </button>
          </div>
        ))}
      </div>

      <div className="bg-card border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Dicas para Análise</h2>
        <ul className="space-y-2 text-sm text-foreground">
          <li>• Acompanhe o histórico de cada plantio através dos relatórios</li>
          <li>• Analise padrões climáticos usando os dados das fichas</li>
          <li>• Controle o inventário com relatórios de produtos</li>
          <li>• Mantenha registro da manutenção de veículos</li>
        </ul>
      </div>
    </div>
  )
}
