import { BarChart3, CalendarDays, CheckCircle2, Home, BookOpen, Settings2, Sparkles, Target } from 'lucide-react';
import type { NavigationItem } from '../types/navigation';

export const navItems: NavigationItem[] = [
  { label: 'Dashboard', to: '/', icon: Home },
  { label: 'Habits', to: '/habits', icon: CheckCircle2 },
  { label: 'Calendar', to: '/calendar', icon: CalendarDays },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
  { label: 'Goals', to: '/goals', icon: Target },
  { label: 'Journal', to: '/journal', icon: BookOpen },
  { label: 'Achievements', to: '/achievements', icon: Sparkles },
  { label: 'Settings', to: '/settings', icon: Settings2 }
];
