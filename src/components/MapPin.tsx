import { POI } from '../types';

interface MapPinProps {
  poi: POI;
  isActive: boolean;
  onClick: () => void;
  index: number;
}

export function MapPin({ poi, isActive, onClick, index }: MapPinProps) {
  const Icon = poi.icon;
  
  return (
    <div 
      className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer z-10 transition-transform duration-300 hover:scale-110 hover:z-50"
      style={{ top: `${poi.y}%`, left: `${poi.x}%` }}
      onClick={onClick}
    >
      <div className="relative flex flex-col items-center group">
        {/* Pulse Ring */}
        <div 
          className="absolute -inset-4 rounded-full animate-pulse-ring"
          style={{ 
            backgroundColor: 'var(--color-app-accent)', 
            animationDelay: `${index * 0.5}s` 
          }}
        />
        
        {/* Pin Body */}
        <div 
          className={`relative w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-colors duration-300 ${
            isActive ? 'text-[var(--color-app-bg)]' : 'text-[var(--color-app-text-dark)]'
          } border border-[var(--color-app-border)]`}
          style={{
            backgroundColor: isActive ? 'var(--color-app-accent)' : 'rgba(17, 17, 17, 0.8)',
          }}
        >
          <Icon size={16} />
        </div>
        
        {/* Tooltip */}
        <span 
          className={`mt-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold whitespace-nowrap shadow-lg border transition-opacity duration-300 ${
            isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
          style={{
            backgroundColor: 'rgba(17, 17, 17, 0.9)',
            color: 'var(--color-app-text-dark)',
            borderColor: 'var(--color-app-border)',
            backdropFilter: 'blur(8px)'
          }}
        >
          {poi.title}
        </span>
      </div>
    </div>
  );
}
