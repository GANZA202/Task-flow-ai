import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CalendarWidget: React.FC = () => {
  const { tasks } = useApp();
  const [selectedDay, setSelectedDay] = useState(3);

  const daysInAugust = Array.from({ length: 31 }, (_, i) => i + 1);
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  // Days with tasks due in August 2026
  const taskDueDays = [2, 3, 4, 5, 8, 10, 15, 20];

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-indigo-500" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            August 2026 Sprint Calendar
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-400">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-400">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Week Header */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {weekDays.map((wd, i) => (
          <span key={i} className="text-[10px] font-bold text-slate-400">
            {wd}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {/* Offset for August 1 2026 (Saturday = offset 5) */}
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={`empty-${idx}`} />
        ))}

        {daysInAugust.map((day) => {
          const hasTask = taskDueDays.includes(day);
          const isSelected = selectedDay === day;

          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`relative py-1.5 rounded-lg text-xs font-medium transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white font-bold shadow-md'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span>{day}</span>
              {hasTask && (
                <span
                  className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                    isSelected ? 'bg-white' : 'bg-indigo-500'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Day summary */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>Selected: Aug {selectedDay}, 2026</span>
        <span className="font-semibold text-indigo-500">
          {taskDueDays.includes(selectedDay) ? '2 Tasks Due' : 'No Deadlines'}
        </span>
      </div>
    </div>
  );
};
