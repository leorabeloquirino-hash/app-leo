export interface Plantio {
  id: string
  name: string
  description?: string
  area: number
  crop_type: string
  planting_date: string
  expected_harvest_date?: string
  status: 'planning' | 'active' | 'completed' | 'cancelled'
  created_at: string
  updated_at: string
}

export interface Ficha {
  id: string
  plantio_id: string
  date: string
  title: string
  description: string
  observations?: string
  weather_condition?: string
  temperature?: number
  humidity?: number
  created_at: string
  updated_at: string
}

export interface Produto {
  id: string
  name: string
  type: string
  category: string
  quantity: number
  unit_of_measure: string
  unit_price: number
  supplier?: string
  purchase_date?: string
  expiry_date?: string
  created_at: string
  updated_at: string
}

export interface Veiculo {
  id: string
  name: string
  type: string
  license_plate: string
  brand: string
  model: string
  year: number
  fuel_type: string
  status: 'active' | 'maintenance' | 'inactive'
  last_maintenance?: string
  created_at: string
  updated_at: string
}

export interface Relatorio {
  id: string
  title: string
  description: string
  type: 'plantios' | 'fichas' | 'produtos' | 'frota' | 'general'
  date: string
  data?: Record<string, any>
  created_at: string
  updated_at: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  per_page: number
  total_pages: number
}
