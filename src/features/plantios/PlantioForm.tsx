import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { plantioSchema, type PlantioForm } from '@/schemas'
import type { Plantio } from '@/types/domain.types'

interface PlantioFormProps {
  plantio?: Plantio
  onSubmit: (data: PlantioForm) => Promise<void>
  loading?: boolean
}

export default function PlantioForm({ plantio, onSubmit, loading }: PlantioFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PlantioForm>({
    resolver: zodResolver(plantioSchema),
    defaultValues: plantio || {
      status: 'planning',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Nome</label>
        <input
          {...register('name')}
          placeholder="ex: Plantio de Milho 2024"
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Descrição</label>
        <textarea
          {...register('description')}
          placeholder="Descrição detalhada do plantio"
          rows={3}
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.description && (
          <p className="text-sm text-destructive mt-1">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Área (hectares)</label>
          <input
            {...register('area', { valueAsNumber: true })}
            type="number"
            step="0.1"
            placeholder="10.5"
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.area && <p className="text-sm text-destructive mt-1">{errors.area.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Tipo de Cultura</label>
          <input
            {...register('crop_type')}
            placeholder="ex: Milho, Soja, Trigo"
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.crop_type && (
            <p className="text-sm text-destructive mt-1">{errors.crop_type.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Data de Plantio</label>
          <input
            {...register('planting_date')}
            type="date"
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.planting_date && (
            <p className="text-sm text-destructive mt-1">{errors.planting_date.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Data Esperada de Colheita</label>
          <input
            {...register('expected_harvest_date')}
            type="date"
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.expected_harvest_date && (
            <p className="text-sm text-destructive mt-1">
              {errors.expected_harvest_date.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Status</label>
        <select
          {...register('status')}
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="planning">Planejamento</option>
          <option value="active">Ativo</option>
          <option value="completed">Concluído</option>
          <option value="cancelled">Cancelado</option>
        </select>
        {errors.status && <p className="text-sm text-destructive mt-1">{errors.status.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
      >
        {loading ? 'Salvando...' : 'Salvar Plantio'}
      </button>
    </form>
  )
}
