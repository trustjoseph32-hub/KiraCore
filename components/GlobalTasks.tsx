import React from 'react';
import { Project, Task } from '../types';
import { ArrowLeft, Target, TrendingUp, Calendar, CheckSquare, ChevronRight, BarChart3, AlertCircle } from 'lucide-react';
import { TaskItem } from './TaskItem';
import { motion } from 'framer-motion';

interface GlobalTasksProps {
  projects: Project[];
  tasks: Task[];
  activeProjectId: string | null;
  onSelectProject: (id: string | null) => void;
  onToggleTaskStatus: (id: string) => void;
}

export const GlobalTasks: React.FC<GlobalTasksProps> = ({ 
  projects, 
  tasks, 
  activeProjectId, 
  onSelectProject,
  onToggleTaskStatus
}) => {

  // --- View: Detail (Context & Roadmap) ---
  if (activeProjectId) {
    const project = projects.find(p => p.id === activeProjectId);
    if (!project) return null;

    const projectTasks = tasks.filter(t => t.project_id === activeProjectId && !t.parent_id); // Only root tasks
    const allProjectTasks = tasks.filter(t => t.project_id === activeProjectId);
    
    // Stats
    const total = allProjectTasks.length;
    const completed = allProjectTasks.filter(t => t.status === 'completed').length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    return (
      <div className="p-4 pb-24 max-w-lg mx-auto min-h-screen bg-zinc-950">
        <button 
          onClick={() => onSelectProject(null)}
          className="flex items-center gap-2 text-zinc-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Назад к целям</span>
        </button>

        {/* Header Context */}
        <div className="mb-8">
           <div className="flex items-start justify-between mb-4">
              <h1 className="text-2xl font-bold text-white leading-tight">{project.name}</h1>
              <div className="bg-zinc-900 p-2 rounded-lg border border-zinc-800">
                 <Target className="w-5 h-5 text-emerald-500" />
              </div>
           </div>
           
           <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 mb-6">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Контекст</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.description}
              </p>
           </div>

           {/* Stats Row */}
           <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-zinc-950 border border-zinc-900 p-3 rounded-lg">
                 <div className="flex items-center gap-2 text-zinc-500 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-[10px] uppercase">Прогресс</span>
                 </div>
                 <span className="text-xl font-mono text-white">{progress}%</span>
              </div>
              <div className="bg-zinc-950 border border-zinc-900 p-3 rounded-lg">
                 <div className="flex items-center gap-2 text-zinc-500 mb-1">
                    <CheckSquare className="w-4 h-4" />
                    <span className="text-[10px] uppercase">Задачи</span>
                 </div>
                 <span className="text-xl font-mono text-white">{completed}/{total}</span>
              </div>
           </div>
        </div>

        {/* Roadmap */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Дорожная карта</h2>
            <button className="text-xs text-emerald-500 font-medium">Добавить</button>
          </div>
          
          <div className="space-y-2">
            {projectTasks.length > 0 ? (
               projectTasks.map(task => (
                 <TaskItem 
                    key={task.id} 
                    task={task} 
                    allTasks={tasks} 
                    onToggleStatus={onToggleTaskStatus} 
                 />
               ))
            ) : (
               <div className="text-center py-8 border border-dashed border-zinc-800 rounded-lg">
                 <p className="text-sm text-zinc-600">Задач пока нет</p>
               </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- View: List of Global Goals ---
  return (
    <div className="p-4 pb-24 max-w-lg mx-auto">
      <header className="mb-6">
         <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Глобальные задачи</h1>
         <p className="text-zinc-400 text-sm">Стратегические векторы развития.</p>
      </header>

      <div className="grid gap-4">
        {projects.map(project => {
          // Calculate stats per project
          const pTasks = tasks.filter(t => t.project_id === project.id);
          const total = pTasks.length;
          const completed = pTasks.filter(t => t.status === 'completed').length;
          const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
          
          // Determine activity level (for visual flair)
          const activeTasks = total - completed;

          return (
            <motion.button
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              whileTap={{ scale: 0.98 }}
              className="group relative w-full text-left bg-zinc-900/40 border border-zinc-800 hover:bg-zinc-900 hover:border-zinc-700 rounded-2xl p-5 transition-all overflow-hidden"
            >
               {/* Background Progress Hint (optional, subtle) */}
               <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-emerald-600 to-transparent opacity-50" style={{ width: `${progress}%` }} />

               <div className="flex justify-between items-start mb-4">
                  <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 group-hover:border-zinc-600 transition-colors">
                     {project.status === 'on_hold' ? (
                       <AlertCircle className="w-6 h-6 text-amber-500" />
                     ) : (
                       <Target className="w-6 h-6 text-emerald-500" />
                     )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
               </div>

               <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-emerald-400 transition-colors">{project.name}</h3>
               <p className="text-xs text-zinc-500 mb-4 line-clamp-2">{project.description}</p>

               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     <div className="flex flex-col">
                        <span className="text-[10px] text-zinc-500 uppercase font-bold">Выполнено</span>
                        <span className="text-sm font-mono text-zinc-200">{progress}%</span>
                     </div>
                     <div className="w-px h-6 bg-zinc-800" />
                     <div className="flex flex-col">
                        <span className="text-[10px] text-zinc-500 uppercase font-bold">Активно</span>
                        <span className="text-sm font-mono text-zinc-200">{activeTasks}</span>
                     </div>
                  </div>
                  
                  {/* Mini visual bar */}
                  <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                     <div className="h-full bg-zinc-500 group-hover:bg-emerald-500 transition-colors" style={{ width: `${progress}%` }} />
                  </div>
               </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
