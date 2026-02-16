import React, { useState, useMemo } from 'react';
import { ScheduleItem, Task } from '../types';
import { ChevronLeft, ChevronRight, Circle } from 'lucide-react';
import { Timeline } from './Timeline';

interface TwoWeekCalendarProps {
  schedule: ScheduleItem[];
  tasks: Task[];
}

export const TwoWeekCalendar: React.FC<TwoWeekCalendarProps> = ({ schedule, tasks }) => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Generate 14 days starting today
  const calendarDays = useMemo(() => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      days.push({
        dateStr: d.toISOString().split('T')[0],
        dayNum: d.getDate(),
        dayName: d.toLocaleDateString('ru-RU', { weekday: 'short' }).toUpperCase(),
        fullDate: d
      });
    }
    return days;
  }, []);

  // Filter items for selected date
  const selectedDayItems = useMemo(() => {
     // Tasks due on this date
     const dueTasks = tasks.filter(t => t.due_date === selectedDate);
     
     // Schedule items (assuming schedule doesn't have a date field in current type, 
     // usually it should. For this demo we will Mock that schedule items are only for today.
     // To make it real, ScheduleItem needs a date field. 
     // We will approximate by checking if tasks linked to schedule are due on selected date)
     const daySchedule = schedule.filter(s => {
        const task = tasks.find(t => t.id === s.task_id);
        return task && task.due_date === selectedDate;
     });
     
     return { dueTasks, daySchedule };
  }, [selectedDate, tasks, schedule]);

  // Helper to check if a day has events
  const hasEvents = (dateStr: string) => {
    return tasks.some(t => t.due_date === dateStr);
  };

  return (
    <div className="p-4 pb-24 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Календарь</h1>

      {/* Grid View */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
           <span className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">
             2 Недели
           </span>
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day) => {
            const isSelected = selectedDate === day.dateStr;
            const hasDot = hasEvents(day.dateStr);
            const isWeekend = day.fullDate.getDay() === 0 || day.fullDate.getDay() === 6;

            return (
              <button
                key={day.dateStr}
                onClick={() => setSelectedDate(day.dateStr)}
                className={`
                  flex flex-col items-center justify-center py-2 rounded-lg transition-all relative
                  ${isSelected 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50 scale-105 z-10' 
                    : 'bg-zinc-950 border border-zinc-800/50 text-zinc-400 hover:bg-zinc-900'
                  }
                `}
              >
                <span className={`text-[9px] font-bold mb-0.5 ${!isSelected && isWeekend ? 'text-rose-500/70' : ''}`}>
                   {day.dayName}
                </span>
                <span className={`text-sm font-mono ${isSelected ? 'font-bold' : ''}`}>
                   {day.dayNum}
                </span>
                
                {/* Event Dot */}
                {hasDot && !isSelected && (
                   <div className="absolute bottom-1.5 w-1 h-1 bg-emerald-500 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Content */}
      <div>
         <div className="flex items-center gap-3 mb-4">
            <h2 className="text-lg font-semibold text-white">
              {new Date(selectedDate).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'long' })}
            </h2>
            <div className="h-px flex-1 bg-zinc-800" />
         </div>

         {selectedDayItems.dueTasks.length > 0 ? (
            <Timeline schedule={selectedDayItems.daySchedule} tasks={selectedDayItems.dueTasks} />
         ) : (
            <div className="text-center py-12 text-zinc-600 bg-zinc-900/20 rounded-lg border border-zinc-900 border-dashed">
               <p className="text-sm">Нет задач и событий на этот день.</p>
               <button className="mt-2 text-emerald-500 text-xs font-medium hover:underline">Добавить событие</button>
            </div>
         )}
      </div>
    </div>
  );
};
