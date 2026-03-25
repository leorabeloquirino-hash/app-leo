import { Link } from 'react-router-dom'
import { Calendar, MapPin, Leaf } from 'lucide-react'
import type { Plantio } from '@/types/domain.types'
import { formatDate } from '@/lib/utils'

interface PlantioCardProps {
  plantio: Plantio
}

export default function PlantioCard({ plantio }: PlantioCardProps) {
  const statusColors = {
    planning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  }

  return (
    <Link to={`/plantios/${plantio.id}`}>
      <div className="bg-card border rounded-lg p-4 hover:shadow-lg transition-shadow hover:border-primary">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold">{plantio.name}</h3>
          <span className={`text-xs px-2 py-1 rounded-full ${statusColors[plantio.status]}`}>
            {plantio.status}
          </span>
        </div>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4" />
            <span>{plantio.crop_type}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{plantio.area} hectares</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(plantio.planting_date)}</span>
          </div>
        </div>

        {plantio.description && (
          <p className="mt-3 text-sm text-foreground line-clamp-2">
            {plantio.description}
          </p>
        )}
      </div>
    </Link>
  )
}
