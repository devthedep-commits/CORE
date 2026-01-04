
import React from 'react';
import { SkillType } from '../types';
import { SKILL_DATA } from '../constants';

interface SkillSelectionProps {
  onSelect: (skill: SkillType) => void;
}

const SkillSelection: React.FC<SkillSelectionProps> = ({ onSelect }) => {
  const skills = Object.values(SkillType);

  return (
    <div className="flex flex-col gap-8 py-10 px-4">
      <div className="text-center px-4">
        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-widest mb-3">Select Objective</h2>
        <p className="text-zinc-500 text-xs md:text-sm">Master your chosen discipline through consistent effort.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <button
            key={skill}
            onClick={() => onSelect(skill)}
            className="glass-panel p-6 md:p-8 text-left group hover:bg-white hover:text-black transition-all border border-zinc-800 flex flex-col justify-between min-h-[180px] md:min-h-[220px] active:scale-[0.98]"
          >
            <div>
              <h3 className="text-lg md:text-xl font-bold uppercase mb-3 leading-tight">{skill}</h3>
              <p className="text-[11px] md:text-xs text-zinc-400 group-hover:text-zinc-600 line-clamp-3 leading-relaxed">
                {SKILL_DATA[skill].description}
              </p>
            </div>
            <div className="mt-6 flex justify-between items-center">
              <span className="text-[10px] tracking-widest uppercase font-bold">Initiate Spec</span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity hidden md:inline">→</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SkillSelection;
