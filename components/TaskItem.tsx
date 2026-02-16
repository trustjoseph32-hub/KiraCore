import React, { useState } from 'react';
import { Task } from '../types';
import { ChevronDown, ChevronRight, AlertCircle, Circle, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TaskItemProps {
  task: Task;
  allTasks: Task[];
  onToggleStatus: (id: string) => void;
  onSelect?: (task: Task) => void; // New prop
  level?: number;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, allTasks, onToggleStatus, onSelect, level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  // Find subtasks
  const subtasks = allTasks.filter(t => t.parent_id === task.id);
  const hasSubtasks = subtasks.length > 0;

  // Calculate Progress
  const completedSubtasks = subtasks.filter(t => t.status === 'completed').length;
  const progress = hasSubtasks ? Math.round((completedSubtasks / subtasks.length) * 100) : 0;

  const priorityColors = {
    high: 'text-rose-400',
    medium: 'text-amber-400',
    low: 'text-emerald-400',
  };

  const statusIcon = () => {
    if (task.status === 'completed') return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
    if (task.status === 'blocked') return <AlertCircle className="w-5 h-5 text-rose-500" />;
    return <Circle className="w-5 h-5 text-zinc-600 hover:text-zinc-400" />;
  };

  const handleContentClick = (e: React.MouseEvent) => {
    // If onSelect is provided, call it. Otherwise toggle expansion if it has subtasks
    if (onSelect) {
      onSelect(task);
    } else if (hasSubtasks) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className="group select-none">
      <div 
        className={`
          relative flex items-center gap-3 p-3 rounded-lg border border-transparent
          hover:bg-zinc-900 hover:border-zinc-800 transition-all duration-200
        `}
        style={{ marginLeft: `${level * 1.5}rem` }}
      >
        {/* Expansion Toggle */}
        <button 
          onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
          className={`w-5 h-5 flex items-center justify-center rounded text-zinc-500 hover:text-white hover:bg-zinc-800 ${!hasSubtasks && 'invisible'}`}
        >
          {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>

        {/* Status Toggle */}
        <button onClick={(e) => { e.stopPropagation(); onToggleStatus(task.id); }} className="flex-shrink-0">
          {statusIcon()}
        </button>

        {/* Content (Clickable Area) */}
        <div 
          className="flex-1 min-w-0 cursor-pointer" 
          onClick={handleContentClick}
        >
          <div className="flex items-center gap-2">
            <h4 className={`text-sm font-medium truncate ${task.status === 'completed' ? 'text-zinc-500 line-through' : 'text-zinc-200'}`}>
              {task.title}
            </h4>
            {task.status !== 'completed' && (
               <div className={`w-1.5 h-1.5 rounded-full ${priorityColors[task.priority]}`} title={`${task.priority} priority`} />
            )}
          </div>
          
          {/* Metadata Row */}
          <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500">
            {task.due_date && <span className="font-mono">{task.due_date.substring(5)}</span>}
            {task.description && <span className="truncate max-w-[200px] opacity-70">{task.description}</span>}
          </div>

          {/* Progress Bar (Only if subtasks exist) */}
          {hasSubtasks && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-indigo-500"
                />
              </div>
              <span className="text-[10px] font-mono text-indigo-400">{progress}%</span>
            </div>
          )}
        </div>

        {/* Actions (Visible on hover) - Optional quick menu */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            if (onSelect) onSelect(task);
          }}
          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-zinc-800 text-zinc-500 lg:block hidden"
        >
           <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Recursive Subtasks */}
      <AnimatePresence>
        {isExpanded && hasSubtasks && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            {subtasks.map(subtask => (
              <TaskItem 
                key={subtask.id} 
                task={subtask} 
                allTasks={allTasks} 
                onToggleStatus={onToggleStatus}
                onSelect={onSelect}
                level={level + 1}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};