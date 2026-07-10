import React from 'react';
import { Map, Home, Tent } from 'lucide-react';

interface FilterPillsProps {
  activeFilter: string;
  onChange: (filter: string) => void;
}

export const FilterPills: React.FC<FilterPillsProps> = ({ activeFilter, onChange }) => {
  const filters = [
    { id: 'wisata', label: 'WISATA', Icon: Map },
    { id: 'vila', label: 'VILA', Icon: Home },
    { id: 'homestay', label: 'HOMESTAY', Icon: Tent }
  ];

  return (
    <div className="flex justify-center gap-2 md:gap-4 mt-4 md:mt-6 px-1">
      {filters.map(({ id, label, Icon }) => {
        const isActive = activeFilter === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`
              /* Class cursor-pointer ditambahkan di bawah ini */
              cursor-pointer flex items-center gap-1.5 md:gap-2 px-3.5 md:px-6 py-2 md:py-2.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest transition-all duration-300 border whitespace-nowrap
              ${isActive 
                ? 'bg-white text-black border-white' 
                : 'bg-transparent text-gray-300 border-gray-600 hover:border-gray-400 hover:text-white' 
              }
            `}
          >
            <Icon size={14} strokeWidth={2.5} />
            {label}
          </button>
        );
      })}
    </div>
  );
};