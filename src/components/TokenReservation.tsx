import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { CheckCircle, Ticket, Loader2, Shield, Clock, Star } from 'lucide-react';

const countries = [
  'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman',
  'Egypt', 'Jordan', 'India', 'Pakistan', 'United Kingdom', 'United States', 'Other'
];

const timelines = [
  'Within 1 month', '1-3 months', '3-6 months', '6-12 months', 'Not sure yet'
];

const supportTypes = [
  'Full Implementation', 'Consulting Only', 'ERP Integration', 'Compliance Review', 'Training & Support', 'Custom'
];

const userTypes = [
  { value: 'corporate', label: 'Corporate' },
  { value: 'sme', label: 'SME' },
  { value: 'asp', label: 'ASP (Accredited Service Provider)' },
  { value: 'erp_si', label: 'ERP / System Integrator' },
  { value: 'system_integrator', label: 'System Integrator' },
];

const benefits = [
  { icon: Shield, text: 'Lock in current pricing' },
  { icon: Clock, text: 'Priority scheduling' },
  { icon: Star, text: 'Dedicated account manager' },
];

export default function TokenReservation() {
  const [form, setForm] = useState({
    full_name: '',
    company_name: '',
    email: '',
    phone: '',
    trade_license_number: '',
    country: '',
    expected_timeline: '',
    support_required: '',
    user_type: 'corporate',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { error: err } = await supabase.from('token_reservations').insert([form]);
      if (err) throw err;
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="token" className="relative py-24 bg-[#030b18]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0ea5e9]/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 text-[#7dd3fc] text-xs font-semibold uppercase tracking-wider mb-4">
                Limited Availability
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Reserve Your Implementation Token
              </h2>
              <p className="text-white/60 leading-relaxed">
                Secure your place in our implementation queue today. Lock in current rates and get priority access to our AI-augmented implementation teams.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-3">
              {benefits.map((b) => (
                <div key={b.text} className="flex items-center gap-3 p-4 rounded-xl bg-white/3 border border-white/8">
                  <div className="w-9 h-9 rounded-lg bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 flex items-center justify-center shrink-0">
                    <b.icon size={16} className="text-[#0ea5e9]" />
                  </div>
                  <span className="text-white/80 text-sm font-medium">{b.text}</span>
                </div>
              ))}
            </div>

            {/* Pricing note */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#0ea5e9]/10 to-[#0369a1]/5 border border-[#0ea5e9]/20">
              <div className="flex items-center gap-2 mb-2">
                <Ticket size={16} className="text-[#0ea5e9]" />
                <span className="text-white font-semibold text-sm">Token Validity: 12 Months</span>
              </div>
              <p className="text-white/50 text-xs leading-relaxed">
                Your reserved token is valid for 12 months from the date of issuance. Redeem it anytime you are ready to start implementation.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3 bg-white/3 border border-white/8 rounded-2xl p-8">
            {success ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-5">
                  <CheckCircle className="text-green-400" size={36} />
                </div>
                <h3 className="text-white text-2xl font-bold mb-2">Token Reserved!</h3>
                <p className="text-white/60 text-sm max-w-xs">
                  Your reservation is confirmed. We'll send your token details to your email within 2 business hours.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-white text-xl font-bold mb-6">Reserve Your Token for Implementation Support</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-1.5">Full Name *</label>
                      <input type="text" name="full_name" value={form.full_name} onChange={handleChange} required placeholder="John Smith"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-1.5">Company Name *</label>
                      <input type="text" name="company_name" value={form.company_name} onChange={handleChange} required placeholder="Your Company"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-1.5">Email *</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@company.com"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-1.5">Phone *</label>
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange} required placeholder="+971 55 000 0000"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-1.5">Trade License Number</label>
                      <input type="text" name="trade_license_number" value={form.trade_license_number} onChange={handleChange} placeholder="TL-XXXXXX"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-1.5">Country *</label>
                      <select name="country" value={form.country} onChange={handleChange} required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm appearance-none">
                        <option value="" className="bg-[#040d1a]">Select country</option>
                        {countries.map(c => <option key={c} value={c} className="bg-[#040d1a]">{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-1.5">Expected Timeline *</label>
                      <select name="expected_timeline" value={form.expected_timeline} onChange={handleChange} required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm appearance-none">
                        <option value="" className="bg-[#040d1a]">Select timeline</option>
                        {timelines.map(t => <option key={t} value={t} className="bg-[#040d1a]">{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-1.5">Support Required *</label>
                      <select name="support_required" value={form.support_required} onChange={handleChange} required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm appearance-none">
                        <option value="" className="bg-[#040d1a]">Select support type</option>
                        {supportTypes.map(s => <option key={s} value={s} className="bg-[#040d1a]">{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/70 text-xs font-medium mb-1.5">I am a... *</label>
                    <select name="user_type" value={form.user_type} onChange={handleChange} required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm appearance-none">
                      {userTypes.map(t => <option key={t.value} value={t.value} className="bg-[#040d1a]">{t.label}</option>)}
                    </select>
                  </div>

                  {error && (
                    <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">{error}</p>
                  )}

                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0ea5e9] hover:bg-[#0284c7] disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0ea5e9]/25">
                    {loading ? <Loader2 size={16} className="animate-spin" /> : <><Ticket size={16} /> Reserve My Token</>}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
