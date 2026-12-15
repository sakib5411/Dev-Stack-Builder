import React from 'react';
import { Star } from 'lucide-react';
import type { Technology } from '../types';

interface TechCardProps {
  tech: Technology;
  isSelected: boolean;
  onAddToStack: (tech: Technology) => void;
}

const badgeStyles: Record<string, string> = {
  Popular: 'text-sky-600 bg-sky-50 border-sky-100',
  Versatile: 'text-emerald-600 bg-emerald-50 border-emerald-100',
  Fast: 'text-orange-600 bg-orange-50 border-orange-100',
  'SSR / Edge': 'text-violet-600 bg-violet-50 border-violet-100',
  'Full-Stack': 'text-violet-600 bg-violet-50 border-violet-100',
  Standard: 'text-emerald-600 bg-emerald-50 border-emerald-100',
  'Top SQL': 'text-sky-600 bg-sky-50 border-sky-100',
  Cache: 'text-rose-600 bg-rose-50 border-rose-100',
  Ubiquitous: 'text-amber-600 bg-amber-50 border-amber-100',
  Essential: 'text-sky-600 bg-sky-50 border-sky-100',
  Robust: 'text-indigo-600 bg-indigo-50 border-indigo-100',
  Modern: 'text-teal-600 bg-teal-50 border-teal-100',
  Containers: 'text-sky-600 bg-sky-50 border-sky-100',
};

export const TechCard: React.FC<TechCardProps> = ({ tech, isSelected, onAddToStack }) => {
  const badgeClass = badgeStyles[tech.badge] ?? 'text-purple-600 bg-purple-50 border-purple-100';

  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
      <div>
        {/* Top Header: Icon & Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-11 h-11 rounded-xl bg-slate-50 p-2 flex items-center justify-center border border-slate-100">
            <img src={tech.icon} alt={tech.name} className="w-7 h-7 object-contain" loading="lazy" />
          </div>
          <span className={`text-[11px] font-semibold border px-2.5 py-1 rounded-full ${badgeClass}`}>
            {tech.badge}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-[17px] font-bold text-slate-900 group-hover:text-slate-950 transition-colors">
          {tech.name}
        </h3>
        <p className="text-[13px] text-slate-500 mt-1.5 leading-relaxed">
          {tech.description}
        </p>
      </div>

      {/* Tags, Rating & Add Button */}
      <div className="mt-5">
        <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
          <span className="bg-slate-100 text-slate-600 font-medium px-2 py-0.5 rounded-md">
            {tech.category}
          </span>
          <span className="bg-slate-100 text-slate-600 font-medium px-2 py-0.5 rounded-md">
            {tech.difficulty}
          </span>
          <span className="ml-auto flex items-center gap-1 text-slate-800 font-semibold text-xs">
            <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
            {tech.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => onAddToStack(tech)}
            disabled={isSelected}
            className={`w-full py-2.5 rounded-xl font-semibold text-[13px] transition-all flex items-center justify-center ${
              isSelected
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                : 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs active:scale-98 cursor-pointer'
            }`}
          >
            {isSelected ? '✓ Added to Stack' : 'Add to Stack'}
          </button>
        </div>
      </div>
    </article>
  );
};