import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Plus, Users, TrendingUp, CheckCircle, AlertCircle, Loader2, X, ChevronDown } from 'lucide-react';
import type { ChannelPartnerLead } from '../lib/types';

const countries = [
  'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman',
  'Egypt', 'Jordan', 'India', 'Pakistan', 'United Kingdom', 'United States', 'Other'
];

const projectSizes = ['< $10K', '$10K - $50K', '$50K - $200K', '$200K - $500K', '> $500K'];

const leadTypes = [
  { value: 'corporate', label: 'Corporate' },
  { value: 'sme', label: 'SME' },
  { value: 'asp', label: 'ASP' },
  { value: 'erp_si', label: 'ERP / SI' },
  { value: 'system_integrator', label: 'System Integrator' },
];

const statusColors: Record<string, string> = {
  new: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  contacted: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  qualified: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  proposal: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  won: 'bg-green-500/10 text-green-400 border-green-500/20',
  lost: 'bg-red-500/10 text-red-400 border-red-500/20',
};

interface ChannelPartnerDashboardProps {
  userId: string;
  userEmail: string;
}

const emptyForm = {
  lead_company_name: '',
  contact_person: '',
  email: '',
  phone: '',
  country: '',
  trade_license_number: '',
  lead_type: 'corporate',
  requirement: '',
  estimated_project_size: '',
  notes: '',
};

export default function ChannelPartnerDashboard({ userId, userEmail }: ChannelPartnerDashboardProps) {
  const [leads, setLeads] = useState<ChannelPartnerLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...emptyForm });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchLeads = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('channel_partner_leads')
      .select('*')
      .eq('partner_id', userId)
      .order('created_at', { ascending: false });
    setLeads(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchLeads(); }, [userId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    // Check duplicate trade license
    const { data: existing } = await supabase
      .from('channel_partner_leads')
      .select('id, lead_company_name')
      .eq('trade_license_number', form.trade_license_number)
      .maybeSingle();

    if (existing) {
      setError('This lead already exists in the system.');
      setSubmitting(false);
      return;
    }

    try {
      const { error: err } = await supabase.from('channel_partner_leads').insert([{
        ...form,
        partner_id: userId,
      }]);
      if (err) throw err;
      setSuccess('Lead submitted successfully!');
      setForm({ ...emptyForm });
      setShowForm(false);
      fetchLeads();
    } catch (err: any) {
      if (err.code === '23505') {
        setError('This lead already exists in the system.');
      } else {
        setError(err.message || 'Failed to submit lead');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const stats = [
    { label: 'Total Leads', value: leads.length, icon: Users, color: '#0ea5e9' },
    { label: 'Won', value: leads.filter(l => l.status === 'won').length, icon: CheckCircle, color: '#34d399' },
    { label: 'In Progress', value: leads.filter(l => ['contacted', 'qualified', 'proposal'].includes(l.status)).length, icon: TrendingUp, color: '#f59e0b' },
    { label: 'New', value: leads.filter(l => l.status === 'new').length, icon: Plus, color: '#22d3ee' },
  ];

  return (
    <div className="min-h-screen bg-[#020810] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Channel Partner Dashboard</h1>
            <p className="text-white/50 text-sm">{userEmail}</p>
          </div>
          <button
            onClick={() => { setShowForm(true); setError(''); setSuccess(''); }}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-semibold rounded-xl transition-all text-sm"
          >
            <Plus size={16} /> Submit Lead
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="p-5 rounded-2xl bg-white/3 border border-white/8">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${s.color}20`, border: `1px solid ${s.color}30` }}>
                  <s.icon size={16} style={{ color: s.color }} />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-white/50 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {success && (
          <div className="mb-4 flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm">
            <CheckCircle size={16} />
            {success}
          </div>
        )}

        {/* Leads Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="text-[#0ea5e9] animate-spin" />
          </div>
        ) : leads.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-white/3 border border-white/8">
            <Users size={40} className="text-white/20 mx-auto mb-4" />
            <p className="text-white/40 mb-4">No leads yet. Submit your first lead!</p>
            <button onClick={() => setShowForm(true)}
              className="px-5 py-2.5 bg-[#0ea5e9] text-white font-semibold rounded-xl text-sm">
              Submit First Lead
            </button>
          </div>
        ) : (
          <div className="rounded-2xl bg-white/3 border border-white/8 overflow-hidden">
            <div className="p-5 border-b border-white/8">
              <h2 className="text-white font-semibold">My Submitted Leads</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left text-white/40 text-xs font-medium px-5 py-3">Company</th>
                    <th className="text-left text-white/40 text-xs font-medium px-5 py-3">Contact</th>
                    <th className="text-left text-white/40 text-xs font-medium px-5 py-3">Type</th>
                    <th className="text-left text-white/40 text-xs font-medium px-5 py-3">Status</th>
                    <th className="text-left text-white/40 text-xs font-medium px-5 py-3">Size</th>
                    <th className="text-left text-white/40 text-xs font-medium px-5 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                      <td className="px-5 py-4">
                        <div className="text-white font-medium text-sm">{lead.lead_company_name}</div>
                        <div className="text-white/40 text-xs">{lead.trade_license_number}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-white/70 text-sm">{lead.contact_person}</div>
                        <div className="text-white/40 text-xs">{lead.email}</div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs font-medium text-[#0ea5e9] bg-[#0ea5e9]/10 px-2 py-1 rounded-full">
                          {lead.lead_type}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-medium border px-2 py-1 rounded-full ${statusColors[lead.status] || ''}`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-white/60 text-sm">{lead.estimated_project_size}</td>
                      <td className="px-5 py-4 text-white/40 text-xs">
                        {new Date(lead.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Lead Submission Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-[#040d1a] border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-white/8">
              <h3 className="text-white font-bold">Submit New Lead</h3>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all">
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Lead Company Name *</label>
                  <input type="text" name="lead_company_name" value={form.lead_company_name} onChange={handleChange} required placeholder="Company name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Contact Person *</label>
                  <input type="text" name="contact_person" value={form.contact_person} onChange={handleChange} required placeholder="Full name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="contact@company.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Phone</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+971 55 000 0000"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Country</label>
                  <select name="country" value={form.country} onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 text-sm appearance-none transition-all">
                    <option value="" className="bg-[#040d1a]">Select country</option>
                    {countries.map(c => <option key={c} value={c} className="bg-[#040d1a]">{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Trade License Number *</label>
                  <input type="text" name="trade_license_number" value={form.trade_license_number} onChange={handleChange} required placeholder="TL-XXXXXX"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Lead Type *</label>
                  <select name="lead_type" value={form.lead_type} onChange={handleChange} required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 text-sm appearance-none transition-all">
                    {leadTypes.map(t => <option key={t.value} value={t.value} className="bg-[#040d1a]">{t.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Estimated Project Size</label>
                  <select name="estimated_project_size" value={form.estimated_project_size} onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#0ea5e9]/50 text-sm appearance-none transition-all">
                    <option value="" className="bg-[#040d1a]">Select size</option>
                    {projectSizes.map(s => <option key={s} value={s} className="bg-[#040d1a]">{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-white/70 text-xs font-medium mb-1.5">Requirement</label>
                <textarea name="requirement" value={form.requirement} onChange={handleChange} rows={2}
                  placeholder="Describe the lead's e-invoice requirements..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm resize-none transition-all" />
              </div>
              <div>
                <label className="block text-white/70 text-xs font-medium mb-1.5">Notes</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} rows={2}
                  placeholder="Any additional notes..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm resize-none transition-all" />
              </div>

              {error && (
                <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                  <AlertCircle size={16} className="shrink-0" />
                  {error}
                </div>
              )}

              <button type="submit" disabled={submitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0ea5e9] hover:bg-[#0284c7] disabled:opacity-60 text-white font-semibold rounded-xl transition-all">
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <><Plus size={16} /> Submit Lead</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
