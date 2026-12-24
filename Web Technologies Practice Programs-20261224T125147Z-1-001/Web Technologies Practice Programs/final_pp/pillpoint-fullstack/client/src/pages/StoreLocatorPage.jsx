import { useEffect, useState } from 'react';
import { MapPin, Clock, Phone, Search, Navigation, X } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { apiRequest } from '../services/api';

export default function StoreLocatorPage() {
  const [stores, setStores] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [mapStore, setMapStore] = useState(null);

  const loadStores = (q = '') => {
    setLoading(true);
    apiRequest(`/stores${q ? `?q=${encodeURIComponent(q)}` : ''}`)
      .then((d) => setStores(d.stores || []))
      .catch(() => setStores([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStores();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadStores(query.trim());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-7">
      <Breadcrumbs items={[{ label: 'Find a PILLPOINT Store' }]} />

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">Find a PILLPOINT Store</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Search fictional demo PILLPOINT pharmacy hubs by city or 6-digit pincode (e.g. Bengaluru, Mumbai, 560038).
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">Demo Store Network</span>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2.5 max-w-xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city, area, or pincode..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-teal-500"
            />
          </div>
          <button type="submit" className="px-6 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 cursor-pointer">
            Search Stores
          </button>
        </form>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-52 rounded-2xl" />)}
        </div>
      ) : stores.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <p className="font-bold text-slate-800">No demo stores matched “{query}”.</p>
          <button onClick={() => { setQuery(''); loadStores(''); }} className="text-xs font-bold text-teal-700 hover:underline cursor-pointer">
            Show all stores
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stores.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold">{s.city} • {s.pincode}</span>
                </div>
                <h2 className="font-heading font-bold text-base text-slate-900">{s.name}</h2>
                <p className="text-xs text-slate-600 flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{s.address}</span>
                </p>
                <p className="text-xs text-slate-600 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{s.opening_hours}</span>
                </p>
                <p className="text-xs text-slate-600 flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{s.phone}</span>
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {s.services.map((srv) => (
                    <span key={srv} className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-medium">
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMapStore(s)}
                className="w-full py-2.5 rounded-xl border border-teal-200 bg-teal-50/50 text-teal-700 text-xs font-bold hover:bg-teal-600 hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" /> View on Map
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Map Modal */}
      {mapStore && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-heading font-bold text-lg text-slate-900">{mapStore.name}</h3>
                <p className="text-xs text-slate-500">{mapStore.address}</p>
              </div>
              <button onClick={() => setMapStore(null)} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-teal-50 to-sky-100 border border-teal-200 p-6 text-center space-y-2">
              <MapPin className="w-10 h-10 text-teal-600 mx-auto" />
              <p className="text-sm font-bold text-slate-900">{mapStore.city} ({mapStore.pincode})</p>
              <p className="text-xs text-slate-600">Demo Coordinates: {mapStore.lat}, {mapStore.lng}</p>
              <a
                href={`https://www.openstreetmap.org/?mlat=${mapStore.lat}&mlon=${mapStore.lng}#map=15/${mapStore.lat}/${mapStore.lng}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700"
              >
                Open Coordinates in OpenStreetMap ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
