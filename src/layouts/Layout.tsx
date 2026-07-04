import { Outlet } from 'react-router-dom';
import { useThemeStore } from '../store/themeStore';
import { Sidebar } from '../components/Sidebar';
import { TopNav } from '../components/TopNav';
import { SidebarProvider } from '../context/SidebarContext';

export function Layout() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <SidebarProvider>
      <div className={theme === 'dark' ? 'dark' : ''}>
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-500">
          <div className="mx-auto flex min-h-screen max-w-[1700px] px-4 py-5 lg:px-6">
            <Sidebar />
            <div className="ml-[18rem] flex flex-1 flex-col gap-4 lg:ml-[18rem] xl:ml-[20rem]">
              <TopNav />
              <main className="flex-1 rounded-[2rem] bg-white/80 p-5 shadow-glass backdrop-blur-xl dark:bg-slate-900/70">
                <Outlet />
              </main>
            </div>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
