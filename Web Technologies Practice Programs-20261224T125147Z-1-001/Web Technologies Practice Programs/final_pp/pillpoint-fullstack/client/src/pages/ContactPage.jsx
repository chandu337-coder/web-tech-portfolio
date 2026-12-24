import { useState } from 'react';
import { Mail, Phone, MessageSquare, CheckCircle2, ChevronDown } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../services/api';

const FAQ_DATA = {
  Orders: [
    { q: 'How do I check my order status?', a: 'Use the Track Order page in the top navigation or go to My Account → My Orders.' },
    { q: 'Can I place an order for prescription items directly?', a: 'Prescription-required products require a Verified prescription uploaded to your account before checkout.' }
  ],
  Delivery: [
    { q: 'What are the delivery charges?', a: 'Standard delivery is free on orders ₹499 and above (₹49 below ₹499). Express delivery is ₹79 (free above ₹999).' },
    { q: 'How long does standard delivery take?', a: 'Standard orders typically arrive within 2–3 business days in major cities.' }
  ],
  Payments: [
    { q: 'Are payments real on this demo site?', a: 'No. Checkout uses a simulated demo payment screen (UPI, Card, Cash on Delivery) and does not process real money.' }
  ],
  Returns: [
    { q: 'What is the return policy?', a: 'Unopened wellness items and devices in original packaging can be requested for return within 7 days via a support ticket.' }
  ],
  'Prescription verification': [
    { q: 'What formats are accepted for prescription upload?', a: 'PNG, JPG, WEBP, or PDF files up to 5 MB.' },
    { q: 'What statuses can a prescription have?', a: 'Uploaded, Under Review, Verified, Requires Clarification, or Rejected.' }
  ],
  Account: [
    { q: 'How do I update my mobile number or saved addresses?', a: 'Go to My Account → My Profile or Saved Addresses to manage your details.' }
  ],
  'Lab tests': [
    { q: 'How do lab test bookings work?', a: 'Pick a test package, choose a date and collection slot, and confirm patient details. Actual services depend on partner laboratory availability.' }
  ]
};

export default function ContactPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.mobile || '',
    category: 'Orders',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [createdTicket, setCreatedTicket] = useState(null);
  const [faqCategory, setFaqCategory] = useState('Orders');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = await apiRequest('/support/tickets', { method: 'POST', body: form });
      setCreatedTicket(data.ticket);
      setForm({ ...form, subject: '', message: '' });
      showToast(data.message);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      <Breadcrumbs items={[{ label: 'Contact & Help Support' }]} />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-5">
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">Contact PILLPOINT</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Have a question about an order, prescription verification, or lab booking? Submit a demo support ticket and track updates in your account.
          </p>

          <div className="space-y-3">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center"><Phone className="w-5 h-5" /></div>
              <div>
                <p className="text-xs font-bold text-slate-900">Demo Helpline</p>
                <p className="text-xs text-slate-600">+91 1800-000-PILL (08:00 AM – 10:00 PM)</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center"><Mail className="w-5 h-5" /></div>
              <div>
                <p className="text-xs font-bold text-slate-900">Support Email</p>
                <p className="text-xs text-slate-600">support@pillpoint.demo</p>
              </div>
            </div>
          </div>
        </div>

        {/* Support Ticket Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="font-heading text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-teal-600" /> Submit a Support Ticket
          </h2>

          {createdTicket && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold">Ticket {createdTicket.ticket_code} Created!</p>
                <p>Our demo support team has logged your query under “{createdTicket.category}”.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Topic</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50">
                  {Object.keys(FAQ_DATA).map((cat) => <option key={cat}>{cat}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
              <input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Brief summary of your question" className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
              <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe how we can assist..." className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50" />
            </div>
            <button type="submit" disabled={submitting} className="px-6 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 cursor-pointer">
              {submitting ? 'Submitting...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>

      {/* Help & Support FAQs */}
      <section id="faqs" className="space-y-5 scroll-mt-24">
        <h2 className="font-heading text-2xl font-extrabold text-slate-900">Help &amp; Support FAQs</h2>
        <div className="flex flex-wrap gap-2">
          {Object.keys(FAQ_DATA).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFaqCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                faqCategory === cat ? 'bg-teal-600 text-white border-teal-600' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {FAQ_DATA[faqCategory].map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5">
              <p className="font-heading font-bold text-sm text-slate-900 flex items-center justify-between">
                {item.q} <ChevronDown className="w-4 h-4 text-teal-600" />
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
