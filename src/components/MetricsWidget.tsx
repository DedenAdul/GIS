import { POI } from '../types';

interface MetricsWidgetProps {
  activePOI: POI | null;
}

export function MetricsWidget({ activePOI }: MetricsWidgetProps) {
  if (!activePOI) return null;

  return (
    <div className="fixed top-28 right-12 z-30 flex flex-col gap-4">
      <div 
        className="p-5 w-32 border backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(17, 17, 17, 0.8)',
          borderColor: 'var(--color-app-border)',
        }}
      >
        <span className="block text-[9px] uppercase tracking-[0.2em] mb-1 font-semibold" style={{ color: 'var(--color-app-text)' }}>
          Jarak
        </span>
        <span className="block font-mono text-xl text-[var(--color-app-text-dark)]">
          {activePOI.distance}
        </span>
      </div>
      
      <div 
        className="p-5 w-32 border backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(17, 17, 17, 0.8)',
          borderColor: 'var(--color-app-border)',
        }}
      >
        <span className="block text-[9px] uppercase tracking-[0.2em] mb-1 font-semibold" style={{ color: 'var(--color-app-text)' }}>
          Waktu Est.
        </span>
        <span className="block font-mono text-xl text-[var(--color-app-text-dark)]">
          {activePOI.time}
        </span>
      </div>
      
      <button 
        className="w-32 py-3 text-[11px] uppercase tracking-[0.2em] font-bold transition-colors border hover:bg-[var(--color-app-text-dark)] hover:text-[var(--color-app-bg)] shadow-lg"
        style={{
          backgroundColor: 'transparent',
          color: 'var(--color-app-text-dark)',
          borderColor: 'var(--color-app-text-dark)'
        }}
      >
        Rencanakan
      </button>
    </div>
  );
}
