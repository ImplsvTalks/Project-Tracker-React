import { supabase } from './supabaseClient';
import type { Achievement } from '../types/achievement';

export async function fetchAchievements(userId: string) {
  return supabase.from('achievements').select('*').eq('user_id', userId).order('earned_at', { ascending: false });
}

export async function createAchievement(achievement: Omit<Achievement, 'id' | 'earned_at'>) {
  return supabase.from('achievements').insert(achievement);
}
