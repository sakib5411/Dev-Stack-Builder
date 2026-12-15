import React from 'react';
import { X } from 'lucide-react';
import type { Technology } from '../types';

interface YourStackProps {
  stack: Technology[];
  onRemoveFromStack: (id: string) => void;
  onClearAll: () => void;
}

export const YourStack: React.FC<YourStackProps> = ({ stack, onRemoveFromStack, onClearAll }) => {
  return (
    <aside className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs lg:sticky lg:top-24">
      {/* Sidebar Header */}
      <div>
        <h2 className="text-base font-bold text-slate-900">Your Stack</h2>
        <p aria-live="polite" className="text-[13px] text-slate-500 mt-1">
          {stack.length === 0
            ? 'No technologies selected yet.'
            : `${stack.length} Technology Selected`}
        </p>
      </div>

      {/* Stack Items or Empty State */}
      {stack.length === 0 ? (
        <div className="mt-5 min-h-[120px] px-4 text-center flex flex-col items-center justify-center border border-dashed border-slate-200 rounded-xl">
          <p className="text-[13px] text-slate-400">Your stack is empty.</p>
        </div>
      ) : (
        <>
          <div className="mt-5 space-y-2.5 max-h-[460px] overflow-y-auto pr-0.5">
            {stack.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <img src={item.icon} alt={item.name} className="w-7 h-7 object-contain shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[13px] font-semibold text-slate-800 truncate">{item.name}</h4>
                    <p className="text-[11px] text-slate-400 truncate">{item.category}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveFromStack(item.id)}
                  aria-label={`Remove ${item.name} from your stack`}
                  className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  title={`Remove ${item.name}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onClearAll}
            className="mt-5 w-full py-2.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-[13px] font-semibold transition-colors cursor-pointer"
          >
            Remove All
          </button>
        </>
      )}
    </aside>
  );
};