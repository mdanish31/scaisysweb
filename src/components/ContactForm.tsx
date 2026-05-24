import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { CheckCircle, Send, Loader2 } from 'lucide-react';

interface ContactFormProps {
  preselectedType?: string;
  onSuccess?: () => void;
  embedded?: boolean;
}

const userTypes = [
  { value: 'corporate', label: 'Corporate' },
  { value: 'sme', label: 'SME' },
  { value: 'e_invoice_provider', label: 'E-Invoice Provider / ASP' },
  { value: 'erp_product_company', label: 'ERP Product Company' },
  { value: 'system_integrator', label: 'System Integrator' },
  { value: 'channel_partner', label: 'Channel Partner' },
];

const countries = [
  'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman',
  'Egypt', 'Jordan', 'India', 'Pakistan', 'United Kingdom', 'United States', 'Other'
];

export default function ContactForm({ preselectedType, onSuccess, embedded = false }: ContactFormProps) {
  const [form, setForm] = useState({
    full_name: '',
    company_name: '',
    email: '',
    phone: '',
    country: '',
    user_type: preselectedType || 'corporate',
    message: '',
    requirement_details: '',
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
      const { error: err } = await supabase.from('contact_submissions').insert([form]);
      if (err) throw err;
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onSuccess?.();
      }, 2500);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-4">
          <CheckCircle className="text-green-400" size={32} />
        </div>
        <h3 className="text-white text-xl font-bold mb-2">Message Sent!</h3>
        <p className="text-white/60 text-sm">We'll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <div>
      {!embedded && (
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/5 text-[#7dd3fc] text-xs font-semibold uppercase tracking-wider mb-4">
            Get In Touch
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Contact Us</h2>
          <p className="text-white/50">Fill out the form and our team will reach out within 24 hours.</p>
        </div>
      )}

      {embedded && (
        <div className="mb-6">
          <h3 className="text-white text-xl font-bold mb-1">Contact SCAISYS</h3>
          <p className="text-white/50 text-sm">Our team will get back to you within 24 hours.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/70 text-xs font-medium mb-1.5">Full Name *</label>
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              required
              placeholder="John Smith"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 focus:bg-white/8 transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-white/70 text-xs font-medium mb-1.5">Company Name *</label>
            <input
              type="text"
              name="company_name"
              value={form.company_name}
              onChange={handleChange}
              required
              placeholder="Your Company"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 focus:bg-white/8 transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-white/70 text-xs font-medium mb-1.5">Email *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@company.com"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 focus:bg-white/8 transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-white/70 text-xs font-medium mb-1.5">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+971 55 000 0000"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 focus:bg-white/8 transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-white/70 text-xs font-medium mb-1.5">Country</label>
            <select
              name="country"
              value={form.country}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm appearance-none"
            >
              <option value="" className="bg-[#040d1a]">Select country</option>
              {countries.map(c => (
                <option key={c} value={c} className="bg-[#040d1a]">{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-white/70 text-xs font-medium mb-1.5">I am a... *</label>
            <select
              name="user_type"
              value={form.user_type}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 transition-all text-sm appearance-none"
            >
              {userTypes.map(t => (
                <option key={t.value} value={t.value} className="bg-[#040d1a]">{t.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-white/70 text-xs font-medium mb-1.5">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={3}
            placeholder="Tell us about your needs..."
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 focus:bg-white/8 transition-all text-sm resize-none"
          />
        </div>
        <div>
          <label className="block text-white/70 text-xs font-medium mb-1.5">Requirement Details</label>
          <textarea
            name="requirement_details"
            value={form.requirement_details}
            onChange={handleChange}
            rows={3}
            placeholder="Describe your specific e-invoice implementation requirements..."
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 focus:bg-white/8 transition-all text-sm resize-none"
          />
        </div>

        {error && (
          <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0ea5e9] hover:bg-[#0284c7] disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0ea5e9]/25"
        >
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <>
              <Send size={16} />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
