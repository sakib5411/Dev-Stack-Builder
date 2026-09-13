import React from 'react';
import { Star, Check } from 'lucide-react';
import type { Technology } from '../types';

interface TechCardProps {
  tech: Technology;
  isSelected: boolean;
  onAddToStack: (tech: Technology) => void;
}

export const TechCard: React.FC<TechCardProps> = ({ tech, isSelected, onAddToStack }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
      <div>
        {/* Top Header: Icon & Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-slate-50 p-2 flex items-center justify-center border border-slate-100">
            <img src={tech.icon} alt={tech.name} className="w-8 h-8 object-contain" />
          </div>
          <span className="text-xs font-semibold text-purple-600 bg-purple-50 border border-purple-100 px-2.5 py-1 rounded-full">
            {tech.badge}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
          {tech.name}
        </h3>
        <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed min-h-[36px]">
          {tech.description}
        </p>

        {/* Tags & Details */}
        <div className="flex items-center gap-2 mt-4 flex-wrap text-xs">
          <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-0.5 rounded-md">
            {tech.category}
          </span>
          <span className="bg-slate-100 text-slate-600 font-medium px-2.5 py-0.5 rounded-md">
            {tech.difficulty}
          </span>
          <span className="ml-auto flex items-center gap-1 text-amber-500 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
            {tech.rating}
          </span>
        </div>
      </div>

      {/* Add Button */}
      <div className="mt-5 pt-3 border-t border-slate-100">
        <button
          onClick={() => onAddToStack(tech)}
          disabled={isSelected}
          className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
            isSelected
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
              : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm active:scale-98'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" />
              Added to Stack
            </>
          ) : (
            'Add to Stack'
          )}
        </button>
      </div>
    </div>
  );
};