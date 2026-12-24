import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FlaskConical, Calendar, Clock, CheckCircle2, Info, X, User } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../services/api';

const LAB_CATEGORIES = [
  'All',
  'Full Body Checkup',
  'Diabetes Tests',
  'Heart Health',
  'Thyroid Tests',
  'Vitamin Tests',
  "Women's Health",
  "Men's Health",
  'General Blood Tests'
];

const TIME_SLOTS = [
  '06:30 AM - 07:30 AM',
  '07:30 AM - 08:30 AM',
  '08:30 AM - 09:30 AM',
  '10:00 AM - 11:00 AM',
  '04:00 PM - 05:00 PM'
];

export default function LabTestsPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();

  const [tests, setTests] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const [bookingTest, setBookingTest] = useState(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    bookingDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    bookingTime: TIME_SLOTS[0],
    patientName: '',
    patientAge: '30',
    patientGender: 'Male',
    mobile: '',
    address: ''
  });
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    const q = category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    apiRequest(`/lab/tests${q}`)
      .then((d) => {
        const list = d.tests || [];
        setTests(list);
        const bookId = searchParams.get('book');
        if (bookId && !bookingTest) {
          const found = list.find((t) => String(t.id) === bookId);
          if (found) openBookingModal(found);
        }
      })
      .catch(() => setTests([]))
      .finally(() => setLoading(false));
  }, [category]);

  const openBookingModal = (test) => {
    setBookingTest(test);
    setConfirmedBooking(null);
    setStep(1);
    setForm((prev) => ({
      ...prev,
      patientName: user?.name || prev.patientName,
      mobile: user?.mobile || prev.mobile
    }));
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      showToast('Please sign in to confirm a lab test booking.', 'info');
      return;
    }
    setSubmitting(true);
    try {
      const data = await apiRequest('/lab/bookings', {
        method: 'POST',
        body: { testId: bookingTest.id, ...form }
      });
      setConfirmedBooking(data.booking);
      showToast('Lab booking confirmed!');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Lab Tests' }]} />

      <div className="bg-gradient-to-r from-sky-900 to-teal-800 text-white rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <FlaskConical className="w-3.5 h-3.5" /> PILLPOINT DIAGNOSTICS (DEMO)
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">Diagnostic Lab Tests &amp; Health Checkups</h1>
          <p className="text-sm text-sky-100">
            Select a test package, choose a morning slot, and schedule a convenient demo sample collection.
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-white/10 border border-white/20 text-xs max-w-xs">
          <Info className="w-4 h-4 mb-1 text-teal-200" />
          This is a demo booking workflow. Actual diagnostic services depend on the availability of qualified laboratories and providers.
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {LAB_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              category === cat
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Test Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-60 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tests.map((test) => (
            <div key={test.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-bold">
                    {test.category}
                  </span>
                  {test.discount_percent > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                      {test.discount_percent}% OFF
                    </span>
                  )}
                </div>
                <h2 className="font-heading font-bold text-base text-slate-900">{test.name}</h2>
                <p className="text-xs text-slate-600">{test.short_description}</p>
                <div className="text-xs text-slate-500 pt-1 space-y-1">
                  <p>• <strong className="text-slate-700">{test.parameters_count} Parameters</strong> ({test.sample_type})</p>
                  <p>• Report within <strong className="text-slate-700">{test.report_time}</strong></p>
                  <p className="text-[11px]">Prep: {test.preparation_info}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xl font-extrabold text-slate-900">₹{test.price}</span>
                  {test.mrp > test.price && (
                    <span className="text-xs text-slate-400 line-through ml-1.5">₹{test.mrp}</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => openBookingModal(test)}
                  className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Flow Modal */}
      {bookingTest && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-teal-700">Book Lab Test (Demo)</p>
                <h3 className="font-heading font-extrabold text-lg text-slate-900">{bookingTest.name}</h3>
              </div>
              <button onClick={() => setBookingTest(null)} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {confirmedBooking ? (
              <div className="space-y-4 text-center py-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-heading text-xl font-extrabold text-slate-900">Booking Confirmed!</h4>
                <div className="bg-slate-50 rounded-2xl p-4 text-left text-xs space-y-1.5 border border-slate-200">
                  <p><strong>Booking ID:</strong> {confirmedBooking.booking_code}</p>
                  <p><strong>Test:</strong> {confirmedBooking.test_name}</p>
                  <p><strong>Patient:</strong> {confirmedBooking.patient_name} ({confirmedBooking.patient_age} yrs, {confirmedBooking.patient_gender})</p>
                  <p><strong>Slot:</strong> {confirmedBooking.booking_date} • {confirmedBooking.booking_time}</p>
                  <p><strong>Amount:</strong> ₹{confirmedBooking.amount} (Demo)</p>
                </div>
                <div className="flex justify-center gap-3">
                  <Link to="/account" className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold">
                    View in My Account
                  </Link>
                  <button onClick={() => setBookingTest(null)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">
                    Done
                  </button>
                </div>
              </div>
            ) : !user ? (
              <div className="text-center py-6 space-y-3">
                <p className="text-sm text-slate-600">Please sign in to schedule your lab test booking.</p>
                <Link to="/login?redirect=/lab-tests" className="inline-block px-6 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold">
                  Login to Continue
                </Link>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                {/* Mini Stepper */}
                <div className="flex items-center gap-2 text-[11px] font-bold">
                  {['1. Date', '2. Time Slot', '3. Patient Details', '4. Confirm'].map((lbl, i) => (
                    <span
                      key={lbl}
                      className={`px-2.5 py-1 rounded-full ${
                        step === i + 1 ? 'bg-teal-600 text-white' : step > i + 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {lbl}
                    </span>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-teal-600" /> Select Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().slice(0, 10)}
                      value={form.bookingDate}
                      onChange={(e) => setForm({ ...form, bookingDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50"
                    />
                    <button type="button" onClick={() => setStep(2)} className="w-full py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer">
                      Next: Select Time Slot →
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-teal-600" /> Select Sample Collection Slot
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm({ ...form, bookingTime: slot })}
                          className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border text-left cursor-pointer ${
                            form.bookingTime === slot ? 'border-teal-600 bg-teal-50 text-teal-800' : 'border-slate-200'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setStep(1)} className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">Back</button>
                      <button type="button" onClick={() => setStep(3)} className="flex-1 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer">
                        Next: Patient Details →
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-3 text-xs">
                    <p className="font-bold text-slate-700 flex items-center gap-1.5">
                      <User className="w-4 h-4 text-teal-600" /> Enter Patient Details
                    </p>
                    <input
                      required
                      placeholder="Patient Full Name"
                      value={form.patientName}
                      onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        required
                        type="number"
                        min="1"
                        max="120"
                        placeholder="Age"
                        value={form.patientAge}
                        onChange={(e) => setForm({ ...form, patientAge: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                      />
                      <select
                        value={form.patientGender}
                        onChange={(e) => setForm({ ...form, patientGender: e.target.value })}
                        className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <input
                      required
                      maxLength={10}
                      placeholder="10-digit Mobile Number"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                    />
                    <textarea
                      required
                      rows={2}
                      placeholder="Collection Address"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                    />
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setStep(2)} className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">Back</button>
                      <button type="button" onClick={() => setStep(4)} className="flex-1 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold cursor-pointer">
                        Review Booking →
                      </button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <div className="bg-slate-50 rounded-2xl p-4 text-xs space-y-1.5 border border-slate-200">
                      <p><strong>Test:</strong> {bookingTest.name}</p>
                      <p><strong>Date &amp; Time:</strong> {form.bookingDate} • {form.bookingTime}</p>
                      <p><strong>Patient:</strong> {form.patientName} ({form.patientAge}, {form.patientGender})</p>
                      <p><strong>Mobile:</strong> {form.mobile}</p>
                      <p><strong>Address:</strong> {form.address}</p>
                      <p className="text-sm font-extrabold text-teal-700 pt-1">Demo Fee: ₹{bookingTest.price}</p>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setStep(3)} className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold cursor-pointer">Back</button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
                      >
                        {submitting ? 'Confirming...' : 'Confirm Booking'}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
