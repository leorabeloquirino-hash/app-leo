import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fichasService } from '@/services/fichas.service'
import type { Ficha } from '@/types/domain.types'

export function useFichas(plantioId?: string) {
  const queryClient = useQueryClient()

  const list = useQuery({
    queryKey: ['fichas', plantioId],
    queryFn: () => fichasService.list(plantioId),
  })

  const create = useMutation({
    mutationFn: (ficha: Omit<Ficha, 'id' | 'created_at' | 'updated_at'>) =>
      fichasService.create(ficha),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fichas'] })
    },
  })

  const update = useMutation({
    mutationFn: ({ id, ficha }: { id: string; ficha: Partial<Ficha> }) =>
      fichasService.update(id, ficha),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fichas'] })
    },
  })

  const delete_ = useMutation({
    mutationFn: (id: string) => fichasService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fichas'] })
    },
  })

  return {
    fichas: list.data || [],
    isLoading: list.isLoading,
    error: list.error,
    create,
    update,
    delete: delete_,
  }
}

export function useFicha(id: string) {
  return useQuery({
    queryKey: ['ficha', id],
    queryFn: () => fichasService.get(id),
    enabled: !!id,
  })
}
