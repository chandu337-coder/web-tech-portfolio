import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2, Minus, Plus, Bookmark, ShoppingBag, ArrowRight, ShieldAlert, RotateCcw
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const {
    items, savedForLater, summary,
    updateQuantity, removeItem, toggleSaveForLater, clearCart
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=/checkout');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Shopping Cart' }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
          Your Cart ({summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'})
        </h1>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 text-xs font-bold hover:bg-rose-50 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-heading text-xl font-bold text-slate-900">Your cart is empty</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Explore everyday wellness essentials, vitamins, and healthcare devices to add them to your cart.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700"
          >
            Browse Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {summary.requiresPrescription && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Prescription Verification Required</p>
                  <p className="mt-0.5">
                    Your cart contains prescription-required items. You will need a pharmacist-verified prescription during checkout.{' '}
                    <Link to="/prescriptions" className="underline font-bold">Manage prescriptions</Link>
                  </p>
                </div>
              </div>
            )}

            {items.map((item) => (
              <div
                key={item.cart_item_id}
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center shadow-xs"
              >
                <Link to={`/products/${item.slug}`} className="w-24 h-24 rounded-xl bg-slate-50 p-2 shrink-0">
                  <img src={item.image_url} alt={item.name} className="w-full h-full object-contain" />
                </Link>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-teal-700">{item.brand}</span>
                    {item.prescription_required && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">Rx Required</span>
                    )}
                  </div>
                  <Link to={`/products/${item.slug}`} className="font-heading font-bold text-slate-900 text-sm sm:text-base hover:text-teal-700 block">
                    {item.name}
                  </Link>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-slate-900">₹{item.selling_price}</span>
                    {item.mrp > item.selling_price && (
                      <span className="text-xs text-slate-400 line-through">₹{item.mrp}</span>
                    )}
                    <span className="text-xs text-emerald-700 font-semibold">
                      Item Total: ₹{item.selling_price * item.quantity}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cart_item_id, item.quantity - 1)}
                        className="p-1.5 hover:bg-slate-200/60 rounded-l-xl cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cart_item_id, item.quantity + 1)}
                        className="p-1.5 hover:bg-slate-200/60 rounded-r-xl cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {user && (
                      <button
                        type="button"
                        onClick={() => toggleSaveForLater(item.cart_item_id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-teal-700 cursor-pointer"
                      >
                        <Bookmark className="w-3.5 h-3.5" /> Save for Later
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => removeItem(item.cart_item_id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs sticky top-24 space-y-4">
            <h2 className="font-heading font-bold text-lg text-slate-900">Order Summary</h2>
            <div className="space-y-2.5 text-sm border-b border-slate-100 pb-4">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal (MRP)</span>
                <span>₹{summary.mrpTotal}</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Discount</span>
                <span>− ₹{summary.discount}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span>{summary.deliveryCharge === 0 ? <span className="text-emerald-700 font-bold">FREE</span> : `₹${summary.deliveryCharge}`}</span>
              </div>
              {summary.subtotal > 0 && summary.subtotal < summary.freeDeliveryThreshold && (
                <p className="text-[11px] text-sky-700 bg-sky-50 px-3 py-2 rounded-xl">
                  Add ₹{summary.freeDeliveryThreshold - summary.subtotal} more for free standard delivery!
                </p>
              )}
            </div>

            <div className="flex justify-between items-baseline text-base font-extrabold text-slate-900">
              <span>Grand Total</span>
              <span className="text-xl">₹{summary.grandTotal}</span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-xl bg-teal-600 text-white font-bold text-sm hover:bg-teal-700 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Saved For Later */}
      {savedForLater.length > 0 && (
        <section className="space-y-4 pt-4">
          <h2 className="font-heading text-lg font-bold text-slate-900">Saved for Later ({savedForLater.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedForLater.map((item) => (
              <div key={item.cart_item_id} className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3">
                <img src={item.image_url} alt={item.name} className="w-16 h-16 rounded-xl bg-slate-50 object-contain p-1" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-xs text-slate-900 truncate">{item.name}</p>
                  <p className="text-sm font-extrabold text-teal-700 mt-0.5">₹{item.selling_price}</p>
                  <div className="flex gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => toggleSaveForLater(item.cart_item_id)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Move to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.cart_item_id)}
                      className="text-xs text-rose-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
