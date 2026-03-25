import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { fichaSchema, type FichaForm } from '@/schemas'
import { usePlantios } from '@/hooks/usePlantios'
import type { Ficha } from '@/types/domain.types'

interface FichaFormProps {
  ficha?: Ficha
  plantioId?: string
  onSubmit: (data: FichaForm) => Promise<void>
  loading?: boolean
}

export default function FichaForm({ ficha, plantioId, onSubmit, loading }: FichaFormProps) {
  const { plantios } = usePlantios()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FichaForm>({
    resolver: zodResolver(fichaSchema),
    defaultValues: ficha || {
      plantio_id: plantioId || '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Plantio</label>
        <select
          {...register('plantio_id')}
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Selecione um plantio</option>
          {plantios.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        {errors.plantio_id && (
          <p className="text-sm text-destructive mt-1">{errors.plantio_id.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Data</label>
        <input
          {...register('date')}
          type="date"
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.date && <p className="text-sm text-destructive mt-1">{errors.date.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Título</label>
        <input
          {...register('title')}
          placeholder="ex: Aplicação de fungicida"
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.title && <p className="text-sm text-destructive mt-1">{errors.title.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Descrição</label>
        <textarea
          {...register('description')}
          placeholder="Descreva o que foi feito"
          rows={3}
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.description && (
          <p className="text-sm text-destructive mt-1">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Observações</label>
        <textarea
          {...register('observations')}
          placeholder="Observações adicionais"
          rows={2}
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Condição Climática</label>
          <input
            {...register('weather_condition')}
            placeholder="ex: Ensolarado, Nublado"
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Temperatura (°C)</label>
          <input
            {...register('temperature', { valueAsNumber: true })}
            type="number"
            placeholder="25"
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Umidade (%)</label>
        <input
          {...register('humidity', { valueAsNumber: true })}
          type="number"
          min="0"
          max="100"
          placeholder="60"
          className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.humidity && (
          <p className="text-sm text-destructive mt-1">{errors.humidity.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
      >
        {loading ? 'Salvando...' : 'Salvar Ficha'}
      </button>
    </form>
  )
}
