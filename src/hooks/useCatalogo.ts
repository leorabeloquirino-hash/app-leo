import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { catalogoService } from '@/services/catalogo.service'
import { useAuthStore } from '@/store/authStore'
import type { Produto } from '@/types/domain.types'

export function useCatalogo() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()

  const list = useQuery({
    queryKey: ['catalogo', user?.id],
    queryFn: () => catalogoService.list(user?.id || ''),
    enabled: !!user?.id,
  })

  const create = useMutation({
    mutationFn: (produto: Omit<Produto, 'id' | 'created_at' | 'updated_at'> & { user_id: string }) =>
      catalogoService.create(produto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['catalogo'] })
    },
  })

  const update = useMutation({
    mutationFn: ({ id, produto }: { id: string; produto: Partial<Produto> }) =>
      catalogoService.update(id, produto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['catalogo'] })
    },
  })

  const delete_ = useMutation({
    mutationFn: (id: string) => catalogoService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['catalogo'] })
    },
  })

  const search = useQuery({
    queryKey: ['catalogo-search'],
    queryFn: async () => {
      if (!user?.id) return []
      return catalogoService.list(user.id)
    },
    enabled: !!user?.id,
  })

  return {
    produtos: list.data || [],
    isLoading: list.isLoading,
    error: list.error,
    create,
    update,
    delete: delete_,
    search,
  }
}

export function useProduto(id: string) {
  return useQuery({
    queryKey: ['produto', id],
    queryFn: () => catalogoService.get(id),
    enabled: !!id,
  })
}
