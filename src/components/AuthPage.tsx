import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { LogIn, UserPlus, Eye, EyeOff, Loader2, X, ArrowLeft } from 'lucide-react';

const roles = [
  { value: 'corporate', label: 'Corporate', desc: 'Enterprise requiring e-invoice implementation' },
  { value: 'sme', label: 'SME', desc: 'Small & medium enterprise' },
  { value: 'asp', label: 'ASP', desc: 'Accredited Service Provider' },
  { value: 'erp_si', label: 'ERP / SI', desc: 'ERP vendor or system integrator' },
  { value: 'channel_partner', label: 'Channel Partner', desc: 'Partner submitting leads & referrals' },
];

interface AuthPageProps {
  onClose: () => void;
  onSuccess: (user: { email: string; role: string; id: string }) => void;
}

export default function AuthPage({ onClose, onSuccess }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState('');
  const [showRoleSelect, setShowRoleSelect] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', full_name: '', company_name: '', phone: '', country: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'role' | 'form'>('role');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data, error: err } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });
      if (err) throw err;
      if (data.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .maybeSingle();
        onSuccess({ email: data.user.email || '', role: profile?.role || 'corporate', id: data.user.id });
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) { setError('Please select your role'); return; }
    setLoading(true);
    setError('');
    try {
      const { data, error: err } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
      });
      if (err) throw err;
      if (data.user) {
        await supabase.from('profiles').insert([{
          id: data.user.id,
          full_name: form.full_name,
          company_name: form.company_name,
          email: form.email,
          phone: form.phone,
          country: form.country,
          role: selectedRole,
        }]);
        onSuccess({ email: data.user.email || '', role: selectedRole, id: data.user.id });
      }
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-[#040d1a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/8">
          <div className="flex items-center gap-3">
            <img src="/WhatsApp_Image_2026-05-22_at_6.49.22_PM-removebg-preview.png" alt="SCAISYS" className="h-9 w-auto object-contain" style={{ maxWidth: '130px' }} />
            <span className="text-white font-semibold">{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all">
            <X size={16} />
          </button>
        </div>

        <div className="p-6">
          {/* Mode Toggle */}
          <div className="flex rounded-xl bg-white/5 p-1 mb-6">
            <button
              onClick={() => { setMode('login'); setStep('role'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${mode === 'login' ? 'bg-[#0ea5e9] text-white' : 'text-white/60 hover:text-white'}`}
            >
              <LogIn size={14} /> Sign In
            </button>
            <button
              onClick={() => { setMode('register'); setStep('role'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${mode === 'register' ? 'bg-[#0ea5e9] text-white' : 'text-white/60 hover:text-white'}`}
            >
              <UserPlus size={14} /> Register
            </button>
          </div>

          {/* Login Form */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-white/70 text-xs font-medium mb-1.5">Email Address</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@company.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
              </div>
              <div>
                <label className="block text-white/70 text-xs font-medium mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} required placeholder="••••••••"
                    className="w-full px-4 py-3 pr-11 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              {error && <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">{error}</p>}
              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0ea5e9] hover:bg-[#0284c7] disabled:opacity-60 text-white font-semibold rounded-xl transition-all">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <><LogIn size={16} /> Sign In</>}
              </button>
            </form>
          )}

          {/* Register: Step 1 — Role Selection */}
          {mode === 'register' && step === 'role' && (
            <div className="space-y-4">
              <div>
                <p className="text-white/70 text-sm mb-4">Select your role to get started:</p>
                <div className="space-y-2">
                  {roles.map((r) => (
                    <button
                      key={r.value}
                      onClick={() => { setSelectedRole(r.value); setStep('form'); }}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                        selectedRole === r.value
                          ? 'border-[#0ea5e9]/60 bg-[#0ea5e9]/10'
                          : 'border-white/8 bg-white/3 hover:border-white/20 hover:bg-white/5'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 flex items-center justify-center shrink-0">
                        <span className="text-[#0ea5e9] text-xs font-bold">{r.label[0]}</span>
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">{r.label}</div>
                        <div className="text-white/50 text-xs">{r.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Register: Step 2 — Form */}
          {mode === 'register' && step === 'form' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <button type="button" onClick={() => setStep('role')} className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors mb-2">
                <ArrowLeft size={14} /> Back to role selection
              </button>
              <div className="p-3 rounded-lg bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 text-[#7dd3fc] text-xs font-medium">
                Registering as: <strong>{roles.find(r => r.value === selectedRole)?.label}</strong>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Full Name *</label>
                  <input type="text" name="full_name" value={form.full_name} onChange={handleChange} required placeholder="John Smith"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div className="col-span-2">
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Company Name</label>
                  <input type="text" name="company_name" value={form.company_name} onChange={handleChange} placeholder="Your Company"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@company.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div>
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Phone</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+971 55 000 0000"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                </div>
                <div className="col-span-2">
                  <label className="block text-white/70 text-xs font-medium mb-1.5">Password *</label>
                  <div className="relative">
                    <input type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} required placeholder="Min 8 characters"
                      className="w-full px-4 py-3 pr-11 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#0ea5e9]/50 text-sm transition-all" />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70">
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>
              {error && <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">{error}</p>}
              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0ea5e9] hover:bg-[#0284c7] disabled:opacity-60 text-white font-semibold rounded-xl transition-all">
                {loading ? <Loader2 size={16} className="animate-spin" /> : <><UserPlus size={16} /> Create Account</>}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
