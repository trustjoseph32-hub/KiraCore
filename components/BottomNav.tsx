import React from 'react';
import { ListTodo, Target, CalendarDays, Wallet } from 'lucide-react';
import { ViewState } from '../App';

interface BottomNavProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'today', label: 'Сегодня', icon: ListTodo },
    { id: 'global', label: 'Цели', icon: Target },
    { id: 'finance', label: 'Финансы', icon: Wallet },
    { id: 'calendar', label: 'Календарь', icon: CalendarDays },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-zinc-950/90 backdrop-blur-lg border-t border-zinc-800 z-50 safe-area-bottom">
      <div className="flex items-center justify-around h-20 px-4 pb-2">
        {navItems.map((item) => {
          // Если мы внутри global_detail, кнопка 'global' должна быть активна
          const isActive = currentView === item.id || (item.id === 'global' && currentView === 'global_detail');
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as ViewState)}
              className="flex-1 flex flex-col items-center justify-center gap-1.5 h-full active:scale-95 transition-transform"
            >
              <div className={`p-2 rounded-xl transition-colors ${
                isActive ? 'bg-emerald-500 text-black' : 'text-zinc-500 hover:bg-zinc-900'
              }`}>
                <Icon className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <span className={`text-[10px] font-semibold tracking-wide ${
                isActive ? 'text-emerald-500' : 'text-zinc-600'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
