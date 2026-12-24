import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Truck, ShoppingBag } from 'lucide-react';

export default function OrderConfirmationPage() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-extrabold text-slate-900">No Recent Order Selected</h1>
        <Link to="/account" className="inline-block px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-bold">
          View My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">Order Placed Successfully!</h1>
          <p className="text-sm text-slate-600">
            Thank you for ordering with PILLPOINT. Your demo order has been recorded.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 bg-slate-50 rounded-2xl p-4 text-xs sm:text-sm border border-slate-200/70">
          <div>
            <p className="text-slate-500">Order ID</p>
            <p className="font-heading font-extrabold text-slate-900">{order.order_code}</p>
          </div>
          <div>
            <p className="text-slate-500">Date</p>
            <p className="font-semibold text-slate-900">{new Date(order.created_at).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-slate-500">Payment Method</p>
            <p className="font-semibold text-slate-900">{order.payment_method} ({order.payment_status})</p>
          </div>
          <div>
            <p className="text-slate-500">Estimated Delivery</p>
            <p className="font-semibold text-teal-700">{order.estimated_delivery}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-slate-500">Delivery Address</p>
            <p className="font-medium text-slate-800">
              {order.address.full_name} ({order.address.mobile}) — {order.address.house_flat}, {order.address.street}, {order.address.city}, {order.address.state} - {order.address.pincode}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="font-heading font-bold text-sm text-slate-900">Ordered Products</h2>
          <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl px-4">
            {order.items?.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                <span>{item.product_name} × {item.quantity}</span>
                <span className="font-bold text-slate-900">₹{item.unit_price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between pt-2 text-base font-extrabold text-slate-900">
            <span>Total Amount</span>
            <span>₹{order.total_amount}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to={`/track-order?code=${order.order_code}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700"
          >
            <Truck className="w-4 h-4" /> Track Order
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-50"
          >
            <ShoppingBag className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
