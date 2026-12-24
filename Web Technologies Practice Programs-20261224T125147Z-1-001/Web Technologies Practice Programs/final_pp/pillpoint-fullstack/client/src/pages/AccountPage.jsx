import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User, Package, Truck, Heart, MapPin, FileUp, Bell, Headphones, LogOut,
  Plus, Trash2, ShieldCheck, FlaskConical
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../services/api';

const SECTIONS = [
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'labs', label: 'Lab Bookings', icon: FlaskConical },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'support', label: 'Help & Support', icon: Headphones }
];

export default function AccountPage() {
  const { user, loading: authLoading, setUser, logout } = useAuth();
  const { wishlist } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [tab, setTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({ name: '', mobile: '', dob: '' });
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [tickets, setTickets] = useState([]);

  const [newAddr, setNewAddr] = useState({
    full_name: '', mobile: '', house_flat: '', street: '', city: '', state: '', pincode: '', label: 'Home'
  });

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login?redirect=/account');
      return;
    }
    setProfileForm({ name: user.name || '', mobile: user.mobile || '', dob: user.dob || '' });

    apiRequest('/orders/mine').then((d) => setOrders(d.orders || [])).catch(() => {});
    apiRequest('/lab/bookings/mine').then((d) => setBookings(d.bookings || [])).catch(() => {});
    apiRequest('/account/addresses').then((d) => setAddresses(d.addresses || [])).catch(() => {});
    apiRequest('/account/notifications').then((d) => setNotifications(d.notifications || [])).catch(() => {});
    apiRequest('/support/tickets/mine').then((d) => setTickets(d.tickets || [])).catch(() => {});
  }, [authLoading, user, navigate]);

  if (authLoading) return <div className="max-w-5xl mx-auto px-4 py-12"><div className="skeleton h-64 rounded-3xl" /></div>;
  if (!user) return null;

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest('/auth/profile', { method: 'PUT', body: profileForm });
      setUser(data.user);
      showToast(data.message);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest('/account/addresses', { method: 'POST', body: newAddr });
      setAddresses(data.addresses || []);
      setNewAddr({ full_name: '', mobile: '', house_flat: '', street: '', city: '', state: '', pincode: '', label: 'Home' });
      showToast('Address added.');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      const data = await apiRequest(`/account/addresses/${id}`, { method: 'DELETE' });
      setAddresses(data.addresses || []);
      showToast('Address deleted.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Breadcrumbs items={[{ label: 'My Account' }]} />

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5 shadow-xs">
          <div className="px-3 py-3 border-b border-slate-100 mb-2">
            <p className="font-heading font-bold text-slate-900 text-sm truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>

          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setTab(s.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  tab === s.id ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" /> {s.label}
              </button>
            );
          })}

          <Link to="/track-order" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50">
            <Truck className="w-4 h-4" /> Order Tracking
          </Link>
          <Link to="/wishlist" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50">
            <Heart className="w-4 h-4" /> Wishlist ({wishlist.length})
          </Link>
          <Link to="/prescriptions" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50">
            <FileUp className="w-4 h-4" /> Uploaded Documents
          </Link>

          {user.role === 'admin' && (
            <Link to="/admin" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-sky-700 bg-sky-50 hover:bg-sky-100">
              <ShieldCheck className="w-4 h-4" /> Admin Dashboard
            </Link>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 mt-2 border-t border-slate-100 pt-3 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          {tab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
              <h1 className="font-heading text-xl font-extrabold text-slate-900">My Profile</h1>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  disabled
                  value={user.email}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-100 text-slate-500"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={profileForm.mobile}
                    onChange={(e) => setProfileForm({ ...profileForm, mobile: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={profileForm.dob}
                    onChange={(e) => setProfileForm({ ...profileForm, dob: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
              </div>
              <button type="submit" className="px-6 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 cursor-pointer">
                Save Changes
              </button>
            </form>
          )}

          {tab === 'orders' && (
            <div className="space-y-4">
              <h1 className="font-heading text-xl font-extrabold text-slate-900">My Orders ({orders.length})</h1>
              {orders.length === 0 ? (
                <p className="text-sm text-slate-500">You haven’t placed any orders yet.</p>
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => (
                    <div key={o.id} className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="font-heading font-bold text-sm text-slate-900">{o.order_code}</p>
                        <p className="text-xs text-slate-500">
                          {new Date(o.created_at).toLocaleDateString()} • {o.items?.length} item(s) • ₹{o.total_amount}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold">{o.order_status}</span>
                        <Link to={`/track-order?code=${o.order_code}`} className="text-xs font-bold text-teal-700 hover:underline">
                          Track →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'labs' && (
            <div className="space-y-4">
              <h1 className="font-heading text-xl font-extrabold text-slate-900">My Lab Bookings ({bookings.length})</h1>
              {bookings.length === 0 ? (
                <p className="text-sm text-slate-500">No lab test bookings yet.</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div key={b.id} className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between gap-3">
                      <div>
                        <p className="font-bold text-sm text-slate-900">{b.test_name}</p>
                        <p className="text-xs text-slate-500">
                          {b.booking_code} • {b.booking_date} ({b.booking_time}) • Patient: {b.patient_name}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold">{b.status}</span>
                        <p className="text-xs font-bold text-slate-900 mt-1">₹{b.amount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'addresses' && (
            <div className="space-y-6">
              <h1 className="font-heading text-xl font-extrabold text-slate-900">Saved Addresses</h1>
              <div className="grid sm:grid-cols-2 gap-4">
                {addresses.map((a) => (
                  <div key={a.id} className="p-4 rounded-2xl border border-slate-200 flex justify-between gap-3">
                    <div className="text-xs space-y-1">
                      <span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-700">{a.label}</span>
                      <p className="font-bold text-slate-900 pt-1">{a.full_name} ({a.mobile})</p>
                      <p className="text-slate-600">{a.house_flat}, {a.street}, {a.city}, {a.state} – {a.pincode}</p>
                    </div>
                    <button onClick={() => handleDeleteAddress(a.id)} className="text-rose-600 h-fit p-1.5 hover:bg-rose-50 rounded-lg cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddAddress} className="pt-4 border-t border-slate-100 space-y-3">
                <h2 className="font-heading font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-teal-600" /> Add New Address
                </h2>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <input required placeholder="Full Name" value={newAddr.full_name} onChange={(e) => setNewAddr({ ...newAddr, full_name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
                  <input required placeholder="10-digit Mobile" maxLength={10} value={newAddr.mobile} onChange={(e) => setNewAddr({ ...newAddr, mobile: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
                  <input required placeholder="House / Flat" value={newAddr.house_flat} onChange={(e) => setNewAddr({ ...newAddr, house_flat: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
                  <input required placeholder="Street / Locality" value={newAddr.street} onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
                  <input required placeholder="City" value={newAddr.city} onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
                  <div className="grid grid-cols-2 gap-2">
                    <input required placeholder="State" value={newAddr.state} onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
                    <input required placeholder="Pincode" maxLength={6} value={newAddr.pincode} onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
                  </div>
                </div>
                <button type="submit" className="px-5 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 cursor-pointer">
                  Save Address
                </button>
              </form>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-4">
              <h1 className="font-heading text-xl font-extrabold text-slate-900">Notifications</h1>
              {notifications.length === 0 ? (
                <p className="text-sm text-slate-500">No notifications yet.</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {notifications.map((n) => (
                    <div key={n.id} className="py-3 flex justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{n.title}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                      </div>
                      <span className="text-[11px] text-slate-400 shrink-0">{new Date(n.created_at).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'support' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="font-heading text-xl font-extrabold text-slate-900">Help &amp; Support Tickets</h1>
                <Link to="/contact" className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold">
                  New Support Ticket
                </Link>
              </div>
              {tickets.length === 0 ? (
                <p className="text-sm text-slate-500">No support tickets submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {tickets.map((t) => (
                    <div key={t.id} className="p-4 rounded-2xl border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-900">{t.ticket_code}: {t.subject}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-xs font-bold">{t.status}</span>
                      </div>
                      <p className="text-xs text-slate-600">{t.message}</p>
                      {t.admin_reply && (
                        <p className="text-xs text-teal-800 bg-teal-50 p-2 rounded-lg">Support Reply: {t.admin_reply}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
