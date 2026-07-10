import { useState, useMemo } from 'react';
import { MapPin } from './components/MapPin';
import { InfoPanel } from './components/InfoPanel';
import { POICarousel } from './components/POICarousel';
import { FilterPills } from './components/FilterPills';
import { TopNav } from './components/TopNav';
import { poiData } from './data';

export default function App() {
  const [activePOIId, setActivePOIId] = useState<string | null>(null);
  
  const [activeFilter, setActiveFilter] = useState<string>('wisata');

  const filteredPOIs = useMemo(() => {
    return poiData.filter(poi => poi.type === activeFilter);
  }, [activeFilter]);

  const activePOI = poiData.find(p => p.id === activePOIId) || null;

  const handleFilterChange = (newFilter: string) => {
    setActiveFilter(newFilter);
    setActivePOIId(null); // Tutup info panel kalau lagi buka
  };

  return (
    <div className="h-dvh w-screen overflow-hidden relative font-sans bg-[#0a0a0a]">
      
      {/* BACKGROUND PETA */}
      <div className="absolute inset-0 w-full h-full z-0" onClick={() => setActivePOIId(null)}>
        <img 
          src="https://images.unsplash.com/photo-1504681869696-d977211a5f4c?q=80&w=1920&auto=format&fit=crop" 
          alt="Peta Desa Sugihmukti" 
          
          className="w-full h-full object-cover grayscale opacity-40 mix-blend-lighten"
        />
        
        {/* Tambahan gradient halus supaya tulisan di bawah tetap terbaca jelas */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
      </div>

      <TopNav />

      {/* 3. RENDER MARKER PETA (Pakai data yang sudah disaring: filteredPOIs) */}
      {/* PENTING: area pin dibatasi top (navbar) & bottom (carousel+filter) supaya di HP */}
      {/* label pin tidak ketiban/nembus ke panel bawah seperti di screenshot */}
      <div className="absolute inset-x-0 top-16 md:top-20 bottom-[180px] md:bottom-0 z-10 pointer-events-none">
        {filteredPOIs.map((poi, index) => (
          <div key={poi.id} className="pointer-events-auto">
            <MapPin 
              poi={poi}
              isActive={activePOIId === poi.id}
              onClick={() => setActivePOIId(poi.id)}
              index={index}
            />
          </div>
        ))}
      </div>

      {/* PANEL INFORMASI */}
      <InfoPanel poi={activePOI} onClose={() => setActivePOIId(null)} />

      {/* 4. MENU BAWAH & TOMBOL FILTER */}
{!activePOI && (
  <div className="fixed bottom-6 left-0 right-0 z-30 px-3 md:px-4 pb-2 transition-all">
    
    {/* Mengurangi margin-top dari mt-8 menjadi mt-4 agar lebih rapat */}
    <FilterPills 
      activeFilter={activeFilter} 
      onChange={handleFilterChange} 
    />

    <div className="mt-4">
      <POICarousel pois={filteredPOIs} activeId={activePOIId} onSelect={setActivePOIId} />
    </div>
    
  </div>
)}
      
    </div>
  );
}