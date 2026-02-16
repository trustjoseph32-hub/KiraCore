import React from 'react';
import { Task, Project } from '../types';
import { X, Target, Clock, BrainCircuit, CheckCircle2, Circle, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TaskDetailModalProps {
  task: Task | null;
  project: Project | undefined;
  onClose: () => void;
  onToggleStatus: (id: string) => void;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ task, project, onClose, onToggleStatus }) => {
  if (!task) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-center items-end lg:items-center pointer-events-none">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-lg bg-zinc-950 border-t border-zinc-800 lg:border lg:rounded-2xl lg:shadow-2xl max-h-[90vh] overflow-y-auto pointer-events-auto pb-8"
      >
        {/* Drag Handle (Mobile) */}
        <div className="flex justify-center pt-3 pb-1 lg:hidden">
           <div className="w-12 h-1.5 bg-zinc-800 rounded-full" />
        </div>

        {/* Header */}
        <div className="p-6 pb-4">
          <div className="flex justify-between items-start mb-4">
            <button 
               onClick={() => onToggleStatus(task.id)}
               className="mt-1"
            >
               {task.status === 'completed' ? (
                 <CheckCircle2 className="w-8 h-8 text-emerald-500 hover:text-emerald-400 transition-colors" />
               ) : (
                 <Circle className="w-8 h-8 text-zinc-500 hover:text-emerald-500 transition-colors" />
               )}
            </button>
            
            <button 
              onClick={onClose} 
              className="p-2 bg-zinc-900 rounded-full text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <h2 className={`text-2xl font-bold leading-tight ${task.status === 'completed' ? 'text-zinc-500 line-through' : 'text-white'}`}>
             {task.title}
          </h2>
        </div>

        {/* Metadata Grid */}
        <div className="px-6 mb-6">
           <div className="flex flex-wrap gap-3">
              {project && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                   <Target className="w-3.5 h-3.5 text-indigo-400" />
                   <span className="text-xs font-medium text-zinc-300 truncate max-w-[150px]">{project.name}</span>
                </div>
              )}
              {task.estimated_time && (
                 <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-xs font-medium text-zinc-300">{task.estimated_time}</span>
                 </div>
              )}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                 <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                 <span className="text-xs font-medium text-zinc-300 font-mono">{task.due_date}</span>
              </div>
           </div>
        </div>

        <div className="h-px bg-zinc-900 w-full mb-6" />

        {/* AI Action Plan */}
        <div className="px-6 space-y-6">
           {/* Context */}
           {task.description && (
             <div>
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Контекст</h3>
                <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-900/30 p-3 rounded-lg border border-zinc-800/50">
                   {task.description}
                </p>
             </div>
           )}

           {/* AI Steps */}
           <div>
              <div className="flex items-center gap-2 mb-3">
                 <BrainCircuit className="w-4 h-4 text-emerald-500" />
                 <h3 className="text-xs font-bold text-emerald-500 uppercase tracking-widest">План действий (AI)</h3>
              </div>
              
              <div className="space-y-2">
                 {task.ai_steps && task.ai_steps.length > 0 ? (
                    task.ai_steps.map((step, index) => (
                       <label key={index} className="flex items-start gap-3 p-3 bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer hover:border-zinc-700 transition-colors">
                          <input type="checkbox" className="mt-0.5 rounded border-zinc-700 bg-zinc-950 text-emerald-600 focus:ring-emerald-500/20" />
                          <span className="text-sm text-zinc-300">{step}</span>
                       </label>
                    ))
                 ) : (
                    <div className="p-4 border border-dashed border-zinc-800 rounded-lg text-center">
                       <p className="text-sm text-zinc-600">Нет сгенерированных рекомендаций.</p>
                       <button className="mt-2 text-xs text-emerald-500 hover:text-emerald-400 font-medium">Сгенерировать</button>
                    </div>
                 )}
              </div>
           </div>
        </div>
        
        {/* Bottom Actions */}
        <div className="mt-8 px-6 pb-6">
           <button 
             onClick={onClose}
             className="w-full py-3 bg-zinc-100 hover:bg-white text-black font-semibold rounded-xl transition-colors"
           >
              Готово
           </button>
        </div>

      </motion.div>
    </div>
  );
};