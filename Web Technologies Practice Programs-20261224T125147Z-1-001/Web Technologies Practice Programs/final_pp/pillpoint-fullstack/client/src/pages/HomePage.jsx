import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Pill, FileUp, FlaskConical, MapPin, HeartPulse, Truck,
  Sparkles, Droplets, Wind, Baby, Apple, Sun, Smile, Activity,
  Cross, HeartHandshake, Gauge, Home as HomeIcon, Leaf,
  ShieldCheck, ShoppingBag, Headphones, Star, ChevronDown, ArrowRight,
  Clock
} from 'lucide-react';
import HeroIllustration from '../components/HeroIllustration';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeleton';
import { apiRequest } from '../services/api';

const ICON_MAP = {
  Pill, Sparkles, Droplets, Wind, Baby, Apple, Sun, Smile,
  Activity, Cross, HeartHandshake, Gauge, Home: HomeIcon, Leaf
};

const QUICK_SERVICES = [
  { title: 'Order Medicines', sub: 'Browse OTC & Rx care', icon: Pill, to: '/products?category=medicines', color: 'bg-teal-50 text-teal-700 border-teal-100' },
  { title: 'Upload Prescription', sub: 'Pharmacist review desk', icon: FileUp, to: '/prescriptions', color: 'bg-sky-50 text-sky-700 border-sky-100' },
  { title: 'Book Lab Tests', sub: 'Home sample pickup', icon: FlaskConical, to: '/lab-tests', color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
  { title: 'Find a Store', sub: 'Nearby PILLPOINT hubs', icon: MapPin, to: '/stores', color: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
  { title: 'Health & Wellness', sub: 'Vitamins & daily care', icon: HeartPulse, to: '/products?category=vitamins-supplements', color: 'bg-cyan-50 text-cyan-700 border-cyan-100' },
  { title: 'Track Order', sub: 'Live status timeline', icon: Truck, to: '/track-order', color: 'bg-amber-50 text-amber-700 border-amber-100' }
];

const HEALTH_NEEDS = [
  { name: 'Diabetes Care', desc: 'Monitors & sugar-free care', color: 'from-teal-50 to-cyan-50 border-teal-100' },
  { name: 'Heart Health', desc: 'BP monitors & Omega-3', color: 'from-rose-50 to-sky-50 border-rose-100' },
  { name: 'Digestive Health', desc: 'Antacids, ORS & fiber', color: 'from-emerald-50 to-teal-50 border-emerald-100' },
  { name: 'Cold & Immunity', desc: 'Vitamin C, zinc & balms', color: 'from-sky-50 to-indigo-50 border-sky-100' },
  { name: 'Pain Relief', desc: 'Topical sprays & heat pads', color: 'from-amber-50 to-orange-50 border-amber-100' },
  { name: 'Skin Care', desc: 'Cleansers & SPF protection', color: 'from-blue-50 to-teal-50 border-blue-100' },
  { name: 'Oral Care', desc: 'Toothpaste & mouthwash', color: 'from-cyan-50 to-sky-50 border-cyan-100' },
  { name: 'Respiratory Care', desc: 'Oximeters & nebulizers', color: 'from-teal-50 to-emerald-50 border-teal-100' },
  { name: 'Elderly Care', desc: 'Supports & senior nutrition', color: 'from-slate-50 to-teal-50 border-slate-200' },
  { name: "Women's Wellness", desc: 'Multivitamins & hygiene', color: 'from-pink-50 to-rose-50 border-pink-100' },
  { name: "Men's Wellness", desc: 'Nutrition & grooming', color: 'from-sky-50 to-slate-50 border-sky-100' }
];

const DEMO_REVIEWS = [
  { name: 'Rohan Kulkarni', city: 'Bengaluru', rating: 5, date: '04 Dec 2026', text: 'Ordering daily supplements and an Omron thermometer was super straightforward. Clear MRP and discount breakdown.' },
  { name: 'Ananya Iyer', city: 'Chennai', rating: 5, date: '29 Nov 2026', text: 'Uploaded my doctor prescription in seconds and received clear status updates once the pharmacist desk verified it.' },
  { name: 'Vikram Mehta', city: 'Mumbai', rating: 4, date: '21 Nov 2026', text: 'Booked a preventive blood panel for my parents with convenient morning time slots and transparent pricing.' }
];

const HOME_FAQS = [
  { q: 'How are prescription-required medicines handled on PILLPOINT?', a: 'Any product marked as Prescription Required (Rx) cannot be checked out without selecting a verified prescription uploaded to your account and reviewed by a qualified pharmacist.' },
  { q: 'Are there delivery charges on orders?', a: 'Standard delivery is free on orders of ₹499 or above (₹49 below ₹499). Express delivery options are also selectable during checkout.' },
  { q: 'Can I book diagnostic lab tests online?', a: 'Yes! Visit the Lab Tests page to choose a preventive panel, select your preferred date and slot, and receive a confirmation code. Note: this is a demo booking workflow.' },
  { q: 'Does PILLPOINT offer medical diagnosis or treatment advice?', a: 'No. PILLPOINT is an e-commerce and educational healthcare platform. Always consult a qualified doctor or licensed pharmacist for medical advice.' }
];

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [offerProducts, setOfferProducts] = useState([]);
  const [wellnessProducts, setWellnessProducts] = useState([]);
  const [labTests, setLabTests] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    Promise.all([
      apiRequest('/products/categories'),
      apiRequest('/products?featured=true&limit=8'),
      apiRequest('/products?offersOnly=true&limit=4&sort=discount'),
      apiRequest('/products?productType=Wellness&limit=4'),
      apiRequest('/lab/tests'),
      apiRequest('/articles')
    ])
      .then(([catRes, popRes, offRes, wellRes, labRes, artRes]) => {
        setCategories(catRes.categories || []);
        setPopularProducts(popRes.products || []);
        setOfferProducts(offRes.products || []);
        setWellnessProducts(wellRes.products || []);
        setLabTests((labRes.tests || []).slice(0, 4));
        setArticles((artRes.articles || []).slice(0, 3));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-14">
      {/* 2. Hero Banner */}
      <section className="bg-gradient-to-br from-teal-50/80 via-white to-sky-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-100/80 text-teal-800 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              PILLPOINT • Your Health, Just a Click Away.
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Healthcare Made Simple.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Order everyday healthcare essentials from the comfort of your home. Discover quality-checked wellness products, pharmacist-verified prescription support, and convenient lab bookings.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products?category=medicines"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 text-white font-bold text-sm shadow-sm hover:bg-teal-700 transition-colors"
              >
                Shop Medicines <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products?category=wellness-products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-800 font-bold text-sm border border-slate-200 hover:border-teal-400 hover:bg-teal-50/40 transition-colors"
              >
                Explore Wellness
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-teal-600" /> Pharmacist-Verified Rx</span>
              <span className="inline-flex items-center gap-1.5"><Truck className="w-4 h-4 text-teal-600" /> Free Delivery ₹499+</span>
              <span className="inline-flex items-center gap-1.5"><FlaskConical className="w-4 h-4 text-teal-600" /> Home Lab Collection</span>
            </div>
          </div>
          <div>
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* 3. Quick Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {QUICK_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className={`p-4 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all flex flex-col gap-2.5 group`}
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-sm text-slate-900 group-hover:text-teal-700 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.sub}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-slate-900">Shop by Category</h2>
            <p className="text-sm text-slate-500 mt-1">Browse curated healthcare &amp; daily wellness departments.</p>
          </div>
          <Link to="/products" className="text-xs font-bold text-teal-700 hover:underline inline-flex items-center gap-1">
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
          {categories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Pill;
            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="bg-white rounded-2xl border border-slate-200/80 p-3.5 text-center hover:border-teal-300 hover:shadow-sm transition-all flex flex-col items-center gap-2 group"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-50 to-sky-50 text-teal-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800 leading-tight">{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Special Offers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-teal-900 to-sky-900 text-white p-6 sm:p-8 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-teal-400/20 text-teal-200 text-xs font-bold">
              PILLPOINT DEALS &amp; SAVINGS
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">Today’s Special Healthcare Offers</h2>
            <p className="text-sm text-slate-200">
              Save up to 35% on BP monitors, glucometers, daily vitamins, and dermatology favorites.
            </p>
          </div>
          <Link
            to="/offers"
            className="px-5 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-teal-50 transition-colors shrink-0"
          >
            Explore All Offers
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : offerProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* 6. Popular Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-slate-900">Popular Healthcare Essentials</h2>
            <p className="text-sm text-slate-500 mt-1">Top-rated everyday products trusted by families across India.</p>
          </div>
          <Link to="/products" className="text-xs font-bold text-teal-700 hover:underline inline-flex items-center gap-1">
            Browse Catalog <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : popularProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* 7. Shop by Health Need */}
      <section id="health-needs" className="max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="mb-6">
          <h2 className="font-heading text-2xl font-extrabold text-slate-900">Shop by Health Need</h2>
          <p className="text-sm text-slate-500 mt-1">
            Organized for convenient browsing. Consult a qualified doctor for personalized medical advice.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {HEALTH_NEEDS.map((need) => (
            <Link
              key={need.name}
              to={`/products?condition=${encodeURIComponent(need.name)}`}
              className={`p-4 rounded-2xl border bg-gradient-to-br ${need.color} hover:shadow-sm transition-all flex items-center justify-between gap-2 group`}
            >
              <div>
                <h3 className="font-heading font-bold text-sm text-slate-900 group-hover:text-teal-700">{need.name}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{need.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Health & Wellness Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-slate-900">Health &amp; Wellness Picks</h2>
            <p className="text-sm text-slate-500 mt-1">Vitamins, nutrition mixes, and holistic daily care.</p>
          </div>
          <Link to="/products?productType=Wellness" className="text-xs font-bold text-teal-700 hover:underline inline-flex items-center gap-1">
            All Wellness <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {wellnessProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 9. Lab Tests */}
      <section className="bg-sky-50/70 border-y border-sky-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">Diagnostics (Demo)</span>
              <h2 className="font-heading text-2xl font-extrabold text-slate-900 mt-1">Popular Lab Tests &amp; Health Packages</h2>
              <p className="text-sm text-slate-600 mt-1">Book preventive blood panels with convenient morning home-collection slots.</p>
            </div>
            <Link to="/lab-tests" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700">
              View All Lab Tests <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {labTests.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl border border-sky-100 p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-bold">
                    {t.category}
                  </span>
                  <h3 className="font-heading font-bold text-slate-900 text-sm mt-2.5">{t.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{t.short_description}</p>
                  <p className="text-xs font-semibold text-teal-700 mt-2.5">
                    Includes {t.parameters_count} parameters • Report in {t.report_time}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-base font-extrabold text-slate-900">₹{t.price}</span>
                    <span className="text-xs text-slate-400 line-through ml-1.5">₹{t.mrp}</span>
                  </div>
                  <Link
                    to={`/lab-tests?book=${t.id}`}
                    className="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Health Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-slate-900">PILLPOINT Health Guide</h2>
            <p className="text-sm text-slate-500 mt-1">Evidence-based educational articles on wellness, nutrition, and medicine safety.</p>
          </div>
          <Link to="/articles" className="text-xs font-bold text-teal-700 hover:underline inline-flex items-center gap-1">
            Read All Articles <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {articles.map((art) => (
            <Link
              key={art.id}
              to={`/articles/${art.slug}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-all flex flex-col group"
            >
              <img src={art.image_url} alt={art.title} className="w-full h-40 object-cover bg-slate-100" />
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-[11px] font-semibold text-teal-700 mb-2">
                  <span>{art.category}</span>
                  <span className="text-slate-400 inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {art.read_time}</span>
                </div>
                <h3 className="font-heading font-bold text-slate-900 text-base leading-snug group-hover:text-teal-700">
                  {art.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2 flex-1">{art.summary}</p>
                <span className="text-xs font-bold text-teal-700 mt-3 inline-flex items-center gap-1">
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Why Choose PILLPOINT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="font-heading text-2xl font-extrabold text-slate-900 text-center mb-8">Why Choose PILLPOINT</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { title: 'Trusted Products', desc: 'Authentic healthcare items sourced from verified manufacturers with clear batch details.', icon: ShieldCheck },
            { title: 'Easy Online Ordering', desc: 'Clean search, category filters, and pharmacist verification for Rx items.', icon: ShoppingBag },
            { title: 'Convenient Delivery', desc: 'Flexible standard and express doorstep delivery across major Indian cities.', icon: Truck },
            { title: 'Customer Support', desc: 'Dedicated help desk and support tickets for order, delivery, and lab queries.', icon: Headphones }
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-slate-900 text-base">✓ {f.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 12. Customer Reviews (Demo Testimonials) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-slate-900">Customer Reviews</h2>
            <p className="text-xs text-slate-500 mt-1">Sample demo testimonials showcasing customer feedback layout.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">Demo Testimonials</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DEMO_REVIEWS.map((r) => (
            <div key={r.name} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-[11px] text-slate-400">{r.date}</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">“{r.text}”</p>
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-900">{r.name}</p>
                <p className="text-[11px] text-slate-500">{r.city}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <h2 className="font-heading text-2xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-500 mt-1">Quick answers on prescriptions, delivery, and lab bookings.</p>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="font-heading font-bold text-sm text-slate-900">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
