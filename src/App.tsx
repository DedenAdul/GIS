import { useState } from 'react';
import { PhysicsBackground } from './components/PhysicsBackground';
import { TopNav } from './components/TopNav';
import { MapPin } from './components/MapPin';
import { MetricsWidget } from './components/MetricsWidget';
import { POICarousel } from './components/POICarousel';
import { FilterPills } from './components/FilterPills';
import { poiData } from './data';

export default function App() {
  const [activePOIId, setActivePOIId] = useState<string | null>(poiData[0].id);
  const activePOI = poiData.find(p => p.id === activePOIId) || null;

  return (
    <div 
      className="h-screen w-screen overflow-hidden relative font-sans"
      style={{ backgroundColor: 'var(--color-app-bg)' }}
    >
      {/* 3D Map Background with mix-blend-mode to inherit the theme colors while showing the map */}
      <div className="absolute inset-0 w-full h-full z-0 opacity-40">
        <img 
          src="https://lh3.googleusercontent.com/aida/AP1WRLuSzGn0LAFI9BkLjTIgMYJEdaFKBGv9_jDto5FWxQuObouTXXu6aDYy6ZqVstpZFwqmVlCsmVzRGeGN-RycUGfnvPFrfg4wPDh2faYmHjm2VhlvsEIUuUA9EygsruyPZUASke_mPkFjC1taSHjgGruXp0FqjIdteKXZyh0BcL5_4Ve1TD8cRU2EeRE3b_lAKK9geea4bfPwA6Kcud7xHwq8WpXex8DwzLbGB7aKmWAsQUu1NOiXWs0cZxo" 
          alt="Desa Sugihmukti 3D Map" 
          className="w-full h-full object-cover grayscale mix-blend-multiply"
        />
        <div 
          className="absolute inset-0 bg-gradient-to-t"
          style={{
            backgroundImage: 'linear-gradient(to top, rgba(10, 10, 10, 1), transparent)'
          }}
        />
      </div>

      <PhysicsBackground />

      {/* Map Pins */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {poiData.map((poi, index) => (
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

      <TopNav />
      <MetricsWidget activePOI={activePOI} />

      {/* Bottom Controls */}
      <div className="fixed bottom-0 left-0 right-0 z-30 px-4 pb-2">
        <POICarousel 
          pois={poiData}
          activeId={activePOIId}
          onSelect={setActivePOIId}
        />
        <FilterPills />
      </div>
    </div>
  );
}
