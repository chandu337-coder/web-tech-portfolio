import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, HeartHandshake, Truck } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'About Us' }]} />
      <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 space-y-6 shadow-xs">
        <h1 className="font-heading text-3xl font-extrabold text-slate-900">About PILLPOINT</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          PILLPOINT (“Your Health, Just a Click Away.”) is a modern Indian healthcare &amp; wellness e-commerce platform designed to make everyday health essentials, preventive diagnostics, and pharmacist-verified prescription orders straightforward and transparent.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-1.5">
            <ShieldCheck className="w-6 h-6 text-teal-700" />
            <h2 className="font-heading font-bold text-sm text-slate-900">Safety First</h2>
            <p className="text-xs text-slate-600">Rx-flagged products strictly enforce pharmacist verification prior to checkout.</p>
          </div>
          <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 space-y-1.5">
            <Truck className="w-6 h-6 text-sky-700" />
            <h2 className="font-heading font-bold text-sm text-slate-900">Reliable Logistics</h2>
            <p className="text-xs text-slate-600">Clear delivery timelines and real-time order tracking from confirmation to doorstep.</p>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-1.5">
            <HeartHandshake className="w-6 h-6 text-emerald-700" />
            <h2 className="font-heading font-bold text-sm text-slate-900">Educational Care</h2>
            <p className="text-xs text-slate-600">Evidence-based wellness guides without medical claims or unsafe advice.</p>
          </div>
        </div>
        <div id="careers" className="pt-4 border-t border-slate-100">
          <h2 className="font-heading font-bold text-lg text-slate-900">Careers at PILLPOINT</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            We value licensed pharmacists, logistics coordinators, and software engineers passionate about accessible healthcare. Reach out via our <Link to="/contact" className="text-teal-700 font-bold underline">Contact page</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    body: 'PILLPOINT stores account details, delivery addresses, and uploaded prescription metadata strictly to demonstrate order fulfillment and pharmacist verification workflows. No personal health information is shared with third parties in this prototype.'
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'PILLPOINT is a full-stack demonstration pharmacy e-commerce application. Products requiring a prescription are clearly flagged and require a Verified prescription before checkout. Do not rely on demo data for medical decisions.'
  },
  refund: {
    title: 'Refund Policy',
    body: 'Since checkout uses simulated demo payments, no real monetary transactions are processed. In a live environment, eligible unopened wellness items are refundable within 7 days of delivery.'
  },
  shipping: {
    title: 'Shipping Policy',
    body: 'Standard delivery is free on orders of ₹499 or more (₹49 below ₹499) and arrives within 2–3 business days. Express delivery is ₹79 (free on orders ₹999+) for next-day delivery.'
  },
  returns: {
    title: 'Returns Policy',
    body: 'Damaged, expired, or incorrect items may be flagged for return or replacement through Help & Support tickets within 7 days of receipt.'
  },
  'medical-disclaimer': {
    title: 'Medical Disclaimer',
    body: 'PILLPOINT is an e-commerce and educational healthcare demonstration platform, not a diagnostic service. It does not diagnose conditions, recommend prescription drugs based on symptoms, or replace consultation with a licensed physician or pharmacist.'
  }
};

export function LegalPage() {
  const { doc } = useParams();
  const info = LEGAL_DOCS[doc] || LEGAL_DOCS['medical-disclaimer'];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: info.title }]} />
      <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 space-y-4 shadow-xs">
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">{info.title}</h1>
        <p className="text-sm text-slate-700 leading-relaxed">{info.body}</p>
      </div>
    </div>
  );
}
