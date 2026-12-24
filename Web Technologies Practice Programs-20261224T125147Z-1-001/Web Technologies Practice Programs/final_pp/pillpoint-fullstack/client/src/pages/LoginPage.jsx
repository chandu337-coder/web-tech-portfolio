import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { LogIn, KeyRound, AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { apiRequest } from '../services/api';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/account';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMsg, setForgotMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim() || !password) {
      setError('Please enter both your email/mobile and password.');
      return;
    }
    setSubmitting(true);
    try {
      const user = await login(identifier.trim(), password, rememberMe);
      showToast(`Welcome back, ${user.name}!`);
      navigate(user.role === 'admin' && redirect === '/account' ? '/admin' : redirect);
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest('/auth/forgot-password', {
        method: 'POST',
        body: { email: forgotEmail }
      });
      setForgotMsg(data.message);
    } catch (err) {
      setForgotMsg(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center"><Logo showTagline /></div>
          <h1 className="font-heading text-2xl font-extrabold text-slate-900 pt-2">Sign in to PILLPOINT</h1>
          <p className="text-xs text-slate-500">Access your orders, prescriptions, wishlist, and lab bookings.</p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Email or 10-digit Mobile</label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. aarav.sharma@pillpoint.demo"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:bg-white focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:bg-white focus:border-teal-500"
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-teal-600 rounded"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => setForgotOpen(!forgotOpen)}
              className="font-semibold text-teal-700 hover:underline cursor-pointer"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogIn className="w-4 h-4" /> {submitting ? 'Signing in...' : 'Login'}
          </button>
        </form>

        {forgotOpen && (
          <form onSubmit={handleForgotSubmit} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
            <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-teal-600" /> Password Reset (Demo)
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="Enter your registered email"
                className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white"
              />
              <button type="submit" className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer">
                Send
              </button>
            </div>
            {forgotMsg && <p className="text-[11px] text-teal-800">{forgotMsg}</p>}
          </form>
        )}

        {/* Quick Demo Accounts */}
        <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-2">
          <p className="text-[11px] font-bold text-teal-900">Quick Demo Logins:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setIdentifier('aarav.sharma@pillpoint.demo');
                setPassword('DemoUser@123');
              }}
              className="px-2.5 py-2 rounded-xl bg-white border border-teal-200 text-xs font-semibold text-teal-800 hover:bg-teal-50 cursor-pointer"
            >
              Fill Customer Demo
            </button>
            <button
              type="button"
              onClick={() => {
                setIdentifier('admin@pillpoint.demo');
                setPassword('Admin@1234');
              }}
              className="px-2.5 py-2 rounded-xl bg-white border border-sky-200 text-xs font-semibold text-sky-800 hover:bg-sky-50 cursor-pointer"
            >
              Fill Admin Demo
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-slate-600">
          New to PILLPOINT?{' '}
          <Link to="/register" className="font-bold text-teal-700 hover:underline">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
}
