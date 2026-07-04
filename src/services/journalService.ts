import { supabase } from './supabaseClient';
import type { JournalEntry } from '../types/journal';

export async function fetchJournalEntries(userId: string) {
  return supabase.from('journal_entries').select('*').eq('user_id', userId).order('created_at', { ascending: false });
}

export async function createJournalEntry(entry: Omit<JournalEntry, 'id' | 'created_at'>) {
  return supabase.from('journal_entries').insert(entry);
}
