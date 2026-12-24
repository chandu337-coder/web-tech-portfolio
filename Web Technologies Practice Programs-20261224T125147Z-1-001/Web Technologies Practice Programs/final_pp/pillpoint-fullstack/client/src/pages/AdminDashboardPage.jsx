import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, Users, FileCheck2, FlaskConical,
  MessageSquare, Plus, Edit3, Trash2, AlertTriangle, ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../services/api';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'prescriptions', label: 'Prescriptions', icon: FileCheck2 },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'labs', label: 'Lab Tests & Bookings', icon: FlaskConical },
  { id: 'tickets', label: 'Support Tickets', icon: MessageSquare }
];

export default function AdminDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState('overview');
  const [statsData, setStatsData] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [labTests, setLabTests] = useState([]);
  const [labBookings, setLabBookings] = useState([]);
  const [tickets, setTickets] = useState([]);

  // Product Form State
  const [editingProductId, setEditingProductId] = useState(null);
  const [pForm, setPForm] = useState({
    name: '', brand: '', category_id: '', health_condition: '', product_type: 'Wellness',
    short_description: '', mrp: '', discount_percent: '10', stock: '25', prescription_required: false, is_offer: false
  });

  // Lab Test Form
  const [tForm, setTForm] = useState({
    name: '', category: 'General Blood Tests', short_description: '', parameters_count: '5', mrp: '500', discount_percent: '20'
  });

  const loadAll = async () => {
    try {
      const [sRes, pRes, cRes, oRes, uRes, rxRes, ltRes, lbRes, tkRes] = await Promise.all([
        apiRequest('/admin/stats'),
        apiRequest('/products?limit=50'),
        apiRequest('/products/categories'),
        apiRequest('/admin/orders'),
        apiRequest('/admin/users'),
        apiRequest('/admin/prescriptions'),
        apiRequest('/lab/tests'),
        apiRequest('/admin/lab-bookings'),
        apiRequest('/admin/tickets')
      ]);
      setStatsData(sRes);
      setProducts(pRes.products || []);
      const cats = cRes.categories || [];
      setCategories(cats);
      if (cats.length && !pForm.category_id) {
        setPForm((f) => ({ ...f, category_id: String(cats[0].id) }));
      }
      setOrders(oRes.orders || []);
      setUsers(uRes.users || []);
      setPrescriptions(rxRes.prescriptions || []);
      setLabTests(ltRes.tests || []);
      setLabBookings(lbRes.bookings || []);
      setTickets(tkRes.tickets || []);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadAll();
    }
  }, [user]);

  if (authLoading) return <div className="max-w-5xl mx-auto px-4 py-12"><div className="skeleton h-64 rounded-3xl" /></div>;
  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className="font-heading text-2xl font-extrabold text-slate-900">Admin Authorization Required</h1>
        <p className="text-sm text-slate-600">
          This dashboard is restricted to PILLPOINT administrators. Please sign in with the demo admin account.
        </p>
        <Link to="/login?redirect=/admin" className="inline-block px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold">
          Go to Login
        </Link>
      </div>
    );
  }

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingProductId) {
        await apiRequest(`/admin/products/${editingProductId}`, { method: 'PUT', body: pForm });
        showToast('Product updated!');
      } else {
        await apiRequest('/admin/products', { method: 'POST', body: pForm });
        showToast('Product added!');
      }
      setEditingProductId(null);
      setPForm({
        name: '', brand: '', category_id: String(categories[0]?.id || ''), health_condition: '', product_type: 'Wellness',
        short_description: '', mrp: '', discount_percent: '10', stock: '25', prescription_required: false, is_offer: false
      });
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const startEditProduct = (p) => {
    setEditingProductId(p.id);
    setPForm({
      name: p.name,
      brand: p.brand,
      category_id: String(p.category_id),
      health_condition: p.health_condition || '',
      product_type: p.product_type,
      short_description: p.short_description,
      mrp: String(p.mrp),
      discount_percent: String(p.discount_percent),
      stock: String(p.stock),
      prescription_required: p.prescription_required,
      is_offer: p.is_offer
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProduct = async (id) => {
    try {
      await apiRequest(`/admin/products/${id}`, { method: 'DELETE' });
      showToast('Product deleted.', 'info');
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleOrderStatus = async (orderId, order_status) => {
    try {
      const d = await apiRequest(`/admin/orders/${orderId}/status`, { method: 'PATCH', body: { order_status } });
      showToast(d.message);
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleRxStatus = async (rxId, status, pharmacist_notes) => {
    try {
      const d = await apiRequest(`/admin/prescriptions/${rxId}/status`, { method: 'PATCH', body: { status, pharmacist_notes } });
      showToast(d.message);
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleUser = async (uid) => {
    try {
      const d = await apiRequest(`/admin/users/${uid}/toggle-active`, { method: 'PATCH' });
      showToast(d.message);
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleAddLabTest = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/lab-tests', { method: 'POST', body: tForm });
      showToast('Lab test added!');
      setTForm({ name: '', category: 'General Blood Tests', short_description: '', parameters_count: '5', mrp: '500', discount_percent: '20' });
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteLabTest = async (id) => {
    try {
      await apiRequest(`/admin/lab-tests/${id}`, { method: 'DELETE' });
      showToast('Lab test removed.', 'info');
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleLabBookingStatus = async (id, status) => {
    try {
      await apiRequest(`/admin/lab-bookings/${id}/status`, { method: 'PATCH', body: { status } });
      showToast('Lab booking updated.');
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleTicketUpdate = async (id, status, admin_reply) => {
    try {
      await apiRequest(`/admin/tickets/${id}`, { method: 'PATCH', body: { status, admin_reply } });
      showToast('Ticket updated.');
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const stats = statsData?.stats || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">PILLPOINT ADMIN PORTAL</span>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Store Management Dashboard</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                tab === t.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
              }`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: 'Total Revenue', val: `₹${stats.revenue || 0}`, tone: 'text-emerald-700' },
              { label: 'Total Orders', val: stats.totalOrders || 0, tone: 'text-slate-900' },
              { label: 'Pending Orders', val: stats.pendingOrders || 0, tone: 'text-amber-700' },
              { label: 'Total Products', val: stats.totalProducts || 0, tone: 'text-teal-700' },
              { label: 'Customers', val: stats.totalCustomers || 0, tone: 'text-sky-700' },
              { label: 'Low Stock (≤35)', val: stats.lowStockCount || 0, tone: 'text-rose-600' }
            ].map((k) => (
              <div key={k.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                <p className="text-[11px] font-semibold text-slate-500">{k.label}</p>
                <p className={`font-heading text-2xl font-extrabold mt-1 ${k.tone}`}>{k.val}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Order Status Chart */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h2 className="font-heading font-bold text-base text-slate-900">Orders by Status</h2>
              <div className="space-y-3">
                {(statsData?.ordersByStatus || []).map((row) => (
                  <div key={row.status} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{row.status}</span>
                      <span>{row.count}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded-full"
                        style={{ width: `${Math.min(100, (row.count / Math.max(1, stats.totalOrders)) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Low Stock Alert */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h2 className="font-heading font-bold text-base text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Low Stock Products
              </h2>
              {(statsData?.lowStockProducts || []).length === 0 ? (
                <p className="text-xs text-slate-500">All products have healthy stock levels.</p>
              ) : (
                <div className="divide-y divide-slate-100 text-xs">
                  {statsData.lowStockProducts.map((p) => (
                    <div key={p.id} className="py-2 flex justify-between items-center">
                      <span className="font-semibold text-slate-800">{p.name}</span>
                      <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-bold">{p.stock} left</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Products CRUD */}
      {tab === 'products' && (
        <div className="space-y-6">
          <form onSubmit={handleSaveProduct} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h2 className="font-heading font-bold text-base text-slate-900 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-teal-600" />
              {editingProductId ? 'Edit Product' : 'Add New Product'}
            </h2>
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <input required placeholder="Product Name" value={pForm.name} onChange={(e) => setPForm({ ...pForm, name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <input required placeholder="Brand" value={pForm.brand} onChange={(e) => setPForm({ ...pForm, brand: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <select value={pForm.category_id} onChange={(e) => setPForm({ ...pForm, category_id: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50">
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <input required type="number" placeholder="MRP (₹)" value={pForm.mrp} onChange={(e) => setPForm({ ...pForm, mrp: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <input type="number" placeholder="Discount (%)" value={pForm.discount_percent} onChange={(e) => setPForm({ ...pForm, discount_percent: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <input required type="number" placeholder="Stock Qty" value={pForm.stock} onChange={(e) => setPForm({ ...pForm, stock: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <select value={pForm.product_type} onChange={(e) => setPForm({ ...pForm, product_type: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50">
                <option value="Wellness">Wellness</option>
                <option value="OTC">OTC</option>
                <option value="Rx">Rx</option>
                <option value="Personal Care">Personal Care</option>
                <option value="Device">Device</option>
              </select>
              <input placeholder="Health Condition (optional)" value={pForm.health_condition} onChange={(e) => setPForm({ ...pForm, health_condition: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 sm:col-span-2" />
              <input required placeholder="Short Description" value={pForm.short_description} onChange={(e) => setPForm({ ...pForm, short_description: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 sm:col-span-3" />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={pForm.prescription_required} onChange={(e) => setPForm({ ...pForm, prescription_required: e.target.checked })} className="accent-teal-600" />
                Prescription Required
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={pForm.is_offer} onChange={(e) => setPForm({ ...pForm, is_offer: e.target.checked })} className="accent-teal-600" />
                Mark as Offer
              </label>
              <button type="submit" className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold cursor-pointer">
                {editingProductId ? 'Update Product' : 'Create Product'}
              </button>
              {editingProductId && (
                <button type="button" onClick={() => setEditingProductId(null)} className="px-4 py-2 rounded-xl border border-slate-200 font-bold cursor-pointer">
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price / MRP</th>
                  <th className="p-3">Discount</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="p-3 font-bold text-slate-900">{p.name}</td>
                    <td className="p-3">{p.category_name}</td>
                    <td className="p-3">₹{p.selling_price} <span className="text-slate-400 line-through">₹{p.mrp}</span></td>
                    <td className="p-3">{p.discount_percent}%</td>
                    <td className="p-3 font-bold">{p.stock}</td>
                    <td className="p-3 flex gap-2">
                      <button onClick={() => startEditProduct(p)} className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer" title="Edit"><Edit3 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => handleDeleteProduct(p.id)} className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders */}
      {tab === 'orders' && (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row justify-between gap-4">
              <div className="space-y-1 text-xs">
                <p className="font-heading font-bold text-sm text-slate-900">{o.order_code} — ₹{o.total_amount}</p>
                <p className="text-slate-600">Customer: <strong>{o.customer_name}</strong> ({o.customer_email}, {o.customer_mobile})</p>
                <p className="text-slate-500">Items: {o.items?.map((i) => `${i.product_name} × ${i.quantity}`).join(', ')}</p>
                <p className="text-slate-500">Address: {o.address?.house_flat}, {o.address?.city} - {o.address?.pincode}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={o.order_status}
                  onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
                >
                  {['Order Placed', 'Order Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Prescriptions */}
      {tab === 'prescriptions' && (
        <div className="space-y-3">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row justify-between gap-4 text-xs">
              <div className="space-y-1">
                <p className="font-bold text-sm text-slate-900">{rx.original_name} ({rx.status})</p>
                <p className="text-slate-600">User: {rx.user_name} ({rx.user_email}) • Patient: {rx.patient_name}</p>
                {rx.notes && <p className="text-slate-500">User notes: {rx.notes}</p>}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {['Under Review', 'Verified', 'Requires Clarification', 'Rejected'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleRxStatus(rx.id, st, `Marked ${st} by Pharmacist Desk.`)}
                    className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                      rx.status === st ? 'bg-teal-600 text-white border-teal-600' : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Customers */}
      {tab === 'customers' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Mobile</th>
                <th className="p-3">Role</th>
                <th className="p-3">Orders</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="p-3 font-bold">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.mobile}</td>
                  <td className="p-3 uppercase font-bold">{u.role}</td>
                  <td className="p-3">{u.order_count}</td>
                  <td className="p-3">{u.is_active ? 'Active' : 'Suspended'}</td>
                  <td className="p-3">
                    {u.role !== 'admin' && (
                      <button onClick={() => handleToggleUser(u.id)} className="px-3 py-1 rounded-lg border border-slate-200 font-bold cursor-pointer">
                        {u.is_active ? 'Suspend' : 'Activate'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Lab Tests & Bookings */}
      {tab === 'labs' && (
        <div className="space-y-6">
          <form onSubmit={handleAddLabTest} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 text-xs">
            <h2 className="font-heading font-bold text-sm text-slate-900">Add Lab Test</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              <input required placeholder="Test Name" value={tForm.name} onChange={(e) => setTForm({ ...tForm, name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <input required placeholder="Category" value={tForm.category} onChange={(e) => setTForm({ ...tForm, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <input required type="number" placeholder="Parameters Count" value={tForm.parameters_count} onChange={(e) => setTForm({ ...tForm, parameters_count: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <input required type="number" placeholder="MRP (₹)" value={tForm.mrp} onChange={(e) => setTForm({ ...tForm, mrp: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <input type="number" placeholder="Discount (%)" value={tForm.discount_percent} onChange={(e) => setTForm({ ...tForm, discount_percent: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              <input required placeholder="Short Description" value={tForm.short_description} onChange={(e) => setTForm({ ...tForm, short_description: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
            </div>
            <button type="submit" className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold cursor-pointer">Add Lab Test</button>
          </form>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2 text-xs">
            <h3 className="font-heading font-bold text-sm text-slate-900">Available Tests ({labTests.length})</h3>
            {labTests.map((t) => (
              <div key={t.id} className="flex items-center justify-between py-2 border-b border-slate-100">
                <span><strong>{t.name}</strong> ({t.category}) — ₹{t.price}</span>
                <button onClick={() => handleDeleteLabTest(t.id)} className="text-rose-600 font-bold cursor-pointer">Remove</button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 text-xs">
            <h3 className="font-heading font-bold text-sm text-slate-900">Lab Bookings ({labBookings.length})</h3>
            {labBookings.map((b) => (
              <div key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-2 border-b border-slate-100">
                <div>
                  <p className="font-bold">{b.booking_code} — {b.test_name}</p>
                  <p className="text-slate-500">{b.patient_name} • {b.booking_date} ({b.booking_time})</p>
                </div>
                <select
                  value={b.status}
                  onChange={(e) => handleLabBookingStatus(b.id, e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 font-bold"
                >
                  {['Confirmed', 'Sample Collected', 'Report Ready', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Support Tickets */}
      {tab === 'tickets' && (
        <div className="space-y-3">
          {tickets.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row justify-between gap-4 text-xs">
              <div className="space-y-1">
                <p className="font-bold text-sm text-slate-900">{t.ticket_code}: {t.subject} ({t.status})</p>
                <p className="text-slate-600">{t.name} ({t.email}) • Topic: {t.category}</p>
                <p className="text-slate-700">{t.message}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {['Open', 'In Progress', 'Resolved'].map((st) => (
                  <button
                    key={st}
                    onClick={() => handleTicketUpdate(t.id, st, st === 'Resolved' ? 'Resolved by PILLPOINT Support Desk.' : '')}
                    className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                      t.status === st ? 'bg-teal-600 text-white border-teal-600' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
