import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { plantiosService } from '@/services/plantios.service'
import { useAuthStore } from '@/store/authStore'
import type { Plantio } from '@/types/domain.types'

export function usePlantios() {
  const queryClient = useQueryClient()
  const { user } = useAuthStore()

  const list = useQuery({
    queryKey: ['plantios', user?.id],
    queryFn: () => plantiosService.list(user?.id || ''),
    enabled: !!user?.id,
  })

  const create = useMutation({
    mutationFn: (plantio: Omit<Plantio, 'id' | 'created_at' | 'updated_at'> & { user_id: string }) =>
      plantiosService.create(plantio),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plantios'] })
    },
  })

  const update = useMutation({
    mutationFn: ({ id, plantio }: { id: string; plantio: Partial<Plantio> }) =>
      plantiosService.update(id, plantio),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plantios'] })
    },
  })

  const delete_ = useMutation({
    mutationFn: (id: string) => plantiosService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plantios'] })
    },
  })

  return {
    plantios: list.data || [],
    isLoading: list.isLoading,
    error: list.error,
    create,
    update,
    delete: delete_,
  }
}

export function usePlantio(id: string) {
  return useQuery({
    queryKey: ['plantio', id],
    queryFn: () => plantiosService.get(id),
    enabled: !!id,
  })
}
