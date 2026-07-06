import { Search, Menu } from 'lucide-react';

export function TopNav() {
  return (
    <nav 
      className="fixed top-0 left-0 right-0 h-20 border-b border-[var(--color-app-border)] z-40 flex justify-between items-center px-12 backdrop-blur-xl"
      style={{
        backgroundColor: 'rgba(10, 10, 10, 0.7)',
      }}
    >
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'var(--color-app-accent)' }}></div>
        <span 
          className="font-bold text-lg tracking-tighter uppercase"
          style={{ color: 'var(--color-app-text-dark)' }}
        >
          Sugihmukti 3D
        </span>
      </div>
      <div className="flex items-center gap-8">
        <button 
          className="uppercase tracking-[0.2em] text-[11px] font-semibold transition-opacity opacity-60 hover:opacity-100 flex items-center gap-2"
          style={{
            color: 'var(--color-app-text-dark)',
          }}
        >
          <Search size={14} /> Search
        </button>
        <button 
          className="uppercase tracking-[0.2em] text-[11px] font-semibold transition-opacity opacity-60 hover:opacity-100 flex items-center gap-2"
          style={{
            color: 'var(--color-app-text-dark)',
          }}
        >
          <Menu size={14} /> Menu
        </button>
      </div>
    </nav>
  );
}
