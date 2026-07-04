import type { ReactNode } from 'react';
import { SidebarProvider } from './SidebarContext';

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  return <SidebarProvider>{children}</SidebarProvider>;
}
