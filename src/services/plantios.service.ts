import { supabase } from '@/lib/supabase'
import type { Plantio } from '@/types/domain.types'

export const plantiosService = {
  async list(userId: string) {
    const { data, error } = await supabase
      .from('plantios')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data as Plantio[]
  },

  async get(id: string) {
    const { data, error } = await supabase
      .from('plantios')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data as Plantio
  },

  async create(plantio: Omit<Plantio, 'id' | 'created_at' | 'updated_at'> & { user_id: string }) {
    const { data, error } = await supabase
      .from('plantios')
      .insert([plantio])
      .select()
      .single()
    if (error) throw error
    return data as Plantio
  },

  async update(id: string, plantio: Partial<Plantio>) {
    const { data, error } = await supabase
      .from('plantios')
      .update(plantio)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data as Plantio
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('plantios')
      .delete()
      .eq('id', id)
    if (error) throw error
  },
}
