import { POI } from '../types';

interface POICarouselProps {
  pois: POI[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

export function POICarousel({ pois, activeId, onSelect }: POICarouselProps) {
  return (
    <div className="flex gap-2 md:gap-3 overflow-x-auto hide-scrollbar pb-3 md:pb-4 pt-3 md:pt-4 px-1 snap-x snap-mandatory">
      {pois.map((poi) => {
        const isActive = poi.id === activeId;
        const Icon = poi.icon;

        return (
          <div
            key={poi.id}
            onClick={() => onSelect(poi.id)}
            className={`min-w-[170px] md:min-w-[240px] snap-start border p-4 md:p-6 flex flex-col gap-3 md:gap-4 relative overflow-hidden cursor-pointer transition-all duration-300 backdrop-blur-md shadow-lg ${
              isActive ? 'opacity-100 scale-100' : 'opacity-60 hover:opacity-100 scale-100'
            }`}
            style={{
              backgroundColor: 'rgba(17, 17, 17, 0.85)',
              borderColor: isActive ? 'var(--color-app-accent)' : 'var(--color-app-border)',
            }}
          >
            {isActive && (
              <div 
                className="absolute -right-12 -top-12 w-32 h-32 rounded-full blur-[40px] opacity-20 pointer-events-none"
                style={{ backgroundColor: 'var(--color-app-accent)' }}
              />
            )}
            
            <div className="flex items-start justify-between relative z-10 w-full">
              <div 
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border transition-colors flex-shrink-0"
                style={{
                  backgroundColor: 'rgba(10, 10, 10, 0.5)',
                  color: isActive ? 'var(--color-app-accent)' : 'var(--color-app-text-dark)',
                  borderColor: isActive ? 'var(--color-app-accent)' : 'var(--color-app-border)',
                }}
              >
                <Icon size={20} strokeWidth={1.5} />
              </div>
              <div className="text-right flex-1 ml-3 md:ml-4 flex flex-col items-end min-w-0">
                <p className="text-[8px] md:text-[9px] uppercase tracking-[0.15em] md:tracking-[0.2em] font-semibold mb-1 truncate w-full" style={{ color: 'var(--color-app-text)' }}>
                  {poi.category}
                </p>
                <h3 className="text-[12px] md:text-[13px] font-bold uppercase tracking-wider leading-tight" style={{ color: 'var(--color-app-text-dark)' }}>
                  {poi.title}
                </h3>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}