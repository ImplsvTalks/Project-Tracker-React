import { supabase } from './supabaseClient';
import type { AppUser } from '../types/user';

export async function fetchUserProfile(userId: string) {
  return supabase.from('profiles').select('*').eq('id', userId).single();
}

export async function updateUserProfile(userId: string, updates: Partial<AppUser>) {
  return supabase.from('profiles').update(updates).eq('id', userId);
}
