import { supabase } from './supabaseClient';
import type { Goal } from '../types/goal';

export async function fetchGoals(userId: string) {
  return supabase.from('goals').select('*').eq('user_id', userId).order('created_at', { ascending: false });
}

export async function createGoal(goal: Omit<Goal, 'id' | 'created_at'>) {
  return supabase.from('goals').insert(goal);
}

export async function updateGoal(id: string, updates: Partial<Goal>) {
  return supabase.from('goals').update(updates).eq('id', id);
}

export async function deleteGoal(id: string) {
  return supabase.from('goals').delete().eq('id', id);
}
