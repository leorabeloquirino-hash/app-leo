import { supabase } from '@/lib/supabase'
import type { Produto } from '@/types/domain.types'

export const catalogoService = {
  async list(userId: string) {
    const { data, error } = await supabase
      .from('produtos')
      .select('*')
      .eq('user_id', userId)
      .order('name', { ascending: true })
    if (error) throw error
    return data as Produto[]
  },

  async get(id: string) {
    const { data, error } = await supabase
      .from('produtos')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data as Produto
  },

  async create(produto: Omit<Produto, 'id' | 'created_at' | 'updated_at'> & { user_id: string }) {
    const { data, error } = await supabase
      .from('produtos')
      .insert([produto])
      .select()
      .single()
    if (error) throw error
    return data as Produto
  },

  async update(id: string, produto: Partial<Produto>) {
    const { data, error } = await supabase
      .from('produtos')
      .update(produto)
      .eq('id', id)
      .select()
      .single()
    if (error) throw error
    return data as Produto
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('produtos')
      .delete()
      .eq('id', id)
    if (error) throw error
  },

  async searchByName(userId: string, name: string) {
    const { data, error } = await supabase
      .from('produtos')
      .select('*')
      .eq('user_id', userId)
      .ilike('name', `%${name}%`)
    if (error) throw error
    return data as Produto[]
  },

  async listByCategory(userId: string, category: string) {
    const { data, error } = await supabase
      .from('produtos')
      .select('*')
      .eq('user_id', userId)
      .eq('category', category)
    if (error) throw error
    return data as Produto[]
  },
}
