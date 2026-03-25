import { Plus } from 'lucide-react'
import { useCatalogo } from '@/hooks/useCatalogo'
import { useUIStore } from '@/store/uiStore'
import { formatCurrency } from '@/lib/utils'

export default function ProdutosPage() {
  const { produtos, isLoading } = useCatalogo()
  const { addNotification } = useUIStore()

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Catálogo de Produtos</h1>
          <p className="text-muted-foreground">Gerencie seus produtos e insumos</p>
        </div>
        <button
          onClick={() => addNotification('Funcionalidade em desenvolvimento', 'info')}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          <Plus className="w-5 h-5" />
          Novo Produto
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Carregando produtos...</p>
        </div>
      ) : produtos.length === 0 ? (
        <div className="text-center py-12 bg-card border rounded-lg">
          <p className="text-muted-foreground">Nenhum produto registrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {produtos.map((produto) => (
            <div key={produto.id} className="bg-card border rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2">{produto.name}</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Tipo:</span> {produto.type}
                </div>
                <div>
                  <span className="text-muted-foreground">Categoria:</span> {produto.category}
                </div>
                <div>
                  <span className="text-muted-foreground">Quantidade:</span> {produto.quantity}{' '}
                  {produto.unit_of_measure}
                </div>
                <div>
                  <span className="text-muted-foreground">Preço:</span>{' '}
                  {formatCurrency(produto.unit_price)}
                </div>
                {produto.supplier && (
                  <div>
                    <span className="text-muted-foreground">Fornecedor:</span> {produto.supplier}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
