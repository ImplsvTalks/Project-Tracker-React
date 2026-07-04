import { supabase } from './supabaseClient';
import type { Habit } from '../types/habit';

export async function fetchHabits(userId: string) {
  return supabase.from('habits').select('*').eq('user_id', userId).order('created_at', { ascending: false });
}

export async function createHabit(payload: Omit<Habit, 'id' | 'created_at'>) {
  return supabase.from('habits').insert(payload);
}

export async function updateHabit(id: string, updates: Partial<Habit>) {
  return supabase.from('habits').update(updates).eq('id', id);
}

export async function deleteHabit(id: string) {
  return supabase.from('habits').delete().eq('id', id);
}
