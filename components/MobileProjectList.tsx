import React from 'react';
import { Project } from '../types';
import { FolderKanban, ArrowRight, Circle } from 'lucide-react';

interface MobileProjectListProps {
  projects: Project[];
  onSelectProject: (id: string) => void;
}

export const MobileProjectList: React.FC<MobileProjectListProps> = ({ projects, onSelectProject }) => {
  return (
    <div className="p-4 pt-6 space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-white mb-2">Проекты</h1>
        <p className="text-zinc-400 text-sm">Выберите сектор для управления задачами.</p>
      </header>

      <div className="grid gap-3">
        {projects.map(project => (
          <button
            key={project.id}
            onClick={() => onSelectProject(project.id)}
            className="group relative flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:bg-zinc-900 hover:border-zinc-700 transition-all active:scale-[0.98]"
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-zinc-950 border border-zinc-800 group-hover:border-emerald-500/30 transition-colors`}>
                 <FolderKanban className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400" />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-semibold text-zinc-200">{project.name}</h3>
                <p className="text-xs text-zinc-500 mt-0.5 truncate max-w-[200px]">{project.description}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
               {project.status === 'active' && (
                 <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-950/30 border border-emerald-900/50">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-emerald-500 font-medium">Active</span>
                 </div>
               )}
               <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-300" />
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-8 p-4 rounded-lg border border-dashed border-zinc-800 bg-zinc-950/50 text-center">
         <span className="text-xs text-zinc-600">Всего проектов: {projects.length}</span>
      </div>
    </div>
  );
};
