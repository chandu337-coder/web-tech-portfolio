import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-1 space-y-3">
            <div className="inline-block bg-white px-3 py-2 rounded-xl">
              <Logo size="sm" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your Health, Just a Click Away. Everyday healthcare essentials, pharmacist-verified prescription orders, and diagnostic bookings in one clean experience.
            </p>
          </div>

          {/* Column 1: PILLPOINT */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm mb-3">PILLPOINT</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-teal-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-teal-400 transition-colors">Contact</Link></li>
              <li><Link to="/about#careers" className="hover:text-teal-400 transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm mb-3">Quick Links</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/products?category=medicines" className="hover:text-teal-400 transition-colors">Medicines</Link></li>
              <li><Link to="/products?category=wellness-products" className="hover:text-teal-400 transition-colors">Health &amp; Wellness</Link></li>
              <li><Link to="/lab-tests" className="hover:text-teal-400 transition-colors">Lab Tests</Link></li>
              <li><Link to="/offers" className="hover:text-teal-400 transition-colors">Offers</Link></li>
              <li><Link to="/stores" className="hover:text-teal-400 transition-colors">Store Locator</Link></li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm mb-3">Customer Support</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/contact" className="hover:text-teal-400 transition-colors">Help Center</Link></li>
              <li><Link to="/contact#faqs" className="hover:text-teal-400 transition-colors">FAQs</Link></li>
              <li><Link to="/legal/shipping" className="hover:text-teal-400 transition-colors">Shipping</Link></li>
              <li><Link to="/legal/returns" className="hover:text-teal-400 transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm mb-3">Legal</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/legal/privacy" className="hover:text-teal-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="hover:text-teal-400 transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/legal/refund" className="hover:text-teal-400 transition-colors">Refund Policy</Link></li>
              <li><Link to="/legal/medical-disclaimer" className="hover:text-teal-400 transition-colors">Medical Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 PILLPOINT. All Rights Reserved.</p>
          <p className="text-center sm:text-right text-[11px] text-slate-500">
            Demo Healthcare E-Commerce Platform • Educational &amp; Prototype Use Only. Prescription items require pharmacist verification.
          </p>
        </div>
      </div>
    </footer>
  );
}
