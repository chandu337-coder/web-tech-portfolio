import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Tag, Flame, Sparkles, ShoppingCart } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { ProductCardSkeleton } from '../components/Skeleton';
import { useCart } from '../context/CartContext';
import { apiRequest } from '../services/api';

const TABS = [
  { id: 'all', label: "Today's Deals" },
  { id: 'bestsellers', label: 'Best Sellers' },
  { id: 'discounted', label: 'Discounted Products' },
  { id: 'combo', label: 'Combo Offers' },
  { id: 'wellness', label: 'Wellness Offers' },
  { id: 'limited', label: 'Limited-Time Offers' }
];

export default function OffersPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    setLoading(true);
    apiRequest('/products?offersOnly=true&limit=40&sort=discount')
      .then((d) => setProducts(d.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) => {
    if (activeTab === 'bestsellers') return p.review_count >= 250;
    if (activeTab === 'discounted') return p.discount_percent >= 15;
    if (activeTab === 'combo') return (p.offer_label || '').toLowerCase().includes('combo') || p.name.toLowerCase().includes('pack');
    if (activeTab === 'wellness') return p.product_type === 'Wellness' || p.product_type === 'Personal Care';
    if (activeTab === 'limited') return p.discount_percent >= 20;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Offers & Deals' }]} />

      {/* Promotional Banners */}
      <div className="grid md:grid-cols-2 gap-5">
        <div className="rounded-3xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white p-7 space-y-3 shadow-sm">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <Flame className="w-3.5 h-3.5" /> LIMITED-TIME HEALTH DEALS
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">Save up to 35% on Home Health Devices</h1>
          <p className="text-sm text-teal-50">
            Upgrade your family care kit with validated BP monitors, oximeters, and glucometer kits.
          </p>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-sky-700 to-indigo-700 text-white p-7 space-y-3 shadow-sm">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" /> PILLPOINT WELLNESS SAVINGS
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">Free Delivery on Orders ₹499+</h2>
          <p className="text-sm text-sky-100">
            Combine everyday vitamins, skin care, and personal hygiene essentials with zero shipping fees.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              activeTab === t.id
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Offer Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          No offers match this filter right now. Try selecting “Today&apos;s Deals”.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-bold border border-rose-100">
                    <Tag className="w-3 h-3" /> {p.offer_label || `${p.discount_percent}% OFF`}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700">{p.discount_percent}% OFF</span>
                </div>
                <Link to={`/products/${p.slug}`} className="block bg-slate-50 rounded-xl p-2 mb-3">
                  <img src={p.image_url} alt={p.name} className="w-full h-36 object-contain" />
                </Link>
                <p className="text-[11px] font-semibold text-teal-700">{p.brand}</p>
                <Link to={`/products/${p.slug}`} className="font-heading font-bold text-sm text-slate-900 hover:text-teal-700 line-clamp-2">
                  {p.name}
                </Link>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <span className="text-lg font-extrabold text-slate-900">₹{p.selling_price}</span>
                  <span className="text-xs text-slate-400 line-through ml-1.5">₹{p.mrp}</span>
                </div>
                <button
                  type="button"
                  disabled={p.stock <= 0}
                  onClick={() => addToCart(p, 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 disabled:bg-slate-200 cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
