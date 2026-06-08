import { useEffect, useRef } from 'react';

// Supplier locations (green) - South Africa & China
const SUPPLIERS = [
  { name: 'Johannesburg, SA', lat: -26.2041, lng: 28.0473, detail: 'HQ & Main Operations' },
  { name: 'Cape Town, SA', lat: -33.9249, lng: 18.4241, detail: 'Supplier Network' },
  { name: 'Durban, SA', lat: -29.8587, lng: 31.0218, detail: 'Port & Logistics' },
  { name: 'Guangzhou, China', lat: 23.1291, lng: 113.2644, detail: 'Manufacturing Hub' },
  { name: 'Yiwu, China', lat: 29.3066, lng: 120.0750, detail: 'Wholesale Market' },
  { name: 'Shenzhen, China', lat: 22.5431, lng: 114.0579, detail: 'Electronics Sourcing' },
  { name: 'Shanghai, China', lat: 31.2304, lng: 121.4737, detail: 'Freight & Exports' },
];

// Customer locations (blue) - DRC
const CUSTOMERS = [
  { name: 'Kinshasa', lat: -4.3276, lng: 15.3136, detail: 'Capital — Primary Market' },
  { name: 'Lubumbashi', lat: -11.6653, lng: 27.4700, detail: 'Mining Hub' },
  { name: 'Kolwezi', lat: -10.7167, lng: 25.4667, detail: 'Industrial Zone' },
  { name: 'Fungurume', lat: -10.6167, lng: 26.2833, detail: 'Mining Client' },
  { name: 'Likasi', lat: -10.9869, lng: 26.7340, detail: 'Customer Zone' },
  { name: 'Goma', lat: -1.6796, lng: 29.2228, detail: 'Eastern DRC' },
  { name: 'Bukavu', lat: -2.4980, lng: 28.8597, detail: 'South Kivu' },
];

export default function ZoneMap() {
  const mapRef = useRef(null);
  const instanceRef = useRef(null);

  useEffect(() => {
    // Dynamically import leaflet to avoid SSR issues
    import('leaflet').then(L => {
      if (instanceRef.current) return;

      // Fix leaflet default icon
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(mapRef.current, {
        center: [5, 30],
        zoom: 3,
        scrollWheelZoom: false,
        zoomControl: true,
      });

      instanceRef.current = map;

      // Dark-friendly tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap contributors © CARTO',
        maxZoom: 18,
      }).addTo(map);

      // Green supplier icon
      const greenIcon = (label) => L.divIcon({
        className: '',
        html: `<div style="
          background: #16a34a;
          color: white;
          border: 2.5px solid #bbf7d0;
          border-radius: 50%;
          width: 14px; height: 14px;
          box-shadow: 0 0 0 4px rgba(22,163,74,0.25);
        " title="${label}"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      // Blue customer icon
      const blueIcon = (label) => L.divIcon({
        className: '',
        html: `<div style="
          background: #2563eb;
          color: white;
          border: 2.5px solid #bfdbfe;
          border-radius: 50%;
          width: 14px; height: 14px;
          box-shadow: 0 0 0 4px rgba(37,99,235,0.25);
        " title="${label}"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      // Add supplier markers
      SUPPLIERS.forEach(({ name, lat, lng, detail }) => {
        L.marker([lat, lng], { icon: greenIcon(name) })
          .addTo(map)
          .bindPopup(`
            <div style="font-family:Inter,sans-serif;min-width:140px">
              <div style="font-weight:700;color:#111;margin-bottom:2px">${name}</div>
              <div style="color:#16a34a;font-size:11px;font-weight:600">🟢 Supplier Zone</div>
              <div style="color:#555;font-size:11px;margin-top:3px">${detail}</div>
            </div>
          `);
      });

      // Add customer markers
      CUSTOMERS.forEach(({ name, lat, lng, detail }) => {
        L.marker([lat, lng], { icon: blueIcon(name) })
          .addTo(map)
          .bindPopup(`
            <div style="font-family:Inter,sans-serif;min-width:140px">
              <div style="font-weight:700;color:#111;margin-bottom:2px">${name}</div>
              <div style="color:#2563eb;font-size:11px;font-weight:600">🔵 Customer Zone</div>
              <div style="color:#555;font-size:11px;margin-top:3px">${detail}</div>
            </div>
          `);
      });

      // Draw route lines from Johannesburg to DRC cities
      const jhb = [-26.2041, 28.0473];
      CUSTOMERS.forEach(({ lat, lng }) => {
        L.polyline([jhb, [lat, lng]], {
          color: '#16a34a',
          weight: 1,
          opacity: 0.2,
          dashArray: '4 6',
        }).addTo(map);
      });
    });

    return () => {
      if (instanceRef.current) {
        instanceRef.current.remove();
        instanceRef.current = null;
      }
    };
  }, []);

  return (
    <section className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-green-400 font-bold text-sm tracking-widest uppercase">Zone of Influence</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-3">
            Our Global <span className="text-green-400">Reach</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            From our supplier networks in South Africa & China to customers across the DRC — we connect the dots.
          </p>
          {/* Legend */}
          <div className="flex justify-center gap-6 mt-5">
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-3 h-3 rounded-full bg-green-500 ring-2 ring-green-300/30" />
              Supplier Zones (SA & China)
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-3 h-3 rounded-full bg-blue-500 ring-2 ring-blue-300/30" />
              Customer Zones (DRC)
            </div>
          </div>
        </div>

        <div
          ref={mapRef}
          className="w-full rounded-2xl overflow-hidden border border-gray-700"
          style={{ height: '480px' }}
        />

        {/* Location tags */}
        <div className="grid sm:grid-cols-2 gap-6 mt-6">
          <div>
            <div className="text-xs font-bold text-green-400 uppercase tracking-widest mb-3">🟢 Supplier Zones</div>
            <div className="flex flex-wrap gap-2">
              {SUPPLIERS.map(s => (
                <span key={s.name} className="text-xs bg-green-900/30 border border-green-700/40 text-green-300 px-2.5 py-1 rounded-full">{s.name}</span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">🔵 Customer Zones</div>
            <div className="flex flex-wrap gap-2">
              {CUSTOMERS.map(c => (
                <span key={c.name} className="text-xs bg-blue-900/30 border border-blue-700/40 text-blue-300 px-2.5 py-1 rounded-full">{c.name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
