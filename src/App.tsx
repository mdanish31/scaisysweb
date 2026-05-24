import { useState, useEffect, useCallback } from 'react';
import { supabase } from './lib/supabase';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhoAreYou from './components/WhoAreYou';
import FeaturesSection from './components/FeaturesSection';
import KnowledgeHub from './components/KnowledgeHub';
import ContactSection from './components/ContactSection';
import AIAdvisor from './components/AIAdvisor';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AuthPage from './components/AuthPage';
import ChannelPartnerDashboard from './components/ChannelPartnerDashboard';
import AdminDashboard from './components/AdminDashboard';

interface CurrentUser {
  id: string;
  email: string;
  role: string;
}

type View = 'home' | 'dashboard';

export default function App() {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [view, setView] = useState<View>('home');
  const [authChecked, setAuthChecked] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .maybeSingle();
        setCurrentUser({
          id: session.user.id,
          email: session.user.email || '',
          role: profile?.role || 'corporate',
        });
      }
      setAuthChecked(true);
    });

    supabase.auth.onAuthStateChange((event, session) => {
      (async () => {
        if (event === 'SIGNED_OUT') {
          setCurrentUser(null);
          setView('home');
        } else if (session?.user && event === 'SIGNED_IN') {
          const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', session.user.id)
            .maybeSingle();
          setCurrentUser({
            id: session.user.id,
            email: session.user.email || '',
            role: profile?.role || 'corporate',
          });
        }
      })();
    });
  }, []);

  const handleNavigate = useCallback((section: string) => {
    if (section === 'login') {
      setShowAuth(true);
      return;
    }
    if (section === 'dashboard') {
      if (currentUser) {
        setView('dashboard');
      } else {
        setShowAuth(true);
      }
      return;
    }
    setView('home');
    setTimeout(() => {
      const el = document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  }, [currentUser]);

  const handleAuthSuccess = useCallback((user: { email: string; role: string; id: string }) => {
    setCurrentUser(user);
    setShowAuth(false);
    setView('dashboard');
  }, []);

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    setView('home');
  }, []);

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#020810] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <img src="/WhatsApp_Image_2026-05-22_at_6.49.22_PM-removebg-preview.png" alt="SCAISYS" className="h-14 w-auto object-contain animate-pulse" />
          <div className="w-8 h-8 border-2 border-[#0ea5e9] border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020810]">
      <Navbar
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {view === 'dashboard' && currentUser ? (
        currentUser.role === 'admin' ? (
          <AdminDashboard userEmail={currentUser.email} />
        ) : currentUser.role === 'channel_partner' ? (
          <ChannelPartnerDashboard userId={currentUser.id} userEmail={currentUser.email} />
        ) : (
          // Generic dashboard for other roles
          <div className="min-h-screen bg-[#020810] pt-28 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center py-20">
                <div className="w-20 h-20 rounded-2xl bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-[#0ea5e9] text-3xl font-bold">{currentUser.email[0].toUpperCase()}</span>
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Welcome, {currentUser.email.split('@')[0]}</h1>
                <p className="text-white/50 mb-2">Role: <span className="text-[#0ea5e9] font-semibold capitalize">{currentUser.role.replace('_', ' ')}</span></p>
                <p className="text-white/40 text-sm mb-8">Your personalized dashboard is coming soon. In the meantime, explore our platform.</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button onClick={() => handleNavigate('ai-advisor')} className="px-6 py-3 bg-[#0ea5e9] text-white font-semibold rounded-xl hover:bg-[#0284c7] transition-colors">
                    Talk to AI Advisor
                  </button>
                  <button onClick={() => { setView('home'); }} className="px-6 py-3 bg-white/5 text-white font-semibold rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                    Back to Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      ) : (
        <main>
          <Hero onNavigate={handleNavigate} />
          <WhoAreYou onNavigate={handleNavigate} />
          <FeaturesSection onNavigate={handleNavigate} />
          <KnowledgeHub
            userId={currentUser?.id || null}
            userEmail={currentUser?.email || ''}
          />
          <AIAdvisor />
          <ContactSection />
          <FAQ />
          <Footer onNavigate={handleNavigate} />
        </main>
      )}

      <WhatsAppButton />

      {showAuth && (
        <AuthPage
          onClose={() => setShowAuth(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}
