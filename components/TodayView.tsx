import React, { useState } from 'react';
import { Task, ScheduleItem, Project } from '../types';
import { TaskItem } from './TaskItem';
import { TaskDetailModal } from './TaskDetailModal';
import { Clock, Zap, CheckCircle2 } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

interface TodayViewProps {
  tasks: Task[];
  schedule: ScheduleItem[];
  projects: Project[]; // Added projects to find global context
  onToggleTaskStatus: (id: string) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({ tasks, schedule, projects, onToggleTaskStatus }) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  
  const todayStr = new Date().toISOString().split('T')[0];

  // 1. Фильтруем задачи на сегодня (или просроченные)
  const todaysTasks = tasks.filter(t => {
    // Показываем если: (дата совпадает СЕГОДНЯ) ИЛИ (дата в прошлом И статус не завершен)
    // Исключаем подзадачи, если они не назначены явно на сегодня (чтобы не дублировать в списке)
    const isDue = t.due_date <= todayStr;
    const isPending = t.status !== 'completed';
    // Покажем только корневые задачи или подзадачи, у которых нет родителя в текущем списке
    return isDue && isPending;
  });

  const completedToday = tasks.filter(t => t.due_date === todayStr && t.status === 'completed').length;
  const totalToday = tasks.filter(t => t.due_date === todayStr).length;
  const progress = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;

  // 2. Ближайшее событие из расписания
  const now = new Date();
  const currentHour = now.getHours();
  const nextEvent = schedule
    .filter(s => parseInt(s.start_time.split(':')[0]) >= currentHour)
    .sort((a, b) => a.start_time.localeCompare(b.start_time))[0];

  const getTaskTitle = (id: string) => tasks.find(t => t.id === id)?.title || 'Событие';

  // Helper to find project for selected task
  const getSelectedProject = () => {
    if (!selectedTask) return undefined;
    return projects.find(p => p.id === selectedTask.project_id);
  };

  return (
    <div className="p-4 pb-24 max-w-lg mx-auto space-y-6">
      <header>
        <div className="flex justify-between items-end mb-2">
           <h1 className="text-3xl font-bold text-white tracking-tight">Сегодня</h1>
           <span className="text-zinc-500 font-mono text-xs">
             {new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'long' })}
           </span>
        </div>
        
        {/* Progress Day Bar */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-zinc-900 rounded-full overflow-hidden">
             <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-xs font-mono text-emerald-500">{progress}%</span>
        </div>
      </header>

      {/* Focus / Next Event Card */}
      {nextEvent ? (
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-4 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <Clock className="w-24 h-24 text-white" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-emerald-400 mb-1">
              <Zap className="w-4 h-4 fill-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Текущий фокус</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{getTaskTitle(nextEvent.task_id)}</h3>
            <div className="inline-flex items-center gap-2 bg-zinc-900/80 px-2 py-1 rounded border border-zinc-800">
               <span className="text-sm font-mono text-zinc-200">{nextEvent.start_time} - {nextEvent.end_time}</span>
            </div>
          </div>
        </div>
      ) : (
         <div className="bg-zinc-900/30 border border-zinc-800 border-dashed p-4 rounded-xl text-center">
            <p className="text-sm text-zinc-500">На сегодня расписание свободно.</p>
         </div>
      )}

      {/* Tasks List */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Оперативные задачи</h2>
        <div className="flex flex-col gap-2">
          {todaysTasks.length > 0 ? (
            todaysTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                allTasks={tasks} 
                onToggleStatus={onToggleTaskStatus} 
                onSelect={(t) => setSelectedTask(t)}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-zinc-600">
              <CheckCircle2 className="w-12 h-12 mb-3 opacity-20" />
              <p>Все задачи на сегодня выполнены.</p>
            </div>
          )}
        </div>
      </div>

      {/* Task Detail Modal */}
      <AnimatePresence>
        {selectedTask && (
          <TaskDetailModal 
            task={selectedTask}
            project={getSelectedProject()}
            onClose={() => setSelectedTask(null)}
            onToggleStatus={onToggleTaskStatus}
          />
        )}
      </AnimatePresence>
    </div>
  );
};