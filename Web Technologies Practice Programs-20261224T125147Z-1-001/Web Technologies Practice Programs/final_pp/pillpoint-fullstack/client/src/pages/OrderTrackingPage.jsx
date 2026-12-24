import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, CheckCircle2, Clock, Package, Truck, Home, AlertCircle } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';

const TIMELINE = [
  { status: 'Order Placed', icon: Clock },
  { status: 'Order Confirmed', icon: CheckCircle2 },
  { status: 'Preparing', icon: Package },
  { status: 'Out for Delivery', icon: Truck },
  { status: 'Delivered', icon: Home }
];

export default function OrderTrackingPage() {
  const { user, loading: authLoading } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCode = searchParams.get('code') || '';

  const [codeInput, setCodeInput] = useState(initialCode);
  const [order, setOrder] = useState(null);
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchOrder = async (code) => {
    if (!code) return;
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest(`/orders/${encodeURIComponent(code)}`);
      setOrder(data.order);
    } catch (err) {
      setOrder(null);
      setError(err.message || 'Order not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    apiRequest('/orders/mine')
      .then((d) => {
        const list = d.orders || [];
        setMyOrders(list);
        if (!initialCode && list.length > 0) {
          setCodeInput(list[0].order_code);
          setOrder(list[0]);
        }
      })
      .catch(() => {});
  }, [user, initialCode]);

  useEffect(() => {
    if (user && initialCode) {
      fetchOrder(initialCode);
    }
  }, [user, initialCode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    setSearchParams({ code: codeInput.trim() });
    fetchOrder(codeInput.trim());
  };

  if (authLoading) return <div className="max-w-5xl mx-auto px-4 py-12"><div className="skeleton h-56 rounded-3xl" /></div>;
  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-extrabold text-slate-900">Sign In to Track Your Orders</h1>
        <p className="text-sm text-slate-600">Order tracking is protected for your privacy.</p>
        <Link to="/login?redirect=/track-order" className="inline-block px-6 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold">
          Login to Track Order
        </Link>
      </div>
    );
  }

  const currentIdx = order
    ? TIMELINE.findIndex((t) => t.status === order.order_status)
    : -1;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-7">
      <Breadcrumbs items={[{ label: 'Order Tracking' }]} />

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-slate-900">Track Your Order</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Enter an Order ID (for example <span className="font-bold text-slate-700">PP-2026-10042</span>) or pick from your recent orders.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Enter Order ID (e.g. PP-2026-10042)"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-teal-500"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 cursor-pointer"
          >
            Track Order
          </button>
        </form>

        {myOrders.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 font-semibold">Recent Orders:</span>
            {myOrders.slice(0, 5).map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  setCodeInput(o.order_code);
                  setOrder(o);
                  setError('');
                  setSearchParams({ code: o.order_code });
                }}
                className={`px-3 py-1 rounded-full border font-semibold cursor-pointer ${
                  order?.order_code === o.order_code
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
                }`}
              >
                {o.order_code} ({o.order_status})
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && <div className="skeleton h-48 rounded-3xl" />}

      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" /> {error}
        </div>
      )}

      {order && !loading && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs text-slate-500">Order ID</p>
              <h2 className="font-heading text-xl font-extrabold text-slate-900">{order.order_code}</h2>
            </div>
            <div className="text-right">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                order.order_status === 'Delivered'
                  ? 'bg-emerald-100 text-emerald-800'
                  : order.order_status === 'Cancelled'
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-teal-100 text-teal-800'
              }`}>
                {order.order_status}
              </span>
              <p className="text-xs text-slate-500 mt-1">Estimated: {order.estimated_delivery}</p>
            </div>
          </div>

          {/* Visual Timeline */}
          {order.order_status === 'Cancelled' ? (
            <div className="p-4 rounded-2xl bg-rose-50 text-rose-800 text-sm font-semibold">
              This order has been cancelled.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              {TIMELINE.map((step, idx) => {
                const Icon = step.icon;
                const reached = currentIdx >= idx;
                return (
                  <div key={step.status} className="flex sm:flex-col items-center gap-3 sm:gap-2 text-left sm:text-center">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border-2 transition-colors ${
                      reached
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className={`text-xs font-bold ${reached ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step.status}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Details */}
          <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <h3 className="font-heading font-bold text-slate-900">Delivery Details</h3>
              <p className="text-slate-600">
                {order.address?.full_name} ({order.address?.mobile})<br />
                {order.address?.house_flat}, {order.address?.street}<br />
                {order.address?.city}, {order.address?.state} – {order.address?.pincode}
              </p>
              <p className="text-slate-500 pt-1">
                Method: <strong>{order.delivery_method}</strong> • Payment: <strong>{order.payment_method}</strong>
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-heading font-bold text-slate-900">Items ({order.items?.length || 0})</h3>
              <div className="space-y-1.5">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex justify-between text-slate-700">
                    <span>{item.product_name} × {item.quantity}</span>
                    <span className="font-bold">₹{item.unit_price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-100 font-extrabold text-slate-900">
                <span>Total Paid</span>
                <span>₹{order.total_amount}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
