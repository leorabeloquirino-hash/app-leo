import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
})

export const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
  confirmPassword: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não conferem',
  path: ['confirmPassword'],
})

export const plantioSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  description: z.string().optional(),
  area: z.number().min(0.1, 'Área deve ser maior que 0'),
  crop_type: z.string().min(1, 'Tipo de cultura é obrigatório'),
  planting_date: z.string().date('Data de plantio inválida'),
  expected_harvest_date: z.string().date().optional(),
  status: z.enum(['planning', 'active', 'completed', 'cancelled']),
})

export const fichaSchema = z.object({
  plantio_id: z.string().min(1, 'Plantio é obrigatório'),
  date: z.string().date('Data inválida'),
  title: z.string().min(1, 'Título é obrigatório'),
  description: z.string().min(1, 'Descrição é obrigatória'),
  observations: z.string().optional(),
  weather_condition: z.string().optional(),
  temperature: z.number().optional(),
  humidity: z.number().min(0).max(100).optional(),
})

export const produtoSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  type: z.string().min(1, 'Tipo é obrigatório'),
  category: z.string().min(1, 'Categoria é obrigatória'),
  quantity: z.number().min(0, 'Quantidade deve ser não negativa'),
  unit_of_measure: z.string().min(1, 'Unidade de medida é obrigatória'),
  unit_price: z.number().min(0, 'Preço deve ser não negativo'),
  supplier: z.string().optional(),
  purchase_date: z.string().date().optional(),
  expiry_date: z.string().date().optional(),
})

export const veiculoSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  type: z.string().min(1, 'Tipo é obrigatório'),
  license_plate: z.string().min(1, 'Placa é obrigatória'),
  brand: z.string().min(1, 'Marca é obrigatória'),
  model: z.string().min(1, 'Modelo é obrigatório'),
  year: z.number().min(1900).max(new Date().getFullYear() + 1),
  fuel_type: z.string().min(1, 'Tipo de combustível é obrigatório'),
  status: z.enum(['active', 'maintenance', 'inactive']),
  last_maintenance: z.string().date().optional(),
})

export type LoginForm = z.infer<typeof loginSchema>
export type RegisterForm = z.infer<typeof registerSchema>
export type PlantioForm = z.infer<typeof plantioSchema>
export type FichaForm = z.infer<typeof fichaSchema>
export type ProdutoForm = z.infer<typeof produtoSchema>
export type VeiculoForm = z.infer<typeof veiculoSchema>
