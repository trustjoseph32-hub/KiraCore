import React from 'react';
import { Project } from '../types';
import { Cpu, Wallet, ListTodo, Target, CalendarDays } from 'lucide-react';

// Import ViewState type locally if not exporting from App to avoid circular deps
type ViewState = 'dashboard' | 'architecture' | 'project' | 'projects_list' | 'calendar' | 'settings' | 'finance' | 'today' | 'global' | 'global_detail';

interface SidebarProps {
  projects: Project[];
  activeProjectId: string | null;
  currentView: ViewState;
  onNavigate: (view: ViewState, projectId: string | null) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentView,
  onNavigate,
}) => {
  const sidebarClasses = `
    hidden lg:flex flex-col w-64 bg-zinc-950 border-r border-zinc-800 flex-shrink-0
  `;

  const navItems = [
    { id: 'today', label: 'Сегодня', icon: ListTodo },
    { id: 'global', label: 'Цели', icon: Target },
    { id: 'finance', label: 'Финансы', icon: Wallet },
    { id: 'calendar', label: 'Календарь', icon: CalendarDays },
  ];

  const isItemActive = (id: string) => {
    // Подсветка для вложенных экранов
    if (id === 'global') return currentView === 'global' || currentView === 'global_detail' || currentView === 'project';
    return currentView === id;
  };

  return (
    <div className={sidebarClasses}>
        <div className="flex items-center gap-2 p-6 border-b border-zinc-800">
          <Cpu className="w-6 h-6 text-emerald-500" />
          <span className="font-bold tracking-wider text-lg text-zinc-100">KIRA CORE</span>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map(item => {
             const active = isItemActive(item.id);
             return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as ViewState, null)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-zinc-800 text-white shadow-sm' 
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                }`}
              >
                <item.icon className={`w-5 h-5 ${active ? 'text-emerald-500' : 'text-zinc-500'}`} />
                <span>{item.label}</span>
              </button>
             )
          })}
        </nav>
        
        {/* Footer info */}
        <div className="p-6 border-t border-zinc-800">
           <div className="flex items-center gap-2 text-xs text-zinc-600 font-mono">
              <div className="w-2 h-2 rounded-full bg-emerald-900 border border-emerald-500/50 animate-pulse" />
              System Online
           </div>
        </div>
    </div>
  );
};