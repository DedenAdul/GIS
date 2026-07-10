import { Search, Menu } from 'lucide-react';

export function TopNav() {
  return (
    <nav 
      className="fixed top-0 left-0 right-0 h-16 md:h-20 border-b border-[var(--color-app-border)] z-40 flex justify-between items-center px-4 md:px-12 backdrop-blur-xl"
      style={{
        backgroundColor: 'rgba(10, 10, 10, 0.7)',
      }}
    >
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-3.5 h-3.5 md:w-4 md:h-4 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--color-app-accent)' }}></div>
        <span 
          className="font-bold text-sm md:text-lg tracking-tighter uppercase truncate"
          style={{ color: 'var(--color-app-text-dark)' }}
        >
          Sugihmukti 3D
        </span>
      </div>
      <div className="flex items-center gap-3 md:gap-8 flex-shrink-0">
        <button 
          className="uppercase tracking-[0.2em] text-[11px] font-semibold transition-opacity opacity-60 hover:opacity-100 flex items-center gap-2"
          style={{
            color: 'var(--color-app-text-dark)',
          }}
        >
          <Search size={16} />
          <span className="hidden sm:inline">Search</span>
        </button>
        <button 
          className="uppercase tracking-[0.2em] text-[11px] font-semibold transition-opacity opacity-60 hover:opacity-100 flex items-center gap-2"
          style={{
            color: 'var(--color-app-text-dark)',
          }}
        >
          <Menu size={16} />
          <span className="hidden sm:inline">Menu</span>
        </button>
      </div>
    </nav>
  );
}