import { Map, Home, Tent } from 'lucide-react';

export function FilterPills() {
  const filters = [
    { label: 'Wisata', icon: Map, active: true },
    { label: 'Vila', icon: Home, active: false },
    { label: 'Homestay', icon: Tent, active: false },
  ];

  return (
    <div className="flex gap-2 mt-2 mb-6 justify-center">
      {filters.map((filter) => {
        const Icon = filter.icon;
        return (
          <button
            key={filter.label}
            className="px-6 py-2.5 rounded-full text-[11px] flex items-center gap-2 border transition-colors font-semibold uppercase tracking-[0.2em] shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: filter.active ? 'var(--color-app-text-dark)' : 'rgba(17, 17, 17, 0.6)',
              color: filter.active ? 'var(--color-app-bg)' : 'var(--color-app-text-dark)',
              borderColor: filter.active ? 'var(--color-app-text-dark)' : 'var(--color-app-border)',
            }}
          >
            <Icon size={12} />
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
