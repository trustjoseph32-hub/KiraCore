import React, { useMemo } from 'react';
import { Project, Task, ScheduleItem } from '../types';
import { TaskItem } from './TaskItem';
import { Timeline } from './Timeline';
import { Filter, Layers, Plus } from 'lucide-react';

interface DashboardProps {
  activeProjectId: string | null;
  projects: Project[];
  tasks: Task[];
  schedule: ScheduleItem[];
  onToggleTaskStatus: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  activeProjectId, 
  projects, 
  tasks, 
  schedule,
  onToggleTaskStatus 
}) => {
  
  // Filter tasks based on view
  const rootTasks = useMemo(() => {
    let filtered = tasks.filter(t => t.parent_id === null);
    
    if (activeProjectId) {
      filtered = filtered.filter(t => t.project_id === activeProjectId);
    }
    
    return filtered;
  }, [tasks, activeProjectId]);

  const activeProject = projects.find(p => p.id === activeProjectId);
  const viewTitle = activeProject ? activeProject.name : 'Центр управления';
  const viewDescription = activeProject ? activeProject.description : 'Общий обзор системы и активные директивы.';

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">{viewTitle}</h1>
          <p className="text-zinc-400 mt-1">{viewDescription}</p>
        </div>
        
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded hover:bg-zinc-800 transition-colors text-sm">
             <Filter className="w-4 h-4" />
             <span className="hidden sm:inline">Фильтр</span>
           </button>
           <button className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500 rounded transition-colors text-sm shadow-lg shadow-emerald-900/20">
             <Plus className="w-4 h-4" />
             <span>Новая задача</span>
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Timeline (Only visible on Overview or if specific project has scheduled items) */}
        <div className="lg:col-span-1 space-y-6">
           <Timeline schedule={schedule} tasks={tasks} />
           
           {/* Quick Stats Card */}
           <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-5">
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">Пульс продуктивности</h3>
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-3 bg-zinc-950 rounded border border-zinc-900">
                    <div className="text-2xl font-mono text-zinc-100">82%</div>
                    <div className="text-[10px] text-zinc-500">Эффективность</div>
                 </div>
                 <div className="p-3 bg-zinc-950 rounded border border-zinc-900">
                    <div className="text-2xl font-mono text-emerald-500">12</div>
                    <div className="text-[10px] text-zinc-500">Завершено</div>
                 </div>
              </div>
           </div>
        </div>

        {/* Right Column: Tasks */}
        <div className="lg:col-span-2">
           <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-100 uppercase tracking-widest flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-500" />
                Активные директивы
              </h2>
              <span className="text-xs text-zinc-600 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                {rootTasks.length} ожидает
              </span>
           </div>

           <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-2 shadow-2xl">
             {rootTasks.length > 0 ? (
               <div className="flex flex-col gap-1">
                 {rootTasks.map(task => (
                   <TaskItem 
                     key={task.id} 
                     task={task} 
                     allTasks={tasks}
                     onToggleStatus={onToggleTaskStatus}
                   />
                 ))}
               </div>
             ) : (
               <div className="p-12 text-center text-zinc-600 flex flex-col items-center">
                 <Layers className="w-12 h-12 mb-4 opacity-20" />
                 <p>Нет активных директив для этой области.</p>
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};
