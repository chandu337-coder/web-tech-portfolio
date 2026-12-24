import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2, MapPin, Truck, CreditCard, ShieldAlert, ArrowRight, ArrowLeft, Plus
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../services/api';

const STEPS = [
  'Cart Review',
  'Delivery Address',
  'Delivery Method',
  'Payment (Demo)',
  'Confirmation'
];

export default function CheckoutPage() {
  const { user, loading: authLoading } = useAuth();
  const { items, summary, refreshCart, cartLoading } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('new');
  const [saveNewAddress, setSaveNewAddress] = useState(true);
  const [address, setAddress] = useState({
    full_name: user?.name || '',
    mobile: user?.mobile || '',
    house_flat: '',
    street: '',
    city: '',
    state: '',
    pincode: ''
  });

  const [prescriptions, setPrescriptions] = useState([]);
  const [selectedRxId, setSelectedRxId] = useState('');

  const [deliveryMethod, setDeliveryMethod] = useState('Standard Delivery');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('demo@upi');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login?redirect=/checkout');
      return;
    }
    apiRequest('/account/addresses')
      .then((d) => {
        const list = d.addresses || [];
        setSavedAddresses(list);
        if (list.length > 0) {
          const def = list.find((a) => a.is_default) || list[0];
          setSelectedAddressId(String(def.id));
          setAddress(def);
        }
      })
      .catch(() => {});

    apiRequest('/prescriptions')
      .then((d) => {
        const list = d.prescriptions || [];
        setPrescriptions(list);
        const verified = list.find((rx) => rx.status === 'Verified');
        if (verified) setSelectedRxId(String(verified.id));
      })
      .catch(() => {});
  }, [authLoading, user, navigate]);

  const verifiedPrescriptions = prescriptions.filter((rx) => rx.status === 'Verified');

  const deliveryFee = deliveryMethod === 'Express Delivery'
    ? (summary.subtotal >= 999 ? 0 : 79)
    : summary.deliveryCharge;
  const finalTotal = Math.round(summary.subtotal + deliveryFee);

  const handleSelectSavedAddress = (id) => {
    setSelectedAddressId(id);
    if (id === 'new') {
      setAddress({
        full_name: user?.name || '',
        mobile: user?.mobile || '',
        house_flat: '',
        street: '',
        city: '',
        state: '',
        pincode: ''
      });
    } else {
      const found = savedAddresses.find((a) => String(a.id) === id);
      if (found) setAddress(found);
    }
  };

  const validateAddress = () => {
    const req = ['full_name', 'mobile', 'house_flat', 'street', 'city', 'state', 'pincode'];
    for (const k of req) {
      if (!String(address[k] || '').trim()) {
        showToast(`Please enter your ${k.replace('_', ' ')}.`, 'error');
        return false;
      }
    }
    if (String(address.mobile).replace(/\D/g, '').length !== 10) {
      showToast('Please enter a valid 10-digit mobile number.', 'error');
      return false;
    }
    if (String(address.pincode).replace(/\D/g, '').length !== 6) {
      showToast('Please enter a valid 6-digit pincode.', 'error');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (step === 1 && summary.requiresPrescription && !selectedRxId) {
      showToast('Please select a Verified prescription before proceeding.', 'error');
      return;
    }
    if (step === 2 && !validateAddress()) return;
    setStep((s) => Math.min(4, s + 1));
  };

  const handlePlaceOrder = async () => {
    if (!validateAddress()) {
      setStep(2);
      return;
    }
    setSubmitting(true);
    try {
      if (selectedAddressId === 'new' && saveNewAddress) {
        try {
          await apiRequest('/account/addresses', { method: 'POST', body: address });
        } catch {}
      }

      const data = await apiRequest('/orders', {
        method: 'POST',
        body: {
          address,
          deliveryMethod,
          paymentMethod,
          prescriptionId: selectedRxId ? Number(selectedRxId) : null
        }
      });

      await refreshCart();
      showToast('Order placed successfully!');
      navigate('/order-confirmation', { state: { order: data.order } });
    } catch (err) {
      showToast(err.message || 'Failed to place order.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || cartLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="skeleton h-64 rounded-3xl" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-heading text-2xl font-extrabold text-slate-900">Your cart is empty</h1>
        <p className="text-sm text-slate-500">Add healthcare essentials before checking out.</p>
        <Link to="/products" className="inline-block px-6 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold">
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />

      {/* 5-Step Progress Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[540px] gap-2">
          {STEPS.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done = step > num;
            return (
              <div key={label} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  done ? 'bg-emerald-600 text-white' : active ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {done ? <CheckCircle2 className="w-4 h-4" /> : num}
                </div>
                <span className={`text-xs font-bold whitespace-nowrap ${active ? 'text-teal-700' : 'text-slate-500'}`}>
                  {label}
                </span>
                {idx < STEPS.length - 1 && <div className="flex-1 h-0.5 bg-slate-200 mx-1" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Main Step Area */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          {step === 1 && (
            <div className="space-y-5">
              <h1 className="font-heading text-xl font-extrabold text-slate-900">Step 1: Review Your Items</h1>
              <div className="divide-y divide-slate-100">
                {items.map((item) => (
                  <div key={item.cart_item_id} className="py-3 flex items-center gap-4">
                    <img src={item.image_url} alt={item.name} className="w-16 h-16 rounded-xl bg-slate-50 object-contain p-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500">Qty: {item.quantity} • ₹{item.selling_price} each</p>
                      {item.prescription_required && (
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                          Prescription Required
                        </span>
                      )}
                    </div>
                    <span className="font-extrabold text-sm text-slate-900">₹{item.selling_price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {summary.requiresPrescription && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
                  <div className="flex items-start gap-2.5 text-xs text-amber-900">
                    <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
                    <div>
                      <p className="font-bold">Pharmacist Verification Required</p>
                      <p>Prescription required. Purchase is subject to verification by a qualified pharmacist and applicable laws.</p>
                    </div>
                  </div>
                  {verifiedPrescriptions.length > 0 ? (
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1.5">Select a Verified Prescription</label>
                      <select
                        value={selectedRxId}
                        onChange={(e) => setSelectedRxId(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-amber-300 bg-white"
                      >
                        <option value="">-- Choose Verified Prescription --</option>
                        {verifiedPrescriptions.map((rx) => (
                          <option key={rx.id} value={rx.id}>
                            {rx.original_name} (Patient: {rx.patient_name || user.name}) — Verified
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="text-xs text-amber-900 space-y-2">
                      <p className="font-semibold">You currently have no Verified prescriptions.</p>
                      <Link to="/prescriptions" className="inline-block px-4 py-2 rounded-xl bg-amber-600 text-white font-bold">
                        Upload Prescription for Verification
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h1 className="font-heading text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-teal-600" /> Step 2: Delivery Address
              </h1>

              {savedAddresses.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-700">Saved Addresses</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {savedAddresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => handleSelectSavedAddress(String(addr.id))}
                        className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          selectedAddressId === String(addr.id)
                            ? 'border-teal-600 bg-teal-50/50 ring-2 ring-teal-500/20'
                            : 'border-slate-200 hover:border-teal-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                          <span>{addr.full_name}</span>
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px]">{addr.label}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          {addr.house_flat}, {addr.street}, {addr.city}, {addr.state} – {addr.pincode}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1">Mobile: {addr.mobile}</p>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleSelectSavedAddress('new')}
                      className={`p-3.5 rounded-2xl border border-dashed flex items-center justify-center gap-2 text-xs font-bold cursor-pointer ${
                        selectedAddressId === 'new' ? 'border-teal-600 bg-teal-50 text-teal-700' : 'border-slate-300 text-slate-600'
                      }`}
                    >
                      <Plus className="w-4 h-4" /> Add New Address
                    </button>
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={address.full_name}
                    onChange={(e) => setAddress({ ...address, full_name: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile (10 digits)</label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={address.mobile}
                    onChange={(e) => setAddress({ ...address, mobile: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">House / Flat No.</label>
                  <input
                    type="text"
                    value={address.house_flat}
                    onChange={(e) => setAddress({ ...address, house_flat: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Street / Area</label>
                  <input
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">State</label>
                    <input
                      type="text"
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Pincode</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={address.pincode}
                      onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>
                </div>
              </div>

              {selectedAddressId === 'new' && (
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveNewAddress}
                    onChange={(e) => setSaveNewAddress(e.target.checked)}
                    className="accent-teal-600"
                  />
                  Save this address to my account
                </label>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h1 className="font-heading text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-teal-600" /> Step 3: Select Delivery Method
              </h1>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    id: 'Standard Delivery',
                    desc: 'Estimated delivery within 2–3 business days.',
                    fee: summary.deliveryCharge === 0 ? 'FREE' : `₹${summary.deliveryCharge}`
                  },
                  {
                    id: 'Express Delivery',
                    desc: 'Priority dispatch — estimated arrival tomorrow by 6:00 PM.',
                    fee: summary.subtotal >= 999 ? 'FREE' : '₹79'
                  }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDeliveryMethod(opt.id)}
                    className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      deliveryMethod === opt.id
                        ? 'border-teal-600 bg-teal-50/50 ring-2 ring-teal-500/20'
                        : 'border-slate-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="flex justify-between items-center font-heading font-bold text-sm text-slate-900">
                      <span>{opt.id}</span>
                      <span className="text-teal-700">{opt.fee}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="font-heading text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-teal-600" /> Step 4: Payment
                </h1>
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
                  Simulated Demo Payment Screen
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900">
                <strong>Demo Notice:</strong> No real payment gateway is connected. Selecting UPI, Card, or Cash on Delivery creates a simulated demo order in SQLite.
              </div>

              <div className="space-y-3">
                {[
                  { id: 'UPI', title: 'UPI (GPay / PhonePe / Paytm Demo)', sub: 'Instant simulated UPI approval' },
                  { id: 'Card', title: 'Credit / Debit Card (Demo)', sub: 'Simulated Visa / Mastercard / RuPay' },
                  { id: 'COD', title: 'Cash on Delivery (Demo)', sub: 'Pay at your doorstep when delivered' }
                ].map((pm) => (
                  <label
                    key={pm.id}
                    className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer ${
                      paymentMethod === pm.id ? 'border-teal-600 bg-teal-50/50' : 'border-slate-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)}
                      className="accent-teal-600 mt-1"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{pm.title}</p>
                      <p className="text-xs text-slate-500">{pm.sub}</p>
                    </div>
                  </label>
                ))}
              </div>

              {paymentMethod === 'UPI' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Demo UPI ID</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full max-w-xs px-3 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>
              )}
            </div>
          )}

          {/* Step Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : (
              <Link to="/cart" className="text-xs font-bold text-slate-600 hover:text-teal-700">
                ← Back to Cart
              </Link>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 cursor-pointer"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handlePlaceOrder}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? 'Placing Order...' : `Confirm & Place Demo Order (₹${finalTotal})`}
              </button>
            )}
          </div>
        </div>

        {/* Summary Sidebar */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="font-heading font-bold text-base text-slate-900">Price Breakdown</h2>
          <div className="space-y-2 text-xs sm:text-sm border-b border-slate-100 pb-3">
            <div className="flex justify-between text-slate-600">
              <span>Items ({summary.itemCount})</span>
              <span>₹{summary.mrpTotal}</span>
            </div>
            <div className="flex justify-between text-emerald-700">
              <span>Savings</span>
              <span>− ₹{summary.discount}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>{deliveryMethod}</span>
              <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
          </div>
          <div className="flex justify-between font-extrabold text-slate-900 text-lg">
            <span>Total Payable</span>
            <span>₹{finalTotal}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
