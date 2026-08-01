import React from 'react';

export const LoadingSkeleton: React.FC<{ count?: number; type?: 'card' | 'table' | 'row' }> = ({
  count = 3,
  type = 'card',
}) => {
  return (
    <div className="space-y-4 w-full animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <React.Fragment key={i}>
          {type === 'card' && (
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
              <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
              <div className="flex justify-between pt-2">
                <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-20"></div>
                <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-full w-6"></div>
              </div>
            </div>
          )}
          {type === 'table' && (
            <div className="h-12 bg-slate-100 dark:bg-slate-800/50 rounded-xl w-full"></div>
          )}
          {type === 'row' && (
            <div className="flex items-center gap-4 py-2">
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0"></div>
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
                <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
              </div>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
