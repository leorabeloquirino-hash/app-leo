import { supabase } from '@/lib/supabase'
import type { Ficha } from '@/types/domain.types'

export const fichasService = {
  async list(plantioId?: string) {
    let query = supabase.from('fichas').select('*')
    if (plantioId) {
      query = query.eq('plantio_id', plantioId)
    }
    const { data, error } = await query.order('date', { ascending: false })
    if (error) throw error
    return data as Ficha[]
  },

  async get(id: string) {
    const { data, error } = await supabase
      .from('fichas')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data as Ficha
  },

  async create(ficha: Omit<Ficha, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('fichas')
      .insert([ficha])
      .select()
      .single()
    if (error) throw error
    return data as Ficha
  },

  async update(id: string, ficha: Partial<Ficha>) {
    const { data, error } = await supabase
      .from('fichas')
      .update(ficha)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data as Ficha
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('fichas')
      .delete()
      .eq('id', id)
    if (error) throw error
  },
}
