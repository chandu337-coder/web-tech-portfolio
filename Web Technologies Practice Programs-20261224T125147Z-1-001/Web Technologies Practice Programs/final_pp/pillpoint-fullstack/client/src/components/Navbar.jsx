import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search, MapPin, User, Heart, ShoppingCart, Bell, Menu, X,
  LogOut, ShieldCheck, Package, FileUp, ChevronDown
} from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { apiRequest } from '../services/api';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Medicines', to: '/products?category=medicines' },
  { label: 'Health & Wellness', to: '/products?category=wellness-products' },
  { label: 'Lab Tests', to: '/lab-tests' },
  { label: 'Health Conditions', to: '/#health-needs' },
  { label: 'Offers', to: '/offers' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' }
];

const DEMO_CITIES = [
  'Bengaluru 560038',
  'Mumbai 400050',
  'New Delhi 110049',
  'Hyderabad 500033',
  'Chennai 600020',
  'Pune 411038'
];

export default function Navbar() {
  const { user, logout, locationCity, updateLocation } = useAuth();
  const { summary, wishlist } = useCart();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const [customCity, setCustomCity] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [accountOpen, setAccountOpen] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);
  const accountRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (accountRef.current && !accountRef.current.contains(e.target)) setAccountOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    apiRequest('/account/notifications')
      .then((d) => {
        setNotifications(d.notifications || []);
        setUnreadCount(d.unreadCount || 0);
      })
      .catch(() => {});
  }, [user]);

  useEffect(() => {
    const q = searchTerm.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => {
      apiRequest(`/products/search/suggestions?q=${encodeURIComponent(q)}`)
        .then((d) => setSuggestions(d.suggestions || []))
        .catch(() => setSuggestions([]));
    }, 220);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    setMobileOpen(false);
    const q = searchTerm.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
  };

  const handleMarkRead = async (n) => {
    if (!n.is_read) {
      try {
        await apiRequest(`/account/notifications/${n.id}/read`, { method: 'PATCH' });
        setNotifications((prev) => prev.map((x) => (x.id === n.id ? { ...x, is_read: true } : x)));
        setUnreadCount((c) => Math.max(0, c - 1));
      } catch {}
    }
    setNotifOpen(false);
    if (n.link) navigate(n.link);
  };

  const handleMarkAllRead = async () => {
    try {
      await apiRequest('/account/notifications/read-all', { method: 'PATCH' });
      setNotifications((prev) => prev.map((x) => ({ ...x, is_read: true })));
      setUnreadCount(0);
    } catch {}
  };

  const handleLogout = async () => {
    setAccountOpen(false);
    setMobileOpen(false);
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/90 shadow-xs">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <Logo />
            </Link>
          </div>

          {/* Center: Global Search Bar (Desktop/Tablet) */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-xl relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="Search medicines, health products, brands and more"
                className="w-full pl-10 pr-20 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Suggestions Dropdown */}
            {showSuggestions && searchTerm.trim().length >= 2 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden z-50">
                {suggestions.length === 0 ? (
                  <div className="px-4 py-4 text-sm text-slate-500 text-center">
                    No quick matches for “{searchTerm}”. Press Search to browse all products.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {suggestions.map((s) => (
                      <Link
                        key={s.id}
                        to={`/products/${s.slug}`}
                        onClick={() => setShowSuggestions(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-teal-50/60 transition-colors"
                      >
                        <img src={s.image_url} alt={s.name} className="w-10 h-10 rounded-lg object-contain bg-slate-50 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{s.name}</p>
                          <p className="text-xs text-slate-500">{s.brand} • {s.category_name}</p>
                        </div>
                        <span className="text-sm font-bold text-teal-700">₹{s.selling_price}</span>
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full py-2.5 text-xs font-bold text-teal-700 bg-teal-50/50 hover:bg-teal-50 text-center cursor-pointer"
                    >
                      View all results for “{searchTerm}” →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Location */}
            <div className="relative hidden xl:block">
              <button
                type="button"
                onClick={() => setLocOpen(!locOpen)}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-teal-600" />
                <span className="max-w-[115px] truncate">{locationCity}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {locOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-50">
                  <p className="text-xs font-bold text-slate-900 mb-2">Select Delivery City / Pincode</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {DEMO_CITIES.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => {
                          updateLocation(city);
                          setLocOpen(false);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${
                          locationCity === city
                            ? 'bg-teal-600 text-white border-teal-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="City or 6-digit pincode"
                      className="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-teal-500"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (customCity.trim()) {
                          updateLocation(customCity.trim());
                          setCustomCity('');
                          setLocOpen(false);
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      Set
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Notification Bell */}
            {user && (
              <div ref={notifRef} className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">Notifications</span>
                      {unreadCount > 0 && (
                        <button onClick={handleMarkAllRead} className="text-xs font-semibold text-teal-600 hover:underline cursor-pointer">
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {notifications.length === 0 ? (
                        <p className="p-4 text-xs text-slate-500 text-center">No notifications yet.</p>
                      ) : (
                        notifications.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => handleMarkRead(n)}
                            className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer ${
                              !n.is_read ? 'bg-teal-50/40' : ''
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-slate-900">{n.title}</span>
                              {!n.is_read && <span className="w-2 h-2 rounded-full bg-teal-600 shrink-0" />}
                            </div>
                            <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-1.5 sm:p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-teal-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-1.5 px-1.5 sm:px-2.5 py-1.5 sm:py-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-bold">Cart</span>
              <span className="min-w-[18px] sm:min-w-[20px] h-[18px] sm:h-5 px-1 sm:px-1.5 rounded-full bg-teal-600 text-white text-[10px] sm:text-[11px] font-bold flex items-center justify-center">
                {summary.itemCount || 0}
              </span>
            </Link>

            {/* Account / Login */}
            {user ? (
              <div ref={accountRef} className="relative">
                <button
                  type="button"
                  onClick={() => setAccountOpen(!accountOpen)}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4 text-teal-700" />
                  <span className="hidden sm:inline max-w-[110px] truncate">
                    {user.name.startsWith('Dr. ') ? user.name.split(' ').slice(0, 2).join(' ') : user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:block" />
                </button>

                {accountOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    </div>
                    <Link to="/account" onClick={() => setAccountOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                      <User className="w-4 h-4 text-teal-600" /> My Account
                    </Link>
                    <Link to="/track-order" onClick={() => setAccountOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                      <Package className="w-4 h-4 text-teal-600" /> Track Orders
                    </Link>
                    <Link to="/prescriptions" onClick={() => setAccountOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                      <FileUp className="w-4 h-4 text-teal-600" /> My Prescriptions
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" onClick={() => setAccountOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-sky-700 bg-sky-50/70 hover:bg-sky-50">
                        <ShieldCheck className="w-4 h-4" /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 border-t border-slate-100 mt-1 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Search Row */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search medicines, health products, brands and more"
              className="w-full pl-9 pr-16 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-teal-600 text-white text-xs font-semibold"
            >
              Go
            </button>
          </form>
        </div>

        {/* Desktop Secondary Nav Strip */}
        <nav className="hidden lg:flex items-center justify-between border-t border-slate-100 py-2 text-xs font-semibold text-slate-600">
          <div className="flex items-center gap-5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `hover:text-teal-700 transition-colors py-1 ${
                    isActive && item.to === '/' ? 'text-teal-700' : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/prescriptions" className="text-teal-700 hover:underline font-bold">
              Upload Prescription
            </Link>
            <Link to="/stores" className="text-slate-600 hover:text-teal-700">
              Find a Store
            </Link>
            <Link to="/articles" className="text-slate-600 hover:text-teal-700">
              Health Guide
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between text-xs bg-slate-50 px-3 py-2 rounded-xl">
            <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
              <MapPin className="w-4 h-4 text-teal-600" /> {locationCity}
            </span>
            <button
              type="button"
              onClick={() => {
                const next = DEMO_CITIES[(DEMO_CITIES.indexOf(locationCity) + 1) % DEMO_CITIES.length];
                updateLocation(next);
              }}
              className="text-teal-700 font-bold"
            >
              Switch City
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-teal-50 hover:text-teal-700"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/prescriptions" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl text-xs font-semibold text-teal-700 bg-teal-50">
              Upload Prescription
            </Link>
            <Link to="/stores" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50">
              Store Locator
            </Link>
            <Link to="/articles" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50">
              Health Guide
            </Link>
            <Link to="/track-order" onClick={() => setMobileOpen(false)} className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50">
              Track Order
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
