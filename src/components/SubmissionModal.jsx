import React, { useState } from 'react';
import { X, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { apiPost } from '../utils/api';

export default function SubmissionModal({
  open,
  onClose,
  type = 'course_enrollment',
  title = 'Quick Registration',
  itemId = '',
  itemName = '',
  extraLabel = 'Preferred Batch / Notes',
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    college_or_company: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await apiPost('/submissions', {
        type,
        name: form.name,
        email: form.email,
        phone: form.phone,
        college_or_company: form.college_or_company,
        subject: itemName || title,
        service_or_item_id: String(itemId || ''),
        service_or_item_name: itemName,
        details: { notes: form.notes },
      });
      setReceipt(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setReceipt(null);
    setError('');
    setForm({ name: '', email: '', phone: '', college_or_company: '', notes: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070D19]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92dvh] flex flex-col">
        <div className="bg-[#070D19] text-white px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between shrink-0">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#38BDF8] font-semibold">
              Coding2Projects
            </p>
            <h3 className="font-heading font-bold text-base sm:text-lg text-white">{title}</h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-full bg-white/10 hover:bg-[#008CFF] text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto">
          {receipt ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-heading font-bold text-xl text-[#070D19]">
                Submission Confirmed!
              </h4>
              <p className="text-sm text-slate-600">{receipt.message}</p>
              <div className="inline-block bg-[#EFF6FF] border border-[#008CFF]/30 rounded-full px-4 py-1.5 text-sm">
                Ref: <span className="font-mono font-bold text-[#072756]">{receipt.referenceId}</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                <a
                  href={receipt.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-full text-sm"
                >
                  <MessageCircle className="w-4 h-4" /> Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="btn-aeline-outline text-sm py-2.5 px-5"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {itemName && (
                <div className="bg-[#EFF6FF] border border-[#008CFF]/20 rounded-xl px-4 py-2.5 text-sm">
                  <span className="text-slate-600">Selected:</span>{' '}
                  <strong className="text-[#070D19]">{itemName}</strong>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 bg-rose-50 text-rose-700 border border-rose-200 px-3.5 py-2.5 text-sm rounded-xl">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#070D19] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="aeline-input h-11"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#070D19] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="aeline-input h-11"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#070D19] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 73977 30585"
                    className="aeline-input h-11"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#070D19] mb-1">
                  College / Company / Degree
                </label>
                <input
                  type="text"
                  value={form.college_or_company}
                  onChange={(e) => setForm({ ...form, college_or_company: e.target.value })}
                  placeholder="e.g., B.Tech CSE, Startup Founder"
                  className="aeline-input h-11"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#070D19] mb-1">
                  {extraLabel}
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Share your goals, preferred timing, or questions..."
                  className="w-full p-3.5 bg-[#F7F9FC] border border-slate-200 text-[#070D19] text-sm rounded-xl focus:outline-none focus:bg-white focus:border-[#008CFF]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-aeline-primary w-full py-3 disabled:opacity-70"
              >
                {submitting ? 'Submitting...' : 'Confirm & Submit'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
