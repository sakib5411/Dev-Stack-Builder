import React from 'react';
import { X, Layers, Trash2 } from 'lucide-react';
import type { Technology } from '../types';

interface YourStackProps {
  stack: Technology[];
  onRemoveFromStack: (id: string) => void;
  onClearAll: () => void;
}

export const YourStack: React.FC<YourStackProps> = ({ stack, onRemoveFromStack, onClearAll }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs sticky top-24">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Your Stack</h2>
          <p className="text-xs text-slate-500">
            {stack.length === 0
              ? 'No technologies selected yet'
              : `${stack.length} ${stack.length === 1 ? 'Technology' : 'Technologies'} Selected`}
          </p>
        </div>
        {stack.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs font-semibold text-rose-500 hover:text-rose-700 flex items-center gap-1 hover:bg-rose-50 px-2 py-1 rounded-md transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear All
          </button>
        )}
      </div>

      {/* Stack Items or Empty State */}
      <div className="mt-4 space-y-3 max-h-[500px] overflow-y-auto pr-1">
        {stack.length === 0 ? (
          <div className="py-12 text-center flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-3">
              <Layers className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-slate-400">Your stack is empty.</p>
            <p className="text-xs text-slate-400 mt-0.5">Click "Add to Stack" on cards.</p>
          </div>
        ) : (
          stack.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img src={item.icon} alt={item.name} className="w-7 h-7 object-contain flex-shrink-0" />
                <div className="truncate">
                  <h4 className="text-sm font-bold text-slate-800 truncate">{item.name}</h4>
                  <span className="text-[10px] font-medium text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 inline-block mt-0.5">
                    {item.category}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onRemoveFromStack(item.id)}
                className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                title="Remove item"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};