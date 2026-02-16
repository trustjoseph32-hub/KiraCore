import React from 'react';
import { ScheduleItem, Task } from '../types';
import { Clock, CheckCircle2, Circle } from 'lucide-react';

interface TimelineProps {
  schedule: ScheduleItem[];
  tasks: Task[];
}

export const Timeline: React.FC<TimelineProps> = ({ schedule, tasks }) => {
  // Sort schedule by time
  const sortedSchedule = [...schedule].sort((a, b) => 
    a.start_time.localeCompare(b.start_time)
  );

  const getTask = (id: string) => tasks.find(t => t.id === id);

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-semibold text-zinc-100 uppercase tracking-widest flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-500" />
          Хронология
        </h2>
        <span className="text-xs text-zinc-500 font-mono capitalize">
          {new Date().toLocaleDateString('ru-RU', { weekday: 'short', month: 'short', day: 'numeric' })}
        </span>
      </div>

      <div className="space-y-0 relative">
        {/* Vertical Line */}
        <div className="absolute left-[5.5rem] top-2 bottom-2 w-px bg-zinc-800 z-0" />

        {sortedSchedule.map((item) => {
          const task = getTask(item.task_id);
          if (!task) return null;

          return (
            <div key={item.id} className="relative z-10 flex group mb-6 last:mb-0">
              {/* Time Column */}
              <div className="w-20 pr-4 text-right flex flex-col items-end">
                <span className="text-xs font-mono font-medium text-zinc-300">{item.start_time}</span>
                <span className="text-[10px] text-zinc-600">{item.end_time}</span>
              </div>

              {/* Indicator */}
              <div className="flex items-start justify-center w-4 pt-0.5">
                {task.status === 'completed' ? (
                   <div className="bg-zinc-950 rounded-full p-0.5 border border-zinc-800">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                   </div>
                ) : (
                  <div className="bg-zinc-950 rounded-full p-0.5 border border-zinc-800">
                    <Circle className={`w-3 h-3 ${item.is_confirmed ? 'text-indigo-500 fill-indigo-500/20' : 'text-zinc-600'}`} />
                  </div>
                )}
              </div>

              {/* Content Card */}
              <div className="flex-1 ml-4 pt-0">
                <div className={`p-3 rounded border border-zinc-800/60 bg-zinc-900 hover:border-zinc-700 transition-colors ${task.status === 'completed' ? 'opacity-60' : ''}`}>
                  <h4 className="text-sm font-medium text-zinc-200">{task.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                      task.priority === 'high' ? 'bg-rose-950/30 border-rose-900 text-rose-400' :
                      task.priority === 'medium' ? 'bg-amber-950/30 border-amber-900 text-amber-400' :
                      'bg-zinc-800 border-zinc-700 text-zinc-400'
                    }`}>
                      {task.priority === 'high' ? 'ВЫСОКИЙ' : task.priority === 'medium' ? 'СРЕДНИЙ' : 'НИЗКИЙ'}
                    </span>
                    {!item.is_confirmed && (
                      <span className="text-[10px] text-zinc-500 italic">Не подтверждено</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {sortedSchedule.length === 0 && (
          <div className="text-center py-10 text-zinc-600 text-sm">
            Событий на сегодня не запланировано.
          </div>
        )}
      </div>
    </div>
  );
};
