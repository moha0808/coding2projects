import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import { BrandLogo } from '../components/StartupUI';
import { apiPost, useSeo } from '../utils/api';

export default function AdminLoginPage() {
  useSeo({
    title: 'Admin Login',
    description: 'Coding2Projects Admin Dashboard login portal.',
  });

  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@coding2projects.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiPost('/auth/login', { email, password });
      localStorage.setItem('c2p_admin_token', res.token);
      localStorage.setItem('c2p_admin_user', JSON.stringify(res.user));
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen aeline-dark-surface aeline-grid-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#F7F9FC] border-b border-slate-200 p-6 text-center">
          <div className="flex justify-center mb-2">
            <BrandLogo size="lg" />
          </div>
          <p className="text-[#008CFF] text-xs font-bold uppercase tracking-widest mt-2">
            Admin Management Console
          </p>
        </div>

        <div className="p-7 sm:p-8">
          <div className="flex items-center gap-2 text-[#070D19] font-heading font-bold text-lg mb-1">
            <ShieldCheck className="w-5 h-5 text-[#008CFF]" />
            Sign In to Dashboard
          </div>
          <p className="text-xs text-slate-500 mb-6">
            Manage courses, webinars, workshops, projects, testimonials, verified statistics &amp;
            enquiries.
          </p>

          {error && (
            <div className="mb-4 flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold p-3 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#070D19] mb-1">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#008CFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="aeline-input pl-10 h-11"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#070D19] mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#008CFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="aeline-input pl-10 h-11"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-aeline-primary w-full py-3 disabled:opacity-70"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-[#008CFF] font-semibold">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
            </Link>
            <span className="font-mono">Configured in .env</span>
          </div>
        </div>
      </div>
    </div>
  );
}
